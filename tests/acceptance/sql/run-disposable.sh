#!/usr/bin/env bash
# Local-only PostgreSQL runner. Never accepts an external database URL.
set -euo pipefail
cd "$(dirname "$0")/../../.."
for cmd in initdb pg_ctl psql createdb unshare node timeout; do
  command -v "$cmd" >/dev/null || { echo "BLOCKED: missing $cmd" >&2; exit 77; }
done
[[ "$(id -u)" != 0 ]] || { echo "Run as non-root" >&2; exit 77; }
# Refuse to execute without a private network namespace. No host networking.
if [[ "$(readlink /proc/self/ns/net)" != "${BANDIDO_PRIVATE_NET:-}" ]]; then
  export BANDIDO_PARENT_NET="$(readlink /proc/self/ns/net)"
  exec unshare --user --map-current-user --net bash -c 'export BANDIDO_PRIVATE_NET="$(readlink /proc/self/ns/net)"; exec bash "$@"' _ "$0" "$@"
fi
[[ -n "${BANDIDO_PARENT_NET:-}" && "$BANDIDO_PRIVATE_NET" != "$BANDIDO_PARENT_NET" ]]
# Fail closed if the namespace has a non-loopback interface or a route.
# /sys may still reflect the parent's mount namespace. /proc/net is per-network namespace.
[[ "$(awk -F: 'NR>2 {gsub(/[[:space:]]/,"",$1); print $1}' /proc/net/dev)" == lo ]]
[[ "$(awk 'NR>1 {n++} END {print n+0}' /proc/net/route)" == 0 ]]
[[ "$(awk '$NF != "lo" {n++} END {print n+0}' /proc/net/ipv6_route)" == 0 ]]
root="$(mktemp -d)"
trap 'pg_ctl -D "$root/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf -- "$root"' EXIT
mkdir "$root/socket"
unset PGHOST PGHOSTADDR PGPORT PGDATABASE PGUSER PGSERVICE PGSERVICEFILE PGPASSWORD PGOPTIONS
initdb -D "$root/data" --auth=trust --no-locale >/dev/null
pg_ctl -D "$root/data" -l "$root/server.log" -o "-c listen_addresses='' -k $root/socket -p 55439" start >/dev/null
export PGHOST="$root/socket" PGPORT=55439 PGDATABASE=bandido_test BANDIDO_TEST_ROOT="$root"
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
psql -X -v ON_ERROR_STOP=1 -f supabase/migrations/20261212221000_bandido_atomic_signup.sql
psql -X -v ON_ERROR_STOP=1 -f tests/acceptance/sql/bandido_sequential.test.sql
bash tests/acceptance/sql/bandido_concurrent.test.sh
node --test tests/acceptance/bandido-handler.test.mjs
# No external delivery infrastructure is started; verify no TCP database listener.
[[ "$(psql -X -At -v ON_ERROR_STOP=1 -c 'show listen_addresses')" == "" ]]
# /sys may still reflect the parent's mount namespace. /proc/net is per-network namespace.
[[ "$(awk -F: 'NR>2 {gsub(/[[:space:]]/,"",$1); print $1}' /proc/net/dev)" == lo ]]
[[ "$(awk 'NR>1 {n++} END {print n+0}' /proc/net/route)" == 0 ]]
[[ "$(awk '$NF != "lo" {n++} END {print n+0}' /proc/net/ipv6_route)" == 0 ]]
echo 'PASS scenario 10: network namespace isolated; socket-only database; mock handler'
echo 'Disposable harness complete; production certification not implied.'
