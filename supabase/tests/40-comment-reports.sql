-- Checks reports and blocks (20261126120000_comment_reports.sql): anyone may report a published message, which keeps
-- only a count; the third report takes it off the page; a reader cannot set reports on their own message, report a
-- waiting one, or block; a moderator keeps a message (its reports cleared) or blocks its writer, whose messages are
-- all hidden and who can write no more until unblocked. Run on a fresh database after the mock and all migrations.
insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111','a@x'), ('22222222-2222-2222-2222-222222222222','b@x'), ('99999999-9999-9999-9999-999999999999','mod@x');
insert into public.moderators (user_id) values ('99999999-9999-9999-9999-999999999999');

set role authenticated;
set request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
insert into public.comments (user_id, page, locale, body, display_name, reports) values
  ('11111111-1111-1111-1111-111111111111', 'terms/jins', 'en', 'A first message', 'Amina', 20),
  ('11111111-1111-1111-1111-111111111111', 'terms/jins', 'en', 'A second message', 'Amina', 0),
  ('11111111-1111-1111-1111-111111111111', 'terms/fasl', 'en', 'A third, still waiting', 'Amina', 0);
select 'a writer cannot set reports', max(reports) from public.comments;
set request.jwt.claim.sub = '22222222-2222-2222-2222-222222222222';
insert into public.comments (user_id, page, locale, body, display_name) values
  ('22222222-2222-2222-2222-222222222222', 'terms/jins', 'en', 'B writes too', 'Bilal');
do $$ begin
  perform public.block_comment_writer((select id from public.comments_public limit 1), false);
  raise notice 'reader blocked: SHOULD NOT HAPPEN';
exception when others then raise notice 'reader cannot block: %', sqlerrm; end $$;

set request.jwt.claim.sub = '99999999-9999-9999-9999-999999999999';
select public.moderate_comment(id, 'published', null) from public.comments where body <> 'A third, still waiting';
select 'published', count(*) from public.comments_public;

reset role;
set role anon;
select public.report_comment((select id from public.comments_public where body = 'A first message'));
select 'one report, still shown', count(*) from public.comments_public where body = 'A first message';
select public.report_comment((select id from public.comments_public where body = 'A first message'));
select public.report_comment((select id from public.comments_public where body = 'A first message'));
select 'third report: off the page', count(*) from public.comments_public where body = 'A first message';
do $$ declare n int; begin select count(*) into n from public.comments; raise notice 'anon read the table: % rows', n; exception when others then raise notice 'anon still cannot read the table: %', sqlerrm; end $$;
do $$ declare n int; begin select count(*) into n from public.comment_blocks; raise notice 'anon read the blocks: % rows', n; exception when others then raise notice 'anon cannot read the blocks: %', sqlerrm; end $$;
-- A message that is not published is not touched by a report.
reset role;
select 'waiting one before', reports from public.comments where body = 'A third, still waiting';
select id as waiting_id from public.comments where body = 'A third, still waiting' \gset
set role anon;
select public.report_comment(:'waiting_id');
reset role;
select 'waiting one after', reports from public.comments where body = 'A third, still waiting';
select 'reported: count, status', reports, status from public.comments where body = 'A first message';

set role authenticated;
set request.jwt.claim.sub = '99999999-9999-9999-9999-999999999999';
select 'moderator sees reported', count(*) from public.comments where reports > 0;
select public.moderate_comment((select id from public.comments where body = 'A first message'), 'published', null);
select 'kept: reports cleared, shown again', reports, reported_at is null, status from public.comments where body = 'A first message';
select 'none blocked yet', cardinality(public.blocked_comment_writers());
select public.block_comment_writer((select id from public.comments where body = 'A first message'), false);
select 'A blocked', public.blocked_comment_writers();
select 'all of A hidden', bool_and(status = 'hidden'), count(*) from public.comments where user_id = '11111111-1111-1111-1111-111111111111';
select 'B untouched', status from public.comments where user_id = '22222222-2222-2222-2222-222222222222';

set request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
select 'a writer reads no blocks', cardinality(public.blocked_comment_writers());
do $$ begin
  insert into public.comments (user_id, page, locale, body, display_name) values ('11111111-1111-1111-1111-111111111111', 'terms/jins', 'en', 'Still here', 'Amina');
  raise notice 'blocked wrote: SHOULD NOT HAPPEN';
exception when others then raise notice 'blocked account cannot write: %', sqlerrm; end $$;
select 'A still deletes own', count(*) from public.comments;
delete from public.comments where body = 'A second message';
select 'A deleted one', count(*) from public.comments;

set request.jwt.claim.sub = '99999999-9999-9999-9999-999999999999';
select public.block_comment_writer((select id from public.comments where body = 'A first message'), true);
set request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
insert into public.comments (user_id, page, locale, body, display_name) values ('11111111-1111-1111-1111-111111111111', 'terms/jins', 'en', 'Back again', 'Amina');
select 'unblocked: writes again, old ones stay hidden', array_agg(status order by body) from public.comments;

reset role;
delete from auth.users where id = '11111111-1111-1111-1111-111111111111';
select 'account deleted: block gone', count(*) from public.comment_blocks;
