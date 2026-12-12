#!/usr/bin/env bash
# Local-only PostgreSQL runner. Never accepts an external database URL.
set -euo pipefail
cd "$(dirname "$0")/../../.."
for cmd in initdb pg_ctl psql createdb; do
  command -v "$cmd" >/dev/null || { echo "BLOCKED: missing $cmd" >&2; exit 77; }
done
[[ "$(id -u)" != 0 ]] || { echo "Run as non-root" >&2; exit 77; }
root="$(mktemp -d)"
trap 'pg_ctl -D "$root/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf -- "$root"' EXIT
mkdir "$root/socket"
unset PGHOST PGHOSTADDR PGPORT PGDATABASE PGUSER PGSERVICE PGSERVICEFILE PGPASSWORD PGOPTIONS
initdb -D "$root/data" --auth=trust --no-locale >/dev/null
pg_ctl -D "$root/data" -l "$root/server.log" -o "-c listen_addresses='' -k $root/socket -p 55439" start >/dev/null
export PGHOST="$root/socket" PGPORT=55439 PGDATABASE=bandido_test
createdb "$PGDATABASE"
psql -X -v ON_ERROR_STOP=1 <<'SQL'
CREATE ROLE anon NOLOGIN;
CREATE ROLE authenticated NOLOGIN;
CREATE ROLE service_role NOLOGIN BYPASSRLS;
CREATE SCHEMA auth;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
GRANT USAGE ON SCHEMA auth TO anon, authenticated, service_role;
SQL
psql -X -v ON_ERROR_STOP=1 -f supabase/migrations/20260811055552_0cd2c923-d31b-4930-b4d4-0c25c0f96de7.sql
psql -X -v ON_ERROR_STOP=1 -f supabase/migrations/20260811055726_43f93a9d-d231-4e8a-af81-4052a8b4a486.sql
psql -X -v ON_ERROR_STOP=1 -f tests/acceptance/sql/bandido_atomic_candidate.sql
psql -X -v ON_ERROR_STOP=1 -f tests/acceptance/sql/bandido_sequential.test.sql
echo 'Only sequential subset executed; full acceptance not implied.'
