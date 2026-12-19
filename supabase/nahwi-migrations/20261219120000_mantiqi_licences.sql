-- The Nahwi: full access bought for The Mantiqi counts here too (decisions 2026-12-19: one subscription for both
-- sites). Run in The Mantiqi's Supabase project: SQL Editor → paste this whole file → Run. Safe to run more than once.
-- The same statements stand in supabase/nahwi-schema.sql (apps/web/test/shared-project.test.ts keeps them the same),
-- so running that whole file again does the same.
--
-- Every subscription, on either site, is sold through The Mantiqi's Paddle account, whose webhook
-- (themantiqi.com/api/paddle/) writes it into public.licences, The Mantiqi's table; The Mantiqi's iPhone purchases
-- (RevenueCat), its lifetime access and its access codes are there too. The Nahwi reads its access from its own
-- nahwi.licences (its own access codes and staff licences) and from this function, which returns the signed-in
-- reader's own rows of public.licences, and only the four columns the site needs: when access starts and ends, and the
-- links to manage the subscription (Paddle's or Apple's).
--
-- It is the only object in nahwi that names public, and it only reads. It runs as its owner (security definer), so
-- that it does not depend on The Mantiqi's grants on its table; it returns nothing without a signed-in reader, and
-- only signed-in readers (and the server's role) may call it.

begin;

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

notify pgrst, 'reload schema';

commit;
