# BANDIDO PostgreSQL acceptance — isolated only

This suite is for a disposable PostgreSQL 17 database created locally inside a private network namespace. It never accepts an external database URL, does not contact SMTP, and must not run against production. The two existing Supabase migrations are applied to a clean local database, followed by the actual BANDIDO production migration. The isolated runner applies the exact migration file that will be used in Supabase.

## Scenarios

1. Valid signup: normalized email, one identity, brand relationship, subscription, exact brand consent, and active production site mapping.
2. Invalid email or missing consent: no writes.
3. Injected failure at each of nine mandatory inserts: transaction rollback leaves no partial writes; RPC runs as service_role.
4. Idempotency: same request key replays without duplicate consent; changed payload is rejected; distinct explicit request creates an auditable consent event.
5. Concurrent sessions with same normalized email and request key: advisory lock serializes; exactly one logical signup is committed.
6. Lost-response retry after commit: same request key returns replay and adds no rows.
7. Withdrawal/suppression: historical replay does not re-grant; fresh request blocked by brand, site, company, and TAKATAK ecosystem suppression/withdrawal.
8. Cross-brand unverified email isolation and RLS/ACL: unverified email does not link to another brand; anon and unrelated authenticated roles cannot read or mutate; authorized brand staff are scoped.
9. Actual server handler mock regression: consent failure cannot produce success or continue to subscription writes.
10. Network isolation: local socket-only Postgres, no non-loopback interface, no IPv4/IPv6 route; no delivery service.

## Execution

~~~bash
bash tests/acceptance/sql/run-disposable.sh
~~~

Run as a non-root user inside a private network namespace, with PostgreSQL 17 binaries on PATH.

The branch-only GitHub workflow installs PostgreSQL 17 from the official PGDG repository after verifying its signing-key fingerprint, runs the static Node regression, and launches the harness in a private network namespace. It has contents: read only and no secrets, deployments, or external sends.

## Status

The actual migration file is prepared on an isolated branch and will be revalidated by the branch-only GitHub Actions workflow. The atomic RPC still needs to be integrated into the live server handler. Production DB access is currently denied, and the SEDITION Supabase project is not visible to the connected account. Production DB access is currently denied, and the SEDITION Supabase project is not visible to the connected account.

— Taktak / ChatGPT (text attribution; not a cryptographic signature)
