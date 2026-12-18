-- NOT FOR THE NAHWI'S DATABASE AS IT STANDS: The Nahwi shares The Mantiqi's Supabase project, where public is The
-- Mantiqi's schema (decisions 2026-12-18). Run supabase/nahwi-schema.sql instead, which holds this file in nahwi; this
-- file stays here in the public form, as The Mantiqi has it, for the tests (supabase/README.md).
-- The Nahwi: reporting messages and blocking writers, for the questions and remarks under the lessons
-- (20261121120000_comments.sql), as The Mantiqi has them (its commit f9feb3c). Google Play and Apple ask this of an app
-- with content from users (Google Play's policy on user-generated content, App Review Guideline 1.2): a way to report
-- a message, a timely answer to a report, and a way to keep an abusive writer out.
-- Safe to run more than once. Apply in the SQL Editor (supabase/README.md), after the comments migration.
--
-- Principles:
-- * Anyone who can read a published message can report it, with or without an account; a report stores nothing about
--   the reader, only a count on the message (at most 20) and the time of the last report.
-- * The third report takes the message off the page at once (back to waiting) until a moderator has read it again.
-- * A moderator sees reported messages first (/en/moderate/), keeps one (publishing it again clears its reports) or
--   hides it, and may block its writer: every message of that account is hidden and the account can write no more.
--   Unblocking lets the account write again; its old messages stay hidden.

alter table public.comments add column if not exists reports int not null default 0 check (reports between 0 and 20);
alter table public.comments add column if not exists reported_at timestamptz;
create index if not exists comments_reported on public.comments (reported_at) where reports > 0;

-- Accounts that may no longer write. Written only through block_comment_writer() (moderators) and the owner.
create table if not exists public.comment_blocks (
  user_id uuid primary key references auth.users (id) on delete cascade,
  blocked_at timestamptz not null default now()
);
alter table public.comment_blocks enable row level security;
revoke all on public.comment_blocks from anon, authenticated;

-- Report a published message. Runs with the owner's rights, so that anon can count a report on a row it cannot read;
-- a message that is not (or no longer) published is left alone.
create or replace function public.report_comment(comment_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.comments
     set reports = least(reports + 1, 20),
         reported_at = now(),
         status = case when reports + 1 >= 3 then 'pending' else status end
   where id = comment_id and status = 'published';
end;
$$;
revoke all on function public.report_comment(uuid) from public;
grant execute on function public.report_comment(uuid) to anon, authenticated;

-- For moderators: block (or unblock) the writer of a message. Blocking hides every message of that account.
create or replace function public.block_comment_writer(comment_id uuid, unblock boolean default false) returns void
language plpgsql security definer set search_path = '' as $$
declare writer uuid;
begin
  if not public.is_moderator() then raise exception 'not a moderator'; end if;
  select c.user_id into writer from public.comments c where c.id = comment_id;
  if writer is null then raise exception 'no such message'; end if;
  if unblock then
    delete from public.comment_blocks where user_id = writer;
  else
    insert into public.comment_blocks (user_id) values (writer) on conflict do nothing;
    update public.comments set status = 'hidden', reviewed_at = now() where user_id = writer and status <> 'hidden';
  end if;
end;
$$;
revoke all on function public.block_comment_writer(uuid, boolean) from public, anon;
grant execute on function public.block_comment_writer(uuid, boolean) to authenticated;

-- The blocked accounts, for moderators only (the moderation page marks their messages); nothing for anyone else.
-- One array, so that the browser gets a plain JSON list.
create or replace function public.blocked_comment_writers() returns uuid[]
language sql stable security definer set search_path = '' as $$
  select coalesce(array_agg(b.user_id), '{}') from public.comment_blocks b where public.is_moderator();
$$;
revoke all on function public.blocked_comment_writers() from public, anon;
grant execute on function public.blocked_comment_writers() to authenticated;

-- A blocked account writes no more; otherwise as before: at most 5 messages an hour and 20 a day, the name trimmed.
create or replace function public.comments_before_insert() returns trigger
language plpgsql security definer set search_path = '' as $$
declare n_hour int; n_day int;
begin
  if exists (select 1 from public.comment_blocks b where b.user_id = new.user_id) then
    raise exception 'blocked' using errcode = 'P0001', hint = 'blocked';
  end if;
  select count(*) filter (where created_at > now() - interval '1 hour'), count(*)
    into n_hour, n_day
    from public.comments where user_id = new.user_id and created_at > now() - interval '1 day';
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
create or replace function public.moderate_comment(comment_id uuid, new_status text default null, new_reply text default null)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_moderator() then raise exception 'not a moderator'; end if;
  if new_status is not null and new_status not in ('pending', 'published', 'hidden') then raise exception 'bad status'; end if;
  update public.comments set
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
revoke all on function public.moderate_comment(uuid, text, text) from public, anon;
grant execute on function public.moderate_comment(uuid, text, text) to authenticated;
