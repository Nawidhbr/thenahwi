#!/usr/bin/env bash
# Checks supabase/nahwi-schema.sql (The Nahwi in The Mantiqi's Supabase project, decisions 2026-12-18) on a plain
# PostgreSQL, without touching the real project. For each of The Mantiqi's tests 10–40 (supabase/tests/):
#   1. the test as it is, on public, in a database with only the mock and the migrations: the baseline;
#   2. the test as it is, on public, in a database that also has nahwi (nahwi-schema.sql run twice): The Mantiqi's
#      schema behaves as before;
#   3. the test turned to nahwi (every "public." becomes "nahwi."), in that same kind of database: The Nahwi's schema
#      behaves exactly as The Mantiqi's.
# The three outputs must be the same, line for line. Then 50-shared-project.sql checks the two schemas side by side
# (backfill, both triggers, data kept apart, grants, deleting an account, running the file again, nothing of public
# changed).
#
# Run from the repository root or anywhere: supabase/tests/nahwi/run.sh
# Needs psql, createdb and dropdb (PostgreSQL 16 or later) and a role that may create databases and roles; the usual
# PGHOST, PGPORT and PGUSER say where. Every database it makes is called nahwi_check_* and is dropped again.
set -euo pipefail
cd "$(dirname "$0")/../../.."

PSQL=(psql -X -q --no-psqlrc)
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
fail=0

# A new database with the mock and The Mantiqi's migrations in public. The mock's roles belong to the whole server, so
# from the second database on its "create role" lines fail (the roles are there): the mock runs on past them.
fresh() {
  dropdb --if-exists "$1" >/dev/null 2>&1
  createdb "$1"
  "${PSQL[@]}" -d "$1" -f supabase/tests/00-mock-supabase.sql >/dev/null 2>&1
  for m in supabase/migrations/*.sql; do
    "${PSQL[@]}" -v ON_ERROR_STOP=1 -d "$1" -f "$m" >/dev/null 2>"$out/err" || { echo "FAIL: $m on $1"; cat "$out/err"; exit 1; }
  done
}
with_nahwi() { # nahwi-schema.sql, twice: the second run must go through as well
  for _ in 1 2; do
    "${PSQL[@]}" -v ON_ERROR_STOP=1 -d "$1" -f supabase/nahwi-schema.sql >/dev/null 2>"$out/err" || { echo "FAIL: nahwi-schema.sql on $1"; cat "$out/err"; exit 1; }
  done
}
# The test's output without psql's file name and line number (psql:<file>:<line>: NOTICE: …), which differ by file.
run() { "${PSQL[@]}" -d "$1" -f "$2" 2>&1 | sed -E 's/^psql:[^:]*:[0-9]+: //'; }

for t in 10-accounts 20-access-codes 30-comments 40-comment-reports; do
  db=nahwi_check_${t%%-*}
  fresh "$db"; run "$db" "supabase/tests/$t.sql" > "$out/$t.public-alone"
  fresh "$db"; with_nahwi "$db"; run "$db" "supabase/tests/$t.sql" > "$out/$t.public-shared"
  sed 's/\bpublic\./nahwi./g' "supabase/tests/$t.sql" > "$out/$t.nahwi.sql"
  fresh "$db"; with_nahwi "$db"; run "$db" "$out/$t.nahwi.sql" > "$out/$t.nahwi-shared"
  dropdb --if-exists "$db"
  if grep -q "SHOULD NOT HAPPEN\|ERROR" "$out/$t.public-alone"; then
    echo "FAIL $t: the baseline itself fails"; cat "$out/$t.public-alone"; fail=1
  elif ! diff -u "$out/$t.public-alone" "$out/$t.public-shared"; then
    echo "FAIL $t: The Mantiqi's schema behaves differently beside nahwi"; fail=1
  elif ! diff -u "$out/$t.public-alone" "$out/$t.nahwi-shared"; then
    echo "FAIL $t: nahwi behaves differently from public"; fail=1
  else
    echo "ok   $t: the same $(wc -l < "$out/$t.public-alone") lines on public alone, on public beside nahwi, and on nahwi"
  fi
done

# The Nahwi's own migrations (supabase/nahwi-migrations/, also in nahwi-schema.sql): on a database where the schema
# file ran before they were added to it (their functions dropped again), each runs alone, twice, and makes exactly the
# functions and rights the schema file makes.
db=nahwi_check_own
fresh "$db"; with_nahwi "$db"
defs() { "${PSQL[@]}" -At -d "$1" -c "select md5(string_agg(p.oid::regprocedure::text || pg_get_functiondef(p.oid) || coalesce(p.proacl::text, ''), E'\n' order by p.oid::regprocedure::text)) from pg_proc p where p.pronamespace = 'nahwi'::regnamespace"; }
before=$(defs "$db")
"${PSQL[@]}" -v ON_ERROR_STOP=1 -d "$db" -c "drop function nahwi.mantiqi_licences()" >/dev/null
for m in supabase/nahwi-migrations/*.sql; do
  for _ in 1 2; do
    "${PSQL[@]}" -v ON_ERROR_STOP=1 -d "$db" -f "$m" >/dev/null 2>"$out/err" || { echo "FAIL: $m on $db"; cat "$out/err"; fail=1; }
  done
done
if [ "$(defs "$db")" = "$before" ]; then
  echo "ok   nahwi-migrations: $(ls supabase/nahwi-migrations/*.sql | wc -l) run alone twice, the same functions and rights as from nahwi-schema.sql"
else
  echo "FAIL nahwi-migrations: they make other functions or rights than nahwi-schema.sql"; fail=1
fi
dropdb --if-exists "$db"

db=nahwi_check_shared
fresh "$db"
if "${PSQL[@]}" -v ON_ERROR_STOP=1 -d "$db" -f supabase/tests/nahwi/50-shared-project.sql > "$out/50" 2>&1; then
  grep '^ok' "$out/50" | sed 's/^/     /'
  echo "ok   50-shared-project: $(grep -c '^ok' "$out/50") checks"
else
  echo "FAIL 50-shared-project:"; tail -20 "$out/50"; fail=1
fi
dropdb --if-exists "$db"

exit $fail
