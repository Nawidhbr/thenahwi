-- The Nahwi's database, in The Mantiqi's Supabase project (decisions 2026-12-18).
--
-- The Nahwi has no Supabase project of its own: the owner's free plan allows two projects, so it shares The Mantiqi's.
-- One account then works on both sites (auth.users is shared), while each site keeps its own data: The Mantiqi in the
-- schema public, The Nahwi in the schema nahwi made here. Every object of supabase/migrations/ is made again here, in
-- the same order, in nahwi instead of public; the site reaches it with the schema "nahwi" (supabase-js `db.schema`,
-- or the headers Accept-Profile and Content-Profile on a plain request).
--
-- How to run it (supabase/README.md): Supabase dashboard → The Mantiqi's project → SQL Editor → New query → paste this
-- whole file → Run. Safe to run more than once; it runs as one transaction, so it does all or nothing. Then add nahwi
-- to the exposed schemas (Project Settings → Data API → Exposed schemas), AFTER public, which must stay first.
--
-- What it touches outside nahwi: only one trigger of its own on auth.users (on_auth_user_created_nahwi), made once and
-- never dropped or replaced. It changes nothing of the schema public, The Mantiqi's trigger on_auth_user_created or
-- any auth setting. One function reads one table of public: nahwi.mantiqi_licences() returns the signed-in reader's
-- own rows of public.licences, since one subscription covers both sites (decisions 2026-12-19).
--
-- Shared, by this choice:
-- * One account for both sites. A new account (made on either site) gets a profile in public (The Mantiqi's trigger)
--   and in nahwi (this file's trigger); accounts made before this file ran get theirs from the backfill at the end.
-- * nahwi.delete_my_account() deletes the row in auth.users, so it deletes the account on both sites, with all its
--   rows in public and in nahwi (on delete cascade); The Mantiqi's delete_my_account() does the same. The site's delete
--   page and privacy page say so.
-- * The sign-in mails and Google's consent screen are The Mantiqi's.
--
-- New migrations for The Nahwi are written for nahwi (nahwi.<name>) and added to the end of this file, which is then
-- run again; apps/web/test/shared-project.test.ts keeps every object of supabase/migrations/ in this file. One that is
-- The Nahwi's alone, with no form in public, also stands by itself in supabase/nahwi-migrations/ (to run alone).

begin;

create schema if not exists nahwi;

-- The rights the Data API needs. The API roles may use the schema. Readers (anon, authenticated) get on each table only
-- what the migrations below grant by name, as Supabase now does for new tables on public (since 30 October 2026 it no
-- longer grants every new table to every role; the migrations never relied on that); row-level security guards every
-- row as well. The server's role (service_role, the secret key of the webhooks) may read and write every table, as on
-- public, also tables made here later.
grant usage on schema nahwi to anon, authenticated, service_role;
alter default privileges in schema nahwi grant select, insert, update, delete on tables to service_role;
alter default privileges in schema nahwi grant usage, select on sequences to service_role;


-- ===================================================================================================================
-- 20261108000000_accounts.sql
-- Optional accounts, progress that travels with the learner, and licences for the paid lessons.
-- * The browser stays the first place for progress (the site works offline and without an account); an account keeps
--   a copy and merges it, the highest score winning, so nothing is ever lost by logging in.
-- * Row-level security on every table: a learner reads and writes only their own rows. Licences are written only by
--   the server (the Paddle and RevenueCat webhooks, with the service-role key), never by the browser.
-- * Deleting an account deletes everything that belongs to it (on delete cascade), at once.
-- ===================================================================================================================

-- Profiles: one row per account, made when the account is made.
create table if not exists nahwi.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  madrasa text check (madrasa in ('indian', 'ottoman', 'north-african')),
  locale text check (locale ~ '^[a-z]{2}$'),
  created_at timestamptz not null default now()
);

-- Scores: one row per lesson or term (the score key the site uses: a term's slug, or <book>-<n>), out of 10.
create table if not exists nahwi.scores (
  user_id uuid not null references auth.users (id) on delete cascade,
  key text not null check (key ~ '^[a-z0-9-]{1,80}$'),
  score numeric(4, 2) not null check (score >= 0 and score <= 10),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- Steps without a test count as passed once seen; this is the list of those seen.
create table if not exists nahwi.visited (
  user_id uuid not null references auth.users (id) on delete cascade,
  key text not null check (key ~ '^[a-z0-9-]{1,80}$'),
  seen_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- Licences for the paid lessons: personal (a subscription) or class (a madrasa or teacher with seats).
-- (mollie_id becomes provider_id in the next part, as on public.)
create table if not exists nahwi.licences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('personal', 'class')),
  seats int check (seats is null or seats > 0),
  mollie_id text unique,
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

alter table nahwi.profiles enable row level security;
alter table nahwi.scores enable row level security;
alter table nahwi.visited enable row level security;
alter table nahwi.licences enable row level security;

drop policy if exists "own profile: read" on nahwi.profiles;
drop policy if exists "own profile: change" on nahwi.profiles;
drop policy if exists "own scores: read" on nahwi.scores;
drop policy if exists "own scores: add" on nahwi.scores;
drop policy if exists "own scores: change" on nahwi.scores;
drop policy if exists "own scores: remove" on nahwi.scores;
drop policy if exists "own visits: read" on nahwi.visited;
drop policy if exists "own visits: add" on nahwi.visited;
drop policy if exists "own visits: remove" on nahwi.visited;
drop policy if exists "own licences: read" on nahwi.licences;

create policy "own profile: read" on nahwi.profiles for select using (auth.uid() = id);
create policy "own profile: change" on nahwi.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "own scores: read" on nahwi.scores for select using (auth.uid() = user_id);
create policy "own scores: add" on nahwi.scores for insert with check (auth.uid() = user_id);
create policy "own scores: change" on nahwi.scores for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own scores: remove" on nahwi.scores for delete using (auth.uid() = user_id);

create policy "own visits: read" on nahwi.visited for select using (auth.uid() = user_id);
create policy "own visits: add" on nahwi.visited for insert with check (auth.uid() = user_id);
create policy "own visits: remove" on nahwi.visited for delete using (auth.uid() = user_id);

-- Licences: a learner may see their own; only the server (service role, which bypasses row-level security) writes.
create policy "own licences: read" on nahwi.licences for select using (auth.uid() = user_id);

-- A profile at The Nahwi for every new account, made on either site. Its own function and trigger beside The
-- Mantiqi's (public.handle_new_user, on_auth_user_created), which stay as they are. It never stops a sign-up: if the
-- profile cannot be made, the account is made all the same (on both sites), the site works without the profile, and
-- the backfill at the end of this file makes it when the file is run again.
create or replace function nahwi.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into nahwi.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
exception when others then
  raise warning 'nahwi.handle_new_user: no profile for %: %', new.id, sqlerrm;
  return new;
end;
$$;
revoke all on function nahwi.handle_new_user() from public, anon, authenticated;
-- Made once, only if it is not there yet: never dropped or replaced, so nothing else on auth.users is touched.
do $$
begin
  if not exists (select 1 from pg_trigger where tgrelid = 'auth.users'::regclass and tgname = 'on_auth_user_created_nahwi') then
    create trigger on_auth_user_created_nahwi after insert on auth.users
      for each row execute function nahwi.handle_new_user();
  end if;
end $$;

-- Merge the browser's scores into the account: the highest score per key wins, so logging in never loses progress.
-- Called with a JSON object { "<key>": score, … }; returns all of the account's scores after the merge.
create or replace function nahwi.merge_scores(incoming jsonb) returns table (key text, score numeric)
language sql security invoker set search_path = '' as $$
  insert into nahwi.scores (user_id, key, score)
  select auth.uid(), e.key, least(10, greatest(0, (e.value)::numeric))
  from jsonb_each_text(incoming) as e
  where e.key ~ '^[a-z0-9-]{1,80}$'
  on conflict (user_id, key) do update
    set score = greatest(nahwi.scores.score, excluded.score), updated_at = now()
    where excluded.score > nahwi.scores.score;
  select s.key, s.score from nahwi.scores s where s.user_id = auth.uid();
$$;

-- Merge the browser's list of seen steps into the account the same way (a step once seen stays seen).
-- Called with a JSON array [ "<key>", … ]; returns all of the account's seen keys after the merge.
create or replace function nahwi.merge_visited(incoming jsonb) returns setof text
language sql security invoker set search_path = '' as $$
  insert into nahwi.visited (user_id, key)
  select auth.uid(), e.value
  from jsonb_array_elements_text(case when jsonb_typeof(incoming) = 'array' then incoming else '[]'::jsonb end) as e
  where e.value ~ '^[a-z0-9-]{1,80}$'
  on conflict (user_id, key) do nothing;
  select v.key from nahwi.visited v where v.user_id = auth.uid();
$$;

-- Whether the learner may open the paid lessons now: a personal licence, or a seat in a class (phase 4), not ended.
create or replace function nahwi.has_licence() returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists (
    select 1 from nahwi.licences l
    where l.user_id = auth.uid() and l.starts_at <= now() and (l.ends_at is null or l.ends_at > now())
  );
$$;

-- Everything stored about the learner, as one JSON document (the "export my data" button). Replaced below by the
-- comments part, which adds the messages. The Nahwi's data only: The Mantiqi's export gives The Mantiqi's.
create or replace function nahwi.export_my_data() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'profile', (select to_jsonb(p) from nahwi.profiles p where p.id = auth.uid()),
    'scores', coalesce((select jsonb_agg(to_jsonb(s) - 'user_id') from nahwi.scores s where s.user_id = auth.uid()), '[]'::jsonb),
    'visited', coalesce((select jsonb_agg(to_jsonb(v) - 'user_id') from nahwi.visited v where v.user_id = auth.uid()), '[]'::jsonb),
    'licences', coalesce((select jsonb_agg(to_jsonb(l) - 'user_id') from nahwi.licences l where l.user_id = auth.uid()), '[]'::jsonb)
  );
$$;

-- Delete the account and everything that belongs to it (the "delete my account" button). Runs as owner because only
-- the owner may delete from auth.users; it deletes exactly the caller's own account and nothing else. auth.users is
-- shared with The Mantiqi: this deletes the account on both sites, with its rows in public and in nahwi.
create or replace function nahwi.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not logged in'; end if;
  delete from auth.users where id = auth.uid();
end;
$$;
revoke all on function nahwi.delete_my_account() from public, anon;
grant execute on function nahwi.delete_my_account() to authenticated;
revoke all on function nahwi.merge_scores(jsonb) from public, anon;
revoke all on function nahwi.merge_visited(jsonb) from public, anon;
grant execute on function nahwi.merge_visited(jsonb) to authenticated;
grant execute on function nahwi.merge_scores(jsonb) to authenticated;
revoke all on function nahwi.export_my_data() from public, anon;
grant execute on function nahwi.export_my_data() to authenticated;
revoke all on function nahwi.has_licence() from public, anon;
grant execute on function nahwi.has_licence() to authenticated;

-- Table rights for signed-in learners (row-level security above still limits them to their own rows). Nothing for anon.
revoke all on nahwi.profiles, nahwi.scores, nahwi.visited, nahwi.licences from anon;
grant select, update on nahwi.profiles to authenticated;
grant select, insert, update, delete on nahwi.scores to authenticated;
grant select, insert, delete on nahwi.visited to authenticated;
grant select on nahwi.licences to authenticated;


-- ===================================================================================================================
-- 20261108120000_licences_paddle.sql
-- Licences come from Paddle (the merchant of record). provider_id: the Paddle subscription (sub_…) or transaction
-- (txn_…), Apple's (apple:…) or a code's (code:…) the licence comes from; written only by the server. status: the
-- provider's status. manage_url / update_url: the links for the learner to cancel or change the payment method.
-- ===================================================================================================================

do $$
begin
  if exists (select 1 from information_schema.columns
             where table_schema = 'nahwi' and table_name = 'licences' and column_name = 'mollie_id') then
    alter table nahwi.licences rename column mollie_id to provider_id;
  end if;
end $$;

alter table nahwi.licences
  add column if not exists status text check (status is null or char_length(status) <= 30),
  add column if not exists price_id text check (price_id is null or char_length(price_id) <= 80),
  add column if not exists manage_url text check (manage_url is null or manage_url ~ '^https://'),
  add column if not exists update_url text check (update_url is null or update_url ~ '^https://'),
  add column if not exists updated_at timestamptz not null default now();

-- The webhooks write a licence per subscription, so provider_id must be unique (it is, if it came from mollie_id).
do $$
begin
  if not exists (select 1 from pg_indexes where schemaname = 'nahwi' and tablename = 'licences'
                 and indexdef ilike '%unique%(provider_id)%') then
    alter table nahwi.licences add constraint licences_provider_id_key unique (provider_id);
  end if;
end $$;


-- ===================================================================================================================
-- 20261115120000_access_codes.sql
-- Access codes, which give full access without paying, to readers the owner chooses (family, friends, a teacher's
-- class). A code is kept only as the SHA-256 hash of its letters and digits. The owner makes one in the SQL Editor:
--   select nahwi.create_access_code('VRIENDEN-2026', days => 365, max_uses => 10, note => 'family and friends');
-- (nahwi., not public.: a code made with public.create_access_code is The Mantiqi's and opens nothing here.)
-- To see the codes and how often each was used:   select note, days, max_uses, uses, expires_at, active from nahwi.access_codes;
-- To stop a code:                                   update nahwi.access_codes set active = false where note = '…';
-- ===================================================================================================================

create table if not exists nahwi.access_codes (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null unique check (code_hash ~ '^[0-9a-f]{64}$'),
  note text check (note is null or char_length(note) <= 200),
  days int check (days is null or days > 0),
  max_uses int not null default 1 check (max_uses > 0),
  uses int not null default 0 check (uses >= 0),
  expires_at timestamptz,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
-- Row-level security without any policy: readers see nothing; only the owner and the functions below reach it.
alter table nahwi.access_codes enable row level security;

create table if not exists nahwi.code_attempts (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default current_date,
  n int not null default 1,
  primary key (user_id, day)
);
alter table nahwi.code_attempts enable row level security;

-- The form a code is compared in: its letters and digits, upper case.
create or replace function nahwi.code_norm(code text) returns text
language sql immutable set search_path = '' as $$
  select upper(regexp_replace(coalesce(code, ''), '[^A-Za-z0-9]', '', 'g'));
$$;

create or replace function nahwi.code_hash(code text) returns text
language sql immutable set search_path = '' as $$
  select encode(sha256(convert_to(nahwi.code_norm(code), 'UTF8')), 'hex');
$$;

-- Make a code (the owner, in the SQL Editor). Returns its id.
create or replace function nahwi.create_access_code(code text, days int default 365, max_uses int default 1,
  expires_at timestamptz default null, note text default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  new_id uuid;
begin
  if char_length(nahwi.code_norm(code)) < 8 then
    raise exception 'a code needs at least 8 letters or digits';
  end if;
  insert into nahwi.access_codes (code_hash, note, days, max_uses, expires_at)
  values (nahwi.code_hash(code), note, days, max_uses, expires_at)
  returning access_codes.id into new_id;
  return new_id;
end;
$$;

-- Redeem a code for the signed-in reader. Returns { ok: true, until } (until null: for good) or
-- { ok: false, reason } with reason one of signed-out, too-many, unknown, expired, used-up, already.
create or replace function nahwi.redeem_code(code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  c nahwi.access_codes;
  tries int;
  until timestamptz;
begin
  if uid is null then
    return jsonb_build_object('ok', false, 'reason', 'signed-out');
  end if;
  delete from nahwi.code_attempts a where a.user_id = uid and a.day < current_date - 7;
  insert into nahwi.code_attempts as a (user_id) values (uid)
    on conflict (user_id, day) do update set n = a.n + 1
    returning a.n into tries;
  if tries > 10 then
    return jsonb_build_object('ok', false, 'reason', 'too-many');
  end if;
  select * into c from nahwi.access_codes x where x.code_hash = nahwi.code_hash(code) for update;
  if not found or not c.active then
    return jsonb_build_object('ok', false, 'reason', 'unknown');
  end if;
  if exists (select 1 from nahwi.licences l where l.provider_id = 'code:' || c.id || ':' || uid) then
    return jsonb_build_object('ok', false, 'reason', 'already');
  end if;
  if c.expires_at is not null and c.expires_at <= now() then
    return jsonb_build_object('ok', false, 'reason', 'expired');
  end if;
  if c.uses >= c.max_uses then
    return jsonb_build_object('ok', false, 'reason', 'used-up');
  end if;
  until := case when c.days is null then null else now() + make_interval(days => c.days) end;
  insert into nahwi.licences (user_id, kind, provider_id, status, starts_at, ends_at)
  values (uid, 'personal', 'code:' || c.id || ':' || uid, 'code', now(), until);
  update nahwi.access_codes set uses = uses + 1 where id = c.id;
  return jsonb_build_object('ok', true, 'until', until);
end;
$$;

revoke all on function nahwi.create_access_code(text, int, int, timestamptz, text) from public, anon, authenticated;
revoke all on function nahwi.redeem_code(text) from public, anon;
grant execute on function nahwi.redeem_code(text) to authenticated;
revoke all on function nahwi.code_hash(text) from public, anon, authenticated;
revoke all on function nahwi.code_norm(text) from public, anon, authenticated;


-- ===================================================================================================================
-- 20261118120000_hearts.sql
-- Hearts (lib/progress.js), kept with the profile: profiles.hearts is { n, at, r } as the browser keeps it
-- ("nahwi-hearts"). The reader's own browser writes it (lib/account-sync.ts); a refill bought with Paddle is written by
-- api/paddle.js with the service role. A gift of a refill by the owner, in the SQL Editor:
--   update nahwi.profiles set hearts = jsonb_build_object('n', 5, 'at', (extract(epoch from now()) * 1000)::bigint,
--     'r', (extract(epoch from now()) * 1000)::bigint) where id = (select id from auth.users where email = '…');
-- ===================================================================================================================

alter table nahwi.profiles add column if not exists hearts jsonb
  check (hearts is null or (jsonb_typeof(hearts) = 'object' and pg_column_size(hearts) < 200));


-- ===================================================================================================================
-- 20261121120000_comments.sql
-- Questions and remarks under every lesson and term (components/LessonComments.astro). Only a signed-in reader writes;
-- nothing is published by itself (a moderator publishes it, /en/moderate/); readers see published messages through the
-- view comments_public, which holds no account ids.
--
-- Make yourself a moderator of The Nahwi (once, with the address you sign in with; a moderator of The Mantiqi is not
-- one here):
--   insert into nahwi.moderators (user_id) select id from auth.users where email = 'you@example.org'
--   on conflict do nothing;
-- See what waits (or use /en/moderate/ on the site):
--   select created_at, page, locale, display_name, anonymous, body from nahwi.comments where status = 'pending'
--   order by created_at;
-- ===================================================================================================================

create table if not exists nahwi.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  -- The lesson, as its address without the language: terms/fil, study/izzi/3 …
  page text not null check (page ~ '^[a-z0-9][a-z0-9/-]{0,119}$'),
  locale text not null check (locale ~ '^[a-z]{2}$'),
  body text not null check (char_length(btrim(body)) between 2 and 2000),
  display_name text check (char_length(display_name) <= 60),
  anonymous boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'published', 'hidden')),
  reply text check (char_length(reply) <= 2000),
  replied_at timestamptz,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  check (anonymous or char_length(btrim(coalesce(display_name, ''))) > 0)
);
create index if not exists comments_page on nahwi.comments (page, created_at) where status = 'published';
create index if not exists comments_pending on nahwi.comments (created_at) where status = 'pending';
create index if not exists comments_user on nahwi.comments (user_id, created_at);

-- Moderators publish, hide and answer messages. Written only by the owner (SQL Editor).
create table if not exists nahwi.moderators (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);

alter table nahwi.comments enable row level security;
alter table nahwi.moderators enable row level security;

create or replace function nahwi.is_moderator() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from nahwi.moderators m where m.user_id = auth.uid());
$$;
revoke all on function nahwi.is_moderator() from public, anon;
grant execute on function nahwi.is_moderator() to authenticated;

drop policy if exists "own comments: read" on nahwi.comments;
drop policy if exists "own comments: add" on nahwi.comments;
drop policy if exists "own comments: remove" on nahwi.comments;
drop policy if exists "moderators: read" on nahwi.comments;
create policy "own comments: read" on nahwi.comments for select using (auth.uid() = user_id);
-- A new message is always pending and unanswered, whatever the browser sends.
create policy "own comments: add" on nahwi.comments for insert
  with check (auth.uid() = user_id and status = 'pending' and reply is null and replied_at is null and reviewed_at is null);
create policy "own comments: remove" on nahwi.comments for delete using (auth.uid() = user_id);
create policy "moderators: read" on nahwi.comments for select using (nahwi.is_moderator());

-- At most 5 messages an hour and 20 a day per account, and the name trimmed, before a message is stored.
-- (Replaced below by the reports part, which also refuses a blocked account.)
create or replace function nahwi.comments_before_insert() returns trigger
language plpgsql security definer set search_path = '' as $$
declare n_hour int; n_day int;
begin
  select count(*) filter (where created_at > now() - interval '1 hour'), count(*)
    into n_hour, n_day
    from nahwi.comments where user_id = new.user_id and created_at > now() - interval '1 day';
  if n_hour >= 5 or n_day >= 20 then raise exception 'too many messages' using errcode = 'P0001', hint = 'rate'; end if;
  new.body := btrim(new.body);
  new.display_name := case when new.anonymous then null else nullif(btrim(new.display_name), '') end;
  new.created_at := now();
  return new;
end;
$$;
drop trigger if exists comments_before_insert on nahwi.comments;
create trigger comments_before_insert before insert on nahwi.comments
  for each row execute function nahwi.comments_before_insert();

-- What every reader sees: published messages, without account ids, and without the name when it was sent without one.
-- A view runs with its owner's rights, so it shows published rows to readers who cannot read the table itself.
create or replace view nahwi.comments_public as
  select c.id, c.page, c.locale, c.body,
         case when c.anonymous then null else c.display_name end as display_name,
         c.reply, c.replied_at, c.created_at
    from nahwi.comments c
   where c.status = 'published';

-- For moderators: publish, hide or put back to waiting, and answer (an empty answer removes it).
-- (Replaced below by the reports part, which also clears the reports of a message published again.)
create or replace function nahwi.moderate_comment(comment_id uuid, new_status text default null, new_reply text default null)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not nahwi.is_moderator() then raise exception 'not a moderator'; end if;
  if new_status is not null and new_status not in ('pending', 'published', 'hidden') then raise exception 'bad status'; end if;
  update nahwi.comments set
    status = coalesce(new_status, status),
    reviewed_at = case when new_status is null then reviewed_at else now() end,
    reply = case when new_reply is null then reply else nullif(btrim(new_reply), '') end,
    replied_at = case when new_reply is null then replied_at when nullif(btrim(new_reply), '') is null then null else now() end
  where id = comment_id;
  if not found then raise exception 'no such message'; end if;
end;
$$;
revoke all on function nahwi.moderate_comment(uuid, text, text) from public, anon;
grant execute on function nahwi.moderate_comment(uuid, text, text) to authenticated;

-- The data export (account page) also gives the reader's messages.
create or replace function nahwi.export_my_data() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'profile', (select to_jsonb(p) from nahwi.profiles p where p.id = auth.uid()),
    'scores', coalesce((select jsonb_agg(to_jsonb(s) - 'user_id') from nahwi.scores s where s.user_id = auth.uid()), '[]'::jsonb),
    'visited', coalesce((select jsonb_agg(to_jsonb(v) - 'user_id') from nahwi.visited v where v.user_id = auth.uid()), '[]'::jsonb),
    'licences', coalesce((select jsonb_agg(to_jsonb(l) - 'user_id') from nahwi.licences l where l.user_id = auth.uid()), '[]'::jsonb),
    'comments', coalesce((select jsonb_agg(to_jsonb(c) - 'user_id' order by c.created_at) from nahwi.comments c where c.user_id = auth.uid()), '[]'::jsonb)
  );
$$;
revoke all on function nahwi.export_my_data() from public, anon;
grant execute on function nahwi.export_my_data() to authenticated;

-- Rights: anon reads the view only; signed-in readers read the view and their own rows, add and delete their own.
revoke all on nahwi.comments, nahwi.moderators from anon, authenticated;
grant select, insert, delete on nahwi.comments to authenticated;
revoke all on nahwi.comments_public from anon, authenticated;
grant select on nahwi.comments_public to anon, authenticated;


-- ===================================================================================================================
-- 20261126120000_comment_reports.sql
-- Reporting messages and blocking writers. Anyone who can read a published message can report it, with or without an
-- account; a report stores nothing about the reader, only a count on the message (at most 20) and the time. The third
-- report takes the message off the page (back to waiting) until a moderator has read it again. A moderator keeps a
-- message (publishing it again clears its reports) or hides it, and may block its writer: every message of that
-- account is hidden and the account can write no more. Unblocking lets it write again; its old messages stay hidden.
-- ===================================================================================================================

alter table nahwi.comments add column if not exists reports int not null default 0 check (reports between 0 and 20);
alter table nahwi.comments add column if not exists reported_at timestamptz;
create index if not exists comments_reported on nahwi.comments (reported_at) where reports > 0;

-- Accounts that may no longer write. Written only through block_comment_writer() (moderators) and the owner.
create table if not exists nahwi.comment_blocks (
  user_id uuid primary key references auth.users (id) on delete cascade,
  blocked_at timestamptz not null default now()
);
alter table nahwi.comment_blocks enable row level security;
revoke all on nahwi.comment_blocks from anon, authenticated;

-- Report a published message. Runs with the owner's rights, so that anon can count a report on a row it cannot read;
-- a message that is not (or no longer) published is left alone.
create or replace function nahwi.report_comment(comment_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update nahwi.comments
     set reports = least(reports + 1, 20),
         reported_at = now(),
         status = case when reports + 1 >= 3 then 'pending' else status end
   where id = comment_id and status = 'published';
end;
$$;
revoke all on function nahwi.report_comment(uuid) from public;
grant execute on function nahwi.report_comment(uuid) to anon, authenticated;

-- For moderators: block (or unblock) the writer of a message. Blocking hides every message of that account.
create or replace function nahwi.block_comment_writer(comment_id uuid, unblock boolean default false) returns void
language plpgsql security definer set search_path = '' as $$
declare writer uuid;
begin
  if not nahwi.is_moderator() then raise exception 'not a moderator'; end if;
  select c.user_id into writer from nahwi.comments c where c.id = comment_id;
  if writer is null then raise exception 'no such message'; end if;
  if unblock then
    delete from nahwi.comment_blocks where user_id = writer;
  else
    insert into nahwi.comment_blocks (user_id) values (writer) on conflict do nothing;
    update nahwi.comments set status = 'hidden', reviewed_at = now() where user_id = writer and status <> 'hidden';
  end if;
end;
$$;
revoke all on function nahwi.block_comment_writer(uuid, boolean) from public, anon;
grant execute on function nahwi.block_comment_writer(uuid, boolean) to authenticated;

-- The blocked accounts, for moderators only (the moderation page marks their messages); nothing for anyone else.
-- One array, so that the browser gets a plain JSON list.
create or replace function nahwi.blocked_comment_writers() returns uuid[]
language sql stable security definer set search_path = '' as $$
  select coalesce(array_agg(b.user_id), '{}') from nahwi.comment_blocks b where nahwi.is_moderator();
$$;
revoke all on function nahwi.blocked_comment_writers() from public, anon;
grant execute on function nahwi.blocked_comment_writers() to authenticated;

-- A blocked account writes no more; otherwise as before: at most 5 messages an hour and 20 a day, the name trimmed.
create or replace function nahwi.comments_before_insert() returns trigger
language plpgsql security definer set search_path = '' as $$
declare n_hour int; n_day int;
begin
  if exists (select 1 from nahwi.comment_blocks b where b.user_id = new.user_id) then
    raise exception 'blocked' using errcode = 'P0001', hint = 'blocked';
  end if;
  select count(*) filter (where created_at > now() - interval '1 hour'), count(*)
    into n_hour, n_day
    from nahwi.comments where user_id = new.user_id and created_at > now() - interval '1 day';
  if n_hour >= 5 or n_day >= 20 then raise exception 'too many messages' using errcode = 'P0001', hint = 'rate'; end if;
  new.body := btrim(new.body);
  new.display_name := case when new.anonymous then null else nullif(btrim(new.display_name), '') end;
  new.created_at := now();
  new.reports := 0;
  new.reported_at := null;
  return new;
end;
$$;

-- Moderating as before; publishing a message (again) also clears its reports: the moderator has kept it.
create or replace function nahwi.moderate_comment(comment_id uuid, new_status text default null, new_reply text default null)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not nahwi.is_moderator() then raise exception 'not a moderator'; end if;
  if new_status is not null and new_status not in ('pending', 'published', 'hidden') then raise exception 'bad status'; end if;
  update nahwi.comments set
    status = coalesce(new_status, status),
    reviewed_at = case when new_status is null then reviewed_at else now() end,
    reports = case when new_status = 'published' then 0 else reports end,
    reported_at = case when new_status = 'published' then null else reported_at end,
    reply = case when new_reply is null then reply else nullif(btrim(new_reply), '') end,
    replied_at = case when new_reply is null then replied_at when nullif(btrim(new_reply), '') is null then null else now() end
  where id = comment_id;
  if not found then raise exception 'no such message'; end if;
end;
$$;
revoke all on function nahwi.moderate_comment(uuid, text, text) from public, anon;
grant execute on function nahwi.moderate_comment(uuid, text, text) to authenticated;


-- ===================================================================================================================
-- 20261219120000_mantiqi_licences.sql (The Nahwi only: supabase/nahwi-migrations/, no form in public)
-- One subscription for both sites (decisions 2026-12-19). Every subscription is sold through The Mantiqi's Paddle
-- account, whose webhook writes it into public.licences, The Mantiqi's table (with its iPhone purchases, lifetime
-- access and access codes). This function returns the signed-in reader's own rows of it, four columns, read only; the
-- site takes its access from nahwi.licences and from these rows. The only object in nahwi that names public.
-- ===================================================================================================================

create or replace function nahwi.mantiqi_licences()
returns table (starts_at timestamptz, ends_at timestamptz, manage_url text, update_url text)
language sql stable security definer set search_path = '' as $$
  select l.starts_at, l.ends_at, l.manage_url, l.update_url
  from public.licences l
  where l.user_id = auth.uid()
  order by l.ends_at desc nulls first;
$$;
revoke all on function nahwi.mantiqi_licences() from public, anon;
grant execute on function nahwi.mantiqi_licences() to authenticated, service_role;


-- ===================================================================================================================
-- The shared project
-- ===================================================================================================================

-- Accounts made before this file ran (on The Mantiqi) get their profile at The Nahwi; nothing else is copied from
-- The Mantiqi. Safe again at any time: an account that already has one is left alone.
insert into nahwi.profiles (id) select u.id from auth.users u on conflict (id) do nothing;

-- The server's role (the webhooks, with the secret key) reads and writes every table in nahwi, as in public.
grant select, insert, update, delete on all tables in schema nahwi to service_role;
grant usage, select on all sequences in schema nahwi to service_role;
grant execute on all functions in schema nahwi to service_role;

-- Tell the Data API (PostgREST) to read the schema again.
notify pgrst, 'reload schema';

commit;

-- What the SQL Editor shows after Run: every line should read "ok".
select check_name, result, case when ok then 'ok' else 'LOOK AT THIS' end as status from (
  select 1 as n, 'tables in nahwi, each with row-level security' as check_name,
         count(*) || ' tables, ' || count(*) filter (where c.relrowsecurity) || ' with RLS' as result,
         count(*) = 9 and bool_and(c.relrowsecurity) as ok
    from pg_class c where c.relnamespace = 'nahwi'::regnamespace and c.relkind = 'r'
  union all
  select 2, 'accounts without a profile at The Nahwi',
         count(*)::text, count(*) = 0
    from auth.users u where not exists (select 1 from nahwi.profiles p where p.id = u.id)
  union all
  select 3, 'triggers on auth.users (The Mantiqi''s and The Nahwi''s)',
         string_agg(t.tgname, ', ' order by t.tgname),
         bool_or(t.tgname = 'on_auth_user_created_nahwi')
    from pg_trigger t where t.tgrelid = 'auth.users'::regclass and not t.tgisinternal
  union all
  select 4, 'the API roles may use nahwi',
         string_agg(r, ', ' order by r),
         count(*) = 3
    from unnest(array['anon', 'authenticated', 'service_role']) r where has_schema_privilege(r, 'nahwi', 'usage')
  union all
  select 5, 'The Mantiqi''s licences read at The Nahwi (nahwi.mantiqi_licences: signed-in readers, not anon)',
         case when has_function_privilege('authenticated', 'nahwi.mantiqi_licences()', 'execute') then 'readers' else 'not readers' end
           || ', ' || case when has_function_privilege('anon', 'nahwi.mantiqi_licences()', 'execute') then 'anon' else 'not anon' end,
         has_function_privilege('authenticated', 'nahwi.mantiqi_licences()', 'execute')
           and not has_function_privilege('anon', 'nahwi.mantiqi_licences()', 'execute')
) checks order by n;
