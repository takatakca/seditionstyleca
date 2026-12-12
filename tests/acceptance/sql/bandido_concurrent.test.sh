#!/usr/bin/env bash
# Scenarios 5 and 6; invoked only by disposable runner after sequential rollback.
set -euo pipefail
[[ -n "$BANDIDO_TEST_ROOT" && "$PGHOST" == "$BANDIDO_TEST_ROOT/socket" && "$PGDATABASE" == bandido_test && -S "$PGHOST/.s.PGSQL.$PGPORT" ]]
q() { psql -X -v ON_ERROR_STOP=1 -At "$@"; }
[[ "$(q -c 'show listen_addresses')" == "" ]]
[[ "$(q -c 'select count(*) from public.master_people')" == 0 ]]
[[ "$(q -c 'select count(*) from public.bandido_signup_requests')" == 0 ]]
export BANDIDO_TEST_ROOT
ready="$BANDIDO_TEST_ROOT/ready"; release="$BANDIDO_TEST_ROOT/release"
a=; b=
cleanup() {
  touch "$release"
  [[ -z "$a" ]] || { kill "$a" 2>/dev/null || true; wait "$a" 2>/dev/null || true; }
  [[ -z "$b" ]] || { kill "$b" 2>/dev/null || true; wait "$b" 2>/dev/null || true; }
}
trap cleanup EXIT
PGAPPNAME=bandido_fixture_a q >"$BANDIDO_TEST_ROOT/a.log" 2>&1 <<'SQL' &
BEGIN;
SET LOCAL ROLE service_role;
SET LOCAL statement_timeout='30s';
SELECT public.bandido_signup_atomic('50000000-0000-4000-8000-000000000005',' Race@invalid.test ','fr',true);
\! touch "$BANDIDO_TEST_ROOT/ready"
\! timeout 20 bash -c 'until test -f "$BANDIDO_TEST_ROOT/release"; do sleep .1; done'
COMMIT;
SQL
a=$!
for ((i=0;i<100;i++)); do [[ -f "$ready" ]] && break; kill -0 "$a"; sleep .1; done
[[ -f "$ready" ]]
PGAPPNAME=bandido_fixture_b q >"$BANDIDO_TEST_ROOT/b.log" 2>&1 <<'SQL' &
BEGIN;
SET LOCAL ROLE service_role;
SET LOCAL statement_timeout='30s';
SELECT public.bandido_signup_atomic('50000000-0000-4000-8000-000000000005','race@invalid.test','fr',true);
COMMIT;
SQL
b=$!
blocked=0
for ((i=0;i<100;i++)); do
  if [[ "$(q -c "select count(*) from pg_stat_activity where application_name='bandido_fixture_b' and wait_event_type='Lock' and wait_event='advisory'")" == 1 ]]; then blocked=1; break; fi
  kill -0 "$b"; sleep .1
done
[[ "$blocked" == 1 ]]
touch "$release"
wait "$a"; a=
wait "$b"; b=
grep -Eq '"replayed": false' "$BANDIDO_TEST_ROOT/a.log"
grep -Eq '"replayed": true' "$BANDIDO_TEST_ROOT/b.log"
snapshot() {
  q -c "select (select count(*) from public.master_people), (select count(*) from public.person_contact_points), (select count(*) from public.customer_brand_relationships), (select count(*) from public.brand_customer_profiles), (select count(*) from public.newsletter_subscriptions), (select count(*) from public.consent_records), (select count(*) from public.customer_activity_events), (select count(*) from public.marketing_touchpoints), (select count(*) from public.bandido_signup_requests)"
}
[[ "$(snapshot)" == '1|1|1|1|1|1|1|1|1' ]]
[[ "$(q -c "select count(*) from public.newsletter_subscriptions n join public.person_contact_points p on p.master_person_id=n.master_person_id and p.value_normalized=n.email_normalized join public.customer_brand_relationships r on r.master_person_id=n.master_person_id and r.brand_id=n.brand_id where n.email_normalized='race@invalid.test'")" == 1 ]]
echo 'PASS scenario 5: concurrent sessions observed waiting on advisory lock'
# Discard successful response only after psql confirms commit; independent retry.
q >/dev/null <<'SQL'
BEGIN;
SET LOCAL ROLE service_role;
SELECT public.bandido_signup_atomic('60000000-0000-4000-8000-000000000006','lost@invalid.test','en',true);
COMMIT;
SQL
before="$(snapshot)"
[[ "$before" == '2|2|2|2|2|2|2|2|2' ]]
replay="$(q -c "SET ROLE service_role; SELECT public.bandido_signup_atomic('60000000-0000-4000-8000-000000000006','lost@invalid.test','en',true);" )"
grep -Eq '"replayed": true' <<< "$replay"
[[ "$(snapshot)" == "$before" ]]
echo 'PASS scenario 6: committed response discarded and replay has no additional rows'
