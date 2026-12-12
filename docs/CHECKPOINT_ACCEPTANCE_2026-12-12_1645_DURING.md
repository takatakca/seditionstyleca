# SEDITION MUSIC — signed DURING checkpoint — 2026-12-12 16:45 EST

Operator: Taktak. RESET FORBIDDEN. No email, purchase, external send, production mutation, deployment, DNS change, or sign-in. inntime.ca and Délices d'Aden untouched.

## Isolated candidate
- New branch created from exact main SHA 5842b679dbecb2149f37732788ba4cb26a82dbd2: taktak/2026-12-12-mainline-acceptance.
- Current code/test/workflow head at test launch: a238791787fea78ec5cefbefa833f2da62ed9c8c.
- Branch-only change set: safe BANDIDO localStorage marker (no email address stored), disable the homepage's misleading local-only newsletter confirmation, copy static and mocked-handler regression tests, create offline PostgreSQL atomic candidate SQL, extend sequential tests for rollback, idempotency, brand/site/company/ecosystem withdrawals, cross-brand unverified email isolation and RLS, add concurrent/replay shell harness and socket-only disposable runner, add a branch-specific PG17 GitHub Actions workflow.
- Main's typed Supabase identity service and newer privacy/readiness routes were preserved; no changes to identity.server.ts, existing migrations, client/server secret configuration, or deployment workflows.
- Candidate SQL fixes active production-site fallback, fails closed if no active production site mapping, explicitly grants public schema usage to service_role, casts UUID lock-key components explicitly, and checks brand/company/ecosystem consent withdrawals plus platform/company/brand/site suppressions.
- Test SQL failure injection now runs the atomic RPC as service_role and verifies rollback at each of nine write points.

## CI in progress
- GitHub Actions run 49030888130: BANDIDO PostgreSQL 17 acceptance, event push, commit a238791787fea78ec5cefbefa833f2da62ed9c8c, currently in_progress at checkpoint time.
- Workflow has contents: read only, no secrets, no deploy, no external delivery; installs PostgreSQL 17 from official PGDG after checking the published signing-key fingerprint; static Node test plus isolated private-network namespace, socket-only disposable PostgreSQL.
- Do not claim PG17 tests PASS until the run and job logs are terminal and all scenarios are confirmed.

## Remaining
1. Inspect run 49030888130 logs and fix only on this branch; rerun until exact-SHA PASS or a hard runner limitation.
2. Review candidate SQL and static test diffs; then integrate a typed idempotency RPC into server handler and a migration only after local PostgreSQL suite passes.
3. Open a PR and run the existing main CI (lint/build). Do not merge until all required checks are green; production smoke on main is expected to remain blocked until the missing secret is configured.
4. Matt must enter SUPABASE_SERVICE_ROLE_KEY in the correct real hosting secret manager. Do not retrieve, fabricate, expose, or set the value. Supabase project onwiuquzpagkdlaytaht returns permission denied and no SEDITION Supabase project is visible in the connected inventory.
5. Lovable project id from README is not visible in connected workspaces; no Coolify or DNS connector/browser context available. Do not invent deployment path or migrate.
6. Loi 25 review and release/consent approval remain named holds; no BANDIDO real email.
7. Verify current deployed SHA, readiness 200/database ok, public FR/EN/ES journeys, mobile, and actual production behavior after owner secret/config access and deploy become possible.

Signed: Taktak / ChatGPT — text checkpoint, not a cryptographic signature.
