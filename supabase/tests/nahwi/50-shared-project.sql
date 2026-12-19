-- The Nahwi beside The Mantiqi in one Supabase project (supabase/nahwi-schema.sql, decisions 2026-12-18). Run from the
-- repository root on a fresh database after the mock and The Mantiqi's migrations (supabase/tests/nahwi/run.sh does
-- that). Every check stops the run if it fails; the lines starting with "ok" say what held.
\set ON_ERROR_STOP on
\pset tuples_only on
\pset format unaligned

-- The Mantiqi as it stands before The Nahwi comes: two accounts with progress, a moderator, an access code and a
-- published message.
insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'a@x'), ('22222222-2222-2222-2222-222222222222', 'b@x');
insert into public.moderators (user_id) values ('11111111-1111-1111-1111-111111111111');
select public.create_access_code('MANTIQI-CODE-1', days => 30) is not null;
set role authenticated;
set request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
select count(*) from public.merge_scores('{"jins": 8}'::jsonb);
set request.jwt.claim.sub = '22222222-2222-2222-2222-222222222222';
insert into public.comments (user_id, page, locale, body, display_name)
  values ('22222222-2222-2222-2222-222222222222', 'terms/jins', 'en', 'A question on The Mantiqi', 'B');
reset role;
update public.comments set status = 'published';

-- Everything of The Mantiqi's in the database, as one fingerprint: its functions (with their rights), tables, views
-- and their rights, columns, constraints, policies, indexes, triggers (also on auth.users), the schema's rights and
-- default rights, and the rows of its tables.
create temp view mantiqi as
select md5(string_agg(x, E'\n' order by x)) as fp from (
  select 'fn ' || p.oid::regprocedure::text || pg_get_functiondef(p.oid) || coalesce(p.proacl::text, '') as x
    from pg_proc p where p.pronamespace = 'public'::regnamespace
  union all select 'rel ' || c.relname || c.relkind::text || c.relrowsecurity::text || coalesce(c.relacl::text, '')
    from pg_class c where c.relnamespace = 'public'::regnamespace
  union all select 'col ' || table_name || '.' || column_name || data_type || is_nullable || coalesce(column_default, '')
    from information_schema.columns where table_schema = 'public'
  union all select 'con ' || conname || pg_get_constraintdef(oid) from pg_constraint where connamespace = 'public'::regnamespace
  union all select 'pol ' || tablename || policyname || cmd || roles::text || coalesce(qual, '') || coalesce(with_check, '')
    from pg_policies where schemaname = 'public'
  union all select 'idx ' || indexdef from pg_indexes where schemaname = 'public'
  union all select 'trg ' || tgrelid::regclass::text || tgname || tgfoid::regproc::text || tgenabled::text
    from pg_trigger where not tgisinternal and tgfoid::regproc::text not like 'nahwi.%'
  union all select 'nsp ' || coalesce(nspacl::text, '') from pg_namespace where nspname = 'public'
  union all select 'def ' || coalesce(defaclacl::text, '') from pg_default_acl where defaclnamespace = 'public'::regnamespace
  union all select 'row profiles ' || t::text from public.profiles t
  union all select 'row scores ' || t::text from public.scores t
  union all select 'row visited ' || t::text from public.visited t
  union all select 'row licences ' || t::text from public.licences t
  union all select 'row access_codes ' || t::text from public.access_codes t
  union all select 'row code_attempts ' || t::text from public.code_attempts t
  union all select 'row comments ' || t::text from public.comments t
  union all select 'row moderators ' || t::text from public.moderators t
  union all select 'row comment_blocks ' || t::text from public.comment_blocks t
) s;
create temp table before_first as select fp from mantiqi;

\i supabase/nahwi-schema.sql

do $$ begin assert (select fp from mantiqi) = (select fp from before_first), 'nahwi-schema.sql changed something of The Mantiqi'; end $$;
select 'ok: running nahwi-schema.sql changed nothing of The Mantiqi (public, its trigger on auth.users, its rows)';

do $$ begin
  assert (select count(*) from nahwi.profiles) = 2, 'the accounts made before have no profile at The Nahwi';
  assert (select count(*) from nahwi.scores) = 0, 'progress was copied from The Mantiqi';
end $$;
select 'ok: accounts made on The Mantiqi before have a profile at The Nahwi, and nothing else came over';

-- The same objects in nahwi as in public, defined the same way once "nahwi." reads "public." (only the function that
-- makes a profile differs, by design: on conflict do nothing, and it never stops a sign-up). One function is The
-- Nahwi's alone: mantiqi_licences, which reads The Mantiqi's licences (one subscription for both sites, decisions
-- 2026-12-19; checked on its own further down).
do $$
declare d text;
begin
  select string_agg(p.proname, ', ') into d from pg_proc p where p.pronamespace = 'nahwi'::regnamespace
    and p.proname not in ('handle_new_user', 'mantiqi_licences')
    and regexp_replace(pg_get_functiondef(p.oid), 'nahwi\.', 'public.', 'g') is distinct from (
      select pg_get_functiondef(q.oid) from pg_proc q where q.pronamespace = 'public'::regnamespace
        and q.proname = p.proname and pg_get_function_identity_arguments(q.oid) = pg_get_function_identity_arguments(p.oid));
  assert d is null, 'functions differ from public: ' || d;
  select string_agg(coalesce(a.proname, b.proname), ', ') into d
    from (select proname from pg_proc where pronamespace = 'nahwi'::regnamespace and proname <> 'mantiqi_licences') a
    full join (select proname from pg_proc where pronamespace = 'public'::regnamespace) b using (proname)
   where a.proname is null or b.proname is null;
  assert d is null, 'functions only in one schema: ' || d;
  select string_agg(p.proname, ', ') into d from pg_proc p where p.pronamespace = 'nahwi'::regnamespace
    and (p.proconfig is null or not p.proconfig @> array['search_path=""']);
  assert d is null, 'functions without search_path = '''': ' || d;
  select string_agg(p.proname, ', ') into d from pg_proc p where p.pronamespace = 'nahwi'::regnamespace
    and p.proname <> 'mantiqi_licences' and pg_get_functiondef(p.oid) ~ '\mpublic\.';
  assert d is null, 'functions in nahwi that name public: ' || d;
end $$;
select 'ok: every function of the migrations is in nahwi, the same once nahwi reads public, with search_path '''' and no reference to public (but mantiqi_licences)';

set search_path = '';
do $$
declare n int;
begin
  select count(*) into n from (
    (select table_name, column_name, data_type, is_nullable, column_default from information_schema.columns where table_schema = 'nahwi'
     except select table_name, column_name, data_type, is_nullable, column_default from information_schema.columns where table_schema = 'public')
    union all
    (select table_name, column_name, data_type, is_nullable, column_default from information_schema.columns where table_schema = 'public'
     except select table_name, column_name, data_type, is_nullable, column_default from information_schema.columns where table_schema = 'nahwi')) x;
  assert n = 0, n || ' columns differ';
  select count(*) into n from (
    (select r.relname, c.conname, regexp_replace(pg_get_constraintdef(c.oid), 'nahwi\.', 'public.', 'g') from pg_catalog.pg_constraint c
       join pg_catalog.pg_class r on r.oid = c.conrelid where c.connamespace = 'nahwi'::regnamespace
     except select r.relname, c.conname, pg_get_constraintdef(c.oid) from pg_catalog.pg_constraint c
       join pg_catalog.pg_class r on r.oid = c.conrelid where c.connamespace = 'public'::regnamespace)
    union all
    (select r.relname, c.conname, pg_get_constraintdef(c.oid) from pg_catalog.pg_constraint c
       join pg_catalog.pg_class r on r.oid = c.conrelid where c.connamespace = 'public'::regnamespace
     except select r.relname, c.conname, regexp_replace(pg_get_constraintdef(c.oid), 'nahwi\.', 'public.', 'g') from pg_catalog.pg_constraint c
       join pg_catalog.pg_class r on r.oid = c.conrelid where c.connamespace = 'nahwi'::regnamespace)) x;
  assert n = 0, n || ' constraints differ';
  select count(*) into n from (
    (select tablename, policyname, cmd, roles::text, regexp_replace(coalesce(qual, ''), 'nahwi\.', 'public.', 'g'),
            regexp_replace(coalesce(with_check, ''), 'nahwi\.', 'public.', 'g') from pg_catalog.pg_policies where schemaname = 'nahwi'
     except select tablename, policyname, cmd, roles::text, coalesce(qual, ''), coalesce(with_check, '') from pg_catalog.pg_policies where schemaname = 'public')
    union all
    (select tablename, policyname, cmd, roles::text, coalesce(qual, ''), coalesce(with_check, '') from pg_catalog.pg_policies where schemaname = 'public'
     except select tablename, policyname, cmd, roles::text, regexp_replace(coalesce(qual, ''), 'nahwi\.', 'public.', 'g'),
            regexp_replace(coalesce(with_check, ''), 'nahwi\.', 'public.', 'g') from pg_catalog.pg_policies where schemaname = 'nahwi')) x;
  assert n = 0, n || ' policies differ';
  select count(*) into n from (
    (select tablename, indexname, regexp_replace(indexdef, 'nahwi\.', 'public.', 'g') from pg_catalog.pg_indexes where schemaname = 'nahwi'
     except select tablename, indexname, indexdef from pg_catalog.pg_indexes where schemaname = 'public')
    union all
    (select tablename, indexname, indexdef from pg_catalog.pg_indexes where schemaname = 'public'
     except select tablename, indexname, regexp_replace(indexdef, 'nahwi\.', 'public.', 'g') from pg_catalog.pg_indexes where schemaname = 'nahwi')) x;
  assert n = 0, n || ' indexes differ';
  assert regexp_replace(pg_get_viewdef('nahwi.comments_public'::regclass), 'nahwi\.', 'public.', 'g')
       = pg_get_viewdef('public.comments_public'::regclass), 'the view comments_public differs';
  assert (select count(*) from pg_catalog.pg_class where relnamespace = 'nahwi'::regnamespace and relkind = 'r' and not relrowsecurity) = 0,
    'a table in nahwi without row-level security';
  assert (select count(*) from pg_catalog.pg_trigger where tgrelid = 'nahwi.comments'::regclass and tgname = 'comments_before_insert'
          and tgfoid = 'nahwi.comments_before_insert'::regproc) = 1, 'the trigger on nahwi.comments is missing';
end $$;
reset search_path;
select 'ok: the same columns, constraints, policies, indexes, view and comment trigger in nahwi as in public; row-level security on every table';

-- Supabase's auth server makes an account (as its own role, like signing up on either site): a profile in both.
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'supabase_auth_admin') then create role supabase_auth_admin nologin; end if;
end $$;
grant usage on schema auth to supabase_auth_admin;
grant select, insert, delete on auth.users to supabase_auth_admin;
set role supabase_auth_admin;
insert into auth.users (id, email) values ('33333333-3333-3333-3333-333333333333', 'c@x');
reset role;
do $$ begin
  assert exists (select 1 from public.profiles where id = '33333333-3333-3333-3333-333333333333'), 'no profile at The Mantiqi';
  assert exists (select 1 from nahwi.profiles where id = '33333333-3333-3333-3333-333333333333'), 'no profile at The Nahwi';
  assert (select count(*) from pg_trigger where tgrelid = 'auth.users'::regclass and not tgisinternal) = 2, 'not two triggers on auth.users';
end $$;
select 'ok: a new account (made by the auth server''s role) gets a profile at The Mantiqi and at The Nahwi';

-- The data stays apart: progress, export, moderators, codes and messages.
set role authenticated;
set request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
select count(*) from nahwi.merge_scores('{"fil": 9}'::jsonb);
do $$ begin
  assert (select array_agg(key) from nahwi.scores) = array['fil'], 'nahwi.scores holds more than The Nahwi''s';
  assert (select array_agg(key) from public.scores) = array['jins'], 'public.scores changed';
  assert (select jsonb_agg(s->>'key') from jsonb_array_elements(nahwi.export_my_data()->'scores') s) = '["fil"]', 'The Nahwi''s export holds The Mantiqi''s scores';
  assert (select jsonb_agg(s->>'key') from jsonb_array_elements(public.export_my_data()->'scores') s) = '["jins"]', 'The Mantiqi''s export holds The Nahwi''s scores';
  assert public.is_moderator() and not nahwi.is_moderator(), 'a moderator of The Mantiqi is one at The Nahwi';
  assert nahwi.redeem_code('MANTIQI-CODE-1')->>'reason' = 'unknown', 'The Mantiqi''s code opens The Nahwi';
  assert not nahwi.has_licence(), 'a licence at The Nahwi from The Mantiqi''s code';
end $$;
reset role;
set role anon;
do $$ begin
  assert (select count(*) from nahwi.comments_public) = 0, 'The Mantiqi''s message shows at The Nahwi';
  assert (select count(*) from public.comments_public) = 1, 'The Mantiqi''s message is gone';
end $$;
reset role;
select 'ok: progress, the export, moderators, access codes and messages stay apart in the two schemas';

-- The rights the Data API (PostgREST) uses.
set role anon;
do $$
begin
  perform count(*) from nahwi.comments_public;
  perform nahwi.report_comment('00000000-0000-0000-0000-000000000000');
  begin perform count(*) from nahwi.profiles; assert false, 'anon read nahwi.profiles'; exception when insufficient_privilege then null; end;
  begin perform count(*) from nahwi.comments; assert false, 'anon read nahwi.comments'; exception when insufficient_privilege then null; end;
  begin perform nahwi.merge_scores('{}'); assert false, 'anon merged scores'; exception when insufficient_privilege then null; end;
  begin perform nahwi.delete_my_account(); assert false, 'anon called delete_my_account'; exception when insufficient_privilege then null; end;
  begin perform nahwi.create_access_code('ANON-MADE-CODE'); assert false, 'anon made a code'; exception when insufficient_privilege then null; end;
end $$;
reset role;
set role authenticated;
set request.jwt.claim.sub = '33333333-3333-3333-3333-333333333333';
do $$
begin
  assert (select count(*) from nahwi.profiles) = 1, 'a reader sees other profiles';
  begin perform nahwi.create_access_code('READER-MADE-CODE'); assert false, 'a reader made a code'; exception when insufficient_privilege then null; end;
  begin insert into nahwi.licences (user_id, kind) values ('33333333-3333-3333-3333-333333333333', 'personal'); assert false, 'a reader gave itself a licence';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
-- The webhooks' role (the secret key): a licence by provider_id, and a hearts refill written as an upsert on the profile.
set role service_role;
insert into nahwi.licences (user_id, kind, provider_id, status) values ('33333333-3333-3333-3333-333333333333', 'personal', 'sub_test', 'active')
  on conflict (provider_id) do update set status = excluded.status;
insert into nahwi.profiles (id, hearts) values ('33333333-3333-3333-3333-333333333333', '{"n": 5, "at": 1, "r": 1}')
  on conflict (id) do update set hearts = excluded.hearts;
update nahwi.licences set status = 'canceled' where provider_id = 'sub_test';
reset role;
do $$ begin
  assert (select status from nahwi.licences where provider_id = 'sub_test') = 'canceled', 'the service role could not write a licence';
  assert (select hearts->>'n' from nahwi.profiles where id = '33333333-3333-3333-3333-333333333333') = '5', 'the service role could not refill hearts';
  assert (select count(*) from public.licences) = 0, 'a licence reached public';
end $$;
select 'ok: anon reads only the view and reports; a reader reads only their own rows; the service role writes licences and hearts';

-- One subscription for both sites (decisions 2026-12-19): a licence The Mantiqi's webhooks wrote into public.licences
-- is read at The Nahwi through nahwi.mantiqi_licences(): the reader's own rows only, four columns, nothing written.
do $$
declare def text := pg_get_functiondef('nahwi.mantiqi_licences()'::regprocedure);
begin
  assert (select prosecdef and provolatile = 's' and proconfig @> array['search_path=""'] from pg_proc
          where oid = 'nahwi.mantiqi_licences()'::regprocedure), 'mantiqi_licences is not stable, security definer, search_path ''''';
  assert pg_get_function_result('nahwi.mantiqi_licences()'::regprocedure)
       = 'TABLE(starts_at timestamp with time zone, ends_at timestamp with time zone, manage_url text, update_url text)',
    'mantiqi_licences returns more than the site needs: ' || pg_get_function_result('nahwi.mantiqi_licences()'::regprocedure);
  assert (select array_agg(distinct m[1]) from regexp_matches(def, '\m(public\.\w+)', 'g') m) = array['public.licences'],
    'mantiqi_licences names more of public than its licences';
  assert def !~* '\m(insert|update|delete|truncate|alter|drop|create table)\M', 'mantiqi_licences writes';
end $$;
insert into public.licences (user_id, kind, provider_id, status, starts_at, ends_at, manage_url, update_url) values
  ('11111111-1111-1111-1111-111111111111', 'personal', 'sub_bought_on_either_site', 'active', now() - interval '1 day',
   now() + interval '30 days', 'https://buyer.paddle.com/cancel', 'https://buyer.paddle.com/update'),
  ('11111111-1111-1111-1111-111111111111', 'personal', 'sub_ended', 'canceled', now() - interval '90 days',
   now() - interval '60 days', null, null);
create temp table before_read as select fp from mantiqi;
set role authenticated;
set request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
do $$ begin
  assert (select count(*) from nahwi.mantiqi_licences()) = 2, 'The Mantiqi''s licences do not show at The Nahwi';
  assert (select manage_url from nahwi.mantiqi_licences() limit 1) = 'https://buyer.paddle.com/cancel',
    'the newest licence (and its link to cancel) does not come first';
  assert not nahwi.has_licence() and (select count(*) from nahwi.licences) = 0, 'The Mantiqi''s licence was copied into nahwi';
end $$;
set request.jwt.claim.sub = '33333333-3333-3333-3333-333333333333';
do $$ begin assert (select count(*) from nahwi.mantiqi_licences()) = 0, 'a reader sees another account''s licences'; end $$;
set request.jwt.claim.sub = '';
do $$ begin assert (select count(*) from nahwi.mantiqi_licences()) = 0, 'licences without a signed-in reader'; end $$;
reset role;
set role anon;
do $$ begin
  begin perform nahwi.mantiqi_licences(); assert false, 'anon read The Mantiqi''s licences'; exception when insufficient_privilege then null; end;
end $$;
reset role;
set role service_role;
do $$ begin assert (select count(*) from nahwi.mantiqi_licences()) = 0, 'the server''s role, without a reader, got licences'; end $$;
reset role;
do $$ begin assert (select fp from mantiqi) = (select fp from before_read), 'reading The Mantiqi''s licences changed The Mantiqi'; end $$;
delete from public.licences where provider_id in ('sub_bought_on_either_site', 'sub_ended');
select 'ok: The Mantiqi''s licences show at The Nahwi (mantiqi_licences): the reader''s own, newest first, four columns, read only, not for anon';

-- A sign-up is never stopped by The Nahwi: if its profile cannot be made, the account is made all the same.
alter table nahwi.profiles add constraint test_refuse_every_row check (false) not valid;
set role supabase_auth_admin;
insert into auth.users (id, email) values ('44444444-4444-4444-4444-444444444444', 'd@x');
reset role;
alter table nahwi.profiles drop constraint test_refuse_every_row;
do $$ begin
  assert exists (select 1 from auth.users where id = '44444444-4444-4444-4444-444444444444'), 'the sign-up was stopped';
  assert exists (select 1 from public.profiles where id = '44444444-4444-4444-4444-444444444444'), 'no profile at The Mantiqi';
  assert not exists (select 1 from nahwi.profiles where id = '44444444-4444-4444-4444-444444444444'), 'the test did not refuse the profile';
end $$;
select 'ok: when The Nahwi''s profile cannot be made, the account is made all the same (a warning only)';

-- Run again: the missing profile is made, nothing is lost or doubled, and The Mantiqi is still untouched.
create temp table before_again as select fp from mantiqi;
\i supabase/nahwi-schema.sql
do $$ begin
  assert (select fp from mantiqi) = (select fp from before_again), 'running nahwi-schema.sql again changed something of The Mantiqi';
  assert exists (select 1 from nahwi.profiles where id = '44444444-4444-4444-4444-444444444444'), 'the backfill did not make the missing profile';
  assert (select count(*) from nahwi.profiles) = 4, 'profiles lost or doubled';
  assert (select score from nahwi.scores where key = 'fil') = 9, 'progress lost';
  assert (select hearts->>'n' from nahwi.profiles where id = '33333333-3333-3333-3333-333333333333') = '5', 'hearts lost';
  assert (select count(*) from nahwi.licences) = 1, 'licences lost or doubled';
  assert (select count(*) from pg_trigger where tgrelid = 'auth.users'::regclass and not tgisinternal) = 2, 'triggers on auth.users doubled';
  assert (select count(*) from pg_policies where schemaname = 'nahwi') = 14, 'policies lost or doubled';
end $$;
select 'ok: running the file again makes the missing profile, keeps every row, doubles nothing and leaves The Mantiqi alone';

-- Deleting an account deletes it on both sites, from either site.
set role authenticated;
set request.jwt.claim.sub = '33333333-3333-3333-3333-333333333333';
select nahwi.delete_my_account();
set request.jwt.claim.sub = '22222222-2222-2222-2222-222222222222';
select public.delete_my_account();
reset role;
do $$ begin
  assert not exists (select 1 from auth.users where id in ('33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222')), 'an account is left';
  assert not exists (select 1 from public.profiles where id in ('33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222')), 'a profile is left at The Mantiqi';
  assert not exists (select 1 from nahwi.profiles where id in ('33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222')), 'a profile is left at The Nahwi';
  assert (select count(*) from nahwi.licences) = 0, 'a licence is left at The Nahwi';
  assert (select count(*) from public.comments) = 0, 'a message is left at The Mantiqi';
  assert (select count(*) from nahwi.profiles) = 2 and (select count(*) from public.profiles) = 2, 'other accounts were touched';
end $$;
select 'ok: deleting the account on The Nahwi deletes it on The Mantiqi too, and the other way round; other accounts stay';
