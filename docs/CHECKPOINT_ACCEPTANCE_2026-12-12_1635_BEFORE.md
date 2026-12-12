# SEDITION MUSIC — signed BEFORE checkpoint — 2026-12-12 16:35 EST

Operator: Taktak. Chat-only execution. RESET FORBIDDEN. No email, no purchase, no external send, no account/email changes. Do not touch inntime.ca or Délices d'Aden.

## Authoritative starting state
- GitHub main at start: 5842b679dbecb2149f37732788ba4cb26a82dbd2.
- Prior acceptance branch: 017cbc581436d135f6072021af6f14e3bc2e392f (it contains the prior 14:31 checkpoint commit); do not merge the divergent branch wholesale.
- Main CI run 49014345074: SUCCESS (locked install, lint, build).
- Live read-only smoke run 49014345078: FAILURE. Public routes /, /music, /tour, /privacy, /contact returned 200; /api/readiness returned 503, ready=false, database=not_configured, missing SUPABASE_SERVICE_ROLE_KEY.
- Fresh public read-only fetch at 16:35 EST: homepage, /privacy and /contact render; /api/readiness 503. No forms submitted.
- Privacy page says retention durations and rights-request server mechanism are not yet certified; named responsible person Pierre Lévesque. Contact page text says server-side processing; no external email sent.
- Repository supabase/config.toml names project ref onwiuquzpagkdlaytaht. Supabase get_project on that ref returns permission denied; list_projects contains no SEDITION project. Do not apply migrations or create a replacement database.
- README names Lovable project 32647ea9-0fb5-431a-b466-48f0790cf3ea, but it is not visible in any accessible Lovable workspace; get_project failed. Browser connector requires originating browser context. No Coolify or Cloudflare DNS tool is available; plugin search found no Coolify or Cloudflare DNS app. Prior Drive handoff says no Coolify site configured; do not migrate.
- Main has no active PR for this work. The old acceptance branch diverged (29 ahead / 18 behind at 14:31, now with one additional note commit); no wholesale merge.

## Code audit findings
- Existing BANDIDO handler performs identity, relationship, consent, subscription, activity and touchpoint writes as separate service-role calls; partial writes are possible if a later step fails.
- It has no explicit request-id idempotency key; retries can create duplicate consent/activity records.
- Identity resolution can attach an unverified email to a globally found contact point; conservative brand-scoped resolution is preferable.
- Existing main homepage newsletter is a local-only fake confirmation; old acceptance branch safely replaces it with a no-collection unavailable notice and stores only a constant signup marker rather than the email in localStorage.
- Old branch weakens identity.server.ts to SupabaseClient<any>; DO NOT copy that file. Preserve main's SupabaseClient<Database> typing.
- Existing offline SQL candidate and tests need fresh PostgreSQL 17 execution; no DB production changes yet.

## This tranche
- Create this isolated branch from current main: taktak/2026-12-12-mainline-acceptance.
- Transplant only the two safe UI privacy fixes and the existing test harness, preserving main's identity typing and newer pages.
- Add a PR-only, contents-read, no-secret/no-deploy PostgreSQL 17 acceptance workflow using a disposable local DB and network namespace; run the 10 SQL scenarios and Node regressions.
- Review/fix candidate SQL before converting it into a migration or integrating RPC handler.
- Record DURING and AFTER checkpoints in GitHub and Drive.

## Holds / safety
- SUPABASE_SERVICE_ROLE_KEY value must be entered by Matt in the real hosting secret manager; never retrieve, print, fabricate, or set it here.
- Supabase project access, production database, Lovable project, Coolify and DNS access are currently unavailable through connected tools. Do not guess project/host, do not create replacement infrastructure.
- Loi 25 review and release/consent authorization remain named holds. No BANDIDO test sends real email.
- No production migration, data write, DNS edit, merge or deployment until exact project and access are verified and all CI/acceptance gates pass.

Signed: Taktak / ChatGPT — text checkpoint, not a cryptographic signature.
