# Supabase

The database for optional accounts, progress on every device and licences for full access. How the site uses it:
`docs/accounts-payments.md`.

## The Nahwi's schema in The Mantiqi's project

The Nahwi has no Supabase project of its own: it shares The Mantiqi's (EU, Frankfurt; decisions 2026-12-18), whose
public URL and publishable key are in `apps/web/src/config/supabase-public.ts`; the secret key would go only into
Vercel (`SUPABASE_SERVICE_ROLE_KEY`, the same secret key as The Mantiqi's), for The Nahwi's own webhooks, which take no
sales since 19 December 2026 (every sale goes through The Mantiqi's webhook): it is not needed there. The Mantiqi's data is in the schema `public`;
The Nahwi's is in its own schema `nahwi`, made by **`nahwi-schema.sql`**: every object of `migrations/` (in this
repository written for `public`, as The Mantiqi has them), made again in the same order in `nahwi`, safe to run more
than once, all in one transaction. Accounts (`auth.users`) are shared: one account for both sites.

Running it (once, and again after a change to it):

1. Supabase dashboard → The Mantiqi's project → **SQL Editor** → New query.
2. Paste the whole of `nahwi-schema.sql` and press **Run**. The result is five lines, each with status `ok`: nine
   tables in `nahwi`, each with row-level security; no account without a profile at The Nahwi; the triggers
   `on_auth_user_created` (The Mantiqi's) and `on_auth_user_created_nahwi`; the API roles may use `nahwi`; signed-in
   readers, not anon, may read The Mantiqi's licences through `nahwi.mantiqi_licences()`.
3. **Project Settings → Data API** (older dashboards: Settings → API) **→ Exposed schemas**: add `nahwi`, keep
   `public` (and whatever else is there), and save. Do not remove `public` or move `nahwi` before it: a request that
   names no schema, as all of The Mantiqi's do, goes to the first one.
   Without `nahwi` here every request of The Nahwi is refused (406, `PGRST106`), so nothing works yet, but nothing
   reaches The Mantiqi's data either.
4. Make yourself a moderator of The Nahwi (a moderator of The Mantiqi is not one here):
   `insert into nahwi.moderators (user_id) select id from auth.users where email = 'you@example.org' on conflict do nothing;`
5. Then `ACCOUNTS = true` in `apps/web/src/config/site.ts` (`docs/setup-new-site.md`, step 6).

What it touches outside `nahwi`: only its own trigger on `auth.users`, `on_auth_user_created_nahwi`, made once and
never dropped or replaced. It gives every new account (made on either site) a profile in `nahwi`, beside the one
The Mantiqi's trigger makes in `public`, and never stops a sign-up: if the profile cannot be made, the account is
made all the same (a warning in the log) and the file's backfill, run again, makes it. The site copes with a missing
profile meanwhile (the madrasa path and the hearts stay in the browser; a refill bought with Paddle makes the profile).
Nothing else of `public`, of The Mantiqi's trigger or of the auth settings is changed, and nothing is copied from The
Mantiqi: the backfill makes only empty profiles for the accounts that exist. One thing of `public` is read: since 19
December 2026 one subscription covers both sites (decisions 2026-12-19), every subscription is written into The
Mantiqi's `public.licences`, and `nahwi.mantiqi_licences()` returns the signed-in reader's own rows of it (four
columns: `starts_at`, `ends_at`, `manage_url`, `update_url`), as a stable security-definer function with an empty
search path, for `authenticated` and `service_role` only. It is the only object in `nahwi` that names `public`.

The rights: the API roles (`anon`, `authenticated`, `service_role`) may use the schema; readers get on each table only
what the migrations grant by name (Supabase no longer grants every new table to every role, since 30 October 2026, and
the migrations never relied on it); the server's role reads and writes every table, as on `public`. Row-level
security guards every row, as on `public`.

What follows from one account for both sites: `nahwi.delete_my_account()` deletes the row in `auth.users`, so it
deletes the account on both sites with all its rows in `public` and `nahwi` (on delete cascade), and The Mantiqi's
`delete_my_account()` does the same; the delete page and the privacy page say so. The data export
(`nahwi.export_my_data()`) gives The Nahwi's rows only. Access codes, moderators and blocks are per site: make and
read them in `nahwi.` (`nahwi.create_access_code(…)`, `nahwi.access_codes`, `nahwi.moderators`).

**A new migration** for The Nahwi is written for `nahwi` (every name as `nahwi.<name>`, `search_path = ''`, safe to run
again), added to the end of `nahwi-schema.sql`, and the file is run again as above; also add it to `migrations/` in
the `public` form if it is shared with The Mantiqi. One that is The Nahwi's alone (no form in `public`) also stands by
itself in **`nahwi-migrations/`**, wrapped in its own transaction, so it can be run alone in the SQL Editor; the test
keeps its statements word for word in `nahwi-schema.sql`, and `tests/nahwi/run.sh` runs it alone, twice, on a
database where it was missing. So far: `20261219120000_mantiqi_licences.sql` (The Mantiqi's licences, read here). `apps/web/test/shared-project.test.ts` checks that every table,
function, view, policy, index and column of `migrations/` is in `nahwi-schema.sql`, and that it names nothing in
`public`.

### Testing it on a plain Postgres

`tests/nahwi/run.sh` (from anywhere; `psql`, `createdb` and `dropdb` of PostgreSQL 16 or later, with the usual
`PGHOST`, `PGPORT` and `PGUSER`) makes fresh databases with the mock and The Mantiqi's migrations in `public`, runs
`nahwi-schema.sql` twice beside them, and then:

- runs The Mantiqi's tests 10–40 three times: as they are on a database without `nahwi` (the baseline), as they are on
  a database with `nahwi` (The Mantiqi's schema behaves as before), and turned to `nahwi` (every `public.` read as
  `nahwi.`); the three outputs must be the same line for line;
- runs each file of `nahwi-migrations/` alone, twice, where its functions were dropped, and checks that it makes the
  same functions and rights as `nahwi-schema.sql`;
- runs `tests/nahwi/50-shared-project.sql`: nothing of The Mantiqi changed by either run (a fingerprint of its
  functions, tables, rights, policies, triggers and rows); the accounts made before get a profile; every function,
  column, constraint, policy, index and the view the same as in `public` once `nahwi` reads `public`, with
  `search_path = ''` and no reference to `public` (but `mantiqi_licences`, checked on its own: the reader's own rows of
  `public.licences`, newest first, four columns, read only, nothing for anon or without a reader, The Mantiqi
  unchanged); a new account made by the auth server's role gets a profile in
  both; progress, export, moderators, codes and messages kept apart; the rights of anon, a reader and the service role;
  a sign-up that goes through when The Nahwi's profile cannot be made, and the profile made by running the file again;
  deleting an account on either site deletes it on both.

Last run (19 December 2026, PostgreSQL 16.15): all as expected (10–40 the same 92, 130, 94 and 136 lines; the one
migration of `nahwi-migrations/` alone; 50: 11 checks).

## The Mantiqi's history

What follows is The Mantiqi's history, kept for the order and the checks.

`migrations/` holds the schema as SQL, in order. Applied to The Mantiqi's live project: the accounts
(`20261108000000_accounts.sql`) and the Paddle columns of the licences (`20261108120000_licences_paddle.sql`, safe to
run more than once) and the access codes (`20261115120000_access_codes.sql`, on 18 November 2026; how to make a code
is at the top of the file and in `docs/accounts-payments.md`). **Not applied yet**: the hearts
(`20261118120000_hearts.sql`, one column of `profiles`; safe to run more than once) and the questions and remarks
(`20261121120000_comments.sql`: the tables `comments` and `moderators`, the view `comments_public`; safe to run more
than once; then make yourself a moderator with the query at its top). The Mantiqi has since applied the comments and
reporting and blocking (`20261126120000_comment_reports.sql`, after the comments; safe to run more than once), on 26
November 2026. A new migration is applied the same way:

1. Supabase dashboard → the project → **SQL Editor** → New query.
2. Paste the file from `migrations/` and press **Run**.
3. Check under **Table Editor** that `profiles`, `scores`, `visited` and `licences` exist, each marked "RLS enabled".

What the schema guarantees:

- Every table has row-level security: a learner reads and writes only their own rows.
- Licences are written only by the server (the Paddle webhook, `api/paddle.js`, with the secret key); the browser can
  only read its own.
- Signing in merges the browser's scores into the account with `merge_scores` (and the steps seen with
  `merge_visited`): the highest score per lesson wins, so nothing is lost.
- Access codes are stored only as hashes and read by nobody but the owner; `redeem_code(code)` gives the signed-in
  learner a licence from a code, once per account, at most 10 tries a day; `create_access_code(…)` is for the owner
  only (SQL Editor).
- `export_my_data()` returns everything stored about the learner; `delete_my_account()` deletes the account and,
  through `on delete cascade`, every row that belongs to it.

## Testing the migrations on a plain Postgres

`tests/` checks the schema without touching the real project: `00-mock-supabase.sql` stands in for Supabase's roles,
`auth.users` and `auth.uid()`; `10-accounts.sql` makes two learners and checks that scores merge with the highest
winning (bad keys dropped, scores capped at 10), that one learner neither sees nor writes the other's rows, that a
learner cannot give themselves a licence, and that deleting an account removes its scores, licences and profile.

```sh
createdb t
psql -d t -f supabase/tests/00-mock-supabase.sql
psql -d t -f supabase/migrations/20261108000000_accounts.sql
psql -d t -f supabase/migrations/20261108120000_licences_paddle.sql
psql -d t -f supabase/tests/10-accounts.sql
```

The access codes are checked on a fresh database: the mock, the three migrations, then `tests/20-access-codes.sql`
(codes made and stored as hashes, a short code refused; a code redeemed in any case or spacing, once per account,
not when expired or used up, at most 10 tries a day; readers cannot read or make codes, anon cannot redeem; deleting
an account removes its licences and tries and keeps the code's count). Last run (15 November 2026, PostgreSQL 16):
all as expected.

The questions and remarks are checked on a fresh database: the mock, the five migrations, then
`tests/30-comments.sql` (a message waits until a moderator publishes it; a reader cannot publish their own, write as
another, read or delete another's, or moderate; a name or "without a name" is required and names are trimmed; the
public view holds no account ids and no name for a message sent without one; anon reads only the view and cannot
write; the sixth message in an hour is refused; the export holds the reader's messages; deleting an account removes
them). Last run (21 November 2026, PostgreSQL 16): all as expected.

Reporting and blocking: the mock, all migrations, then `tests/40-comment-reports.sql` (a writer cannot set reports
on their own message; anon reports a published message, the third report takes it off the page, a waiting one is
left alone, and anon still reads neither the table nor the blocks; a reader cannot block; a moderator sees the
reported ones, keeps one (reports cleared) and blocks a writer: all of that account's messages hidden, others
untouched, the account refused when it writes, still able to delete its own; unblocked, it writes again while the
old ones stay hidden; deleting the account removes the block). Last run for The Nahwi (18 December 2026, PostgreSQL
16.15): all as expected, and `30-comments.sql`, `10-accounts.sql` and `20-access-codes.sql` again on fresh databases
with every migration: all as expected.

Last run (8 November 2026, PostgreSQL 16): all checks as expected.
