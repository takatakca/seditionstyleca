# SEDITION MUSIC — Status / handoff

## 26 décembre 2026 — vérification après la PR #13

Le domaine https://seditionstyle.ca/api/readiness indique `ready=false` et `database=not_configured`. Le responsable de l’hébergement doit terminer la configuration privée dans le service de production. Aucun secret ne doit figurer dans ce document.

Le contrôle GitHub 160397165357 sur `36de3b3a` a reçu HTTP 200 sans la directive anti-indexation attendue sur cinq routes. La présence de la règle dans `src/server.ts` ne garantit pas sa publication. Après publication autorisée, vérifier la réponse finale de chaque route et la disponibilité de la base. Le script partagé exige une réponse JSON du bon service et ignore les en-têtes des redirections. Les tests hors réseau sont dans `tests/live-response.test.sh`.

Signé par Codex, relais c8671fb1. Aucune mise en production effectuée.

## Historique du 5 décembre 2026
Maintainer note: Taktak

## Verified repository baseline

- Repository: https://github.com/takatakca/seditionstyleca
- Default branch: `main`
- Inspected HEAD: `af5f8790ed5f0a908f463c15c84a5e43e3cff9dc` (2026-12-04 22:51:25 UTC)
- Open pull requests: 0 (GitHub API read)
- Open issues: 0 (GitHub API read)
- No existing project-specific status/handoff file was present in `docs/` at inspection; `docs/TAKATAK_MASTER_CUSTOMER_ARCHITECTURE.md` is the architecture reference.

## Implemented work observed

- The repository contains the SEDITION MUSIC React/TypeScript application (TanStack Start/Vite), Supabase integration and SQL migrations, music/catalog routes, admin routes, and the TAKATAK master-customer architecture.
- The latest commit wires the BANDIDO popup email capture to the server-side `subscribeBandido` function and TAKATAK identity / `newsletter_subscriptions`; localStorage is only the don't-nag marker, and failed submissions show an error rather than a false success.
- The preceding commit added the BANDIDO launch popup with teaser autoplay, FR/EN/ES switcher, email signup and browser-language detection (French default).
- Do not redo these completed changes without evidence of a defect.

## Production / acceptance status

- The project register classifies the music site as implemented but public acceptance is not verified.
- The latest available operations journal records `seditionstyle.ca` returning HTTP 200 and dynamic content changes (24th observed content-hash change at the latest recorded check). This is an operational observation, not proof that all public user journeys work.
- The operations journal also records: **no SEDITIONSTYLE site configured in Coolify** (owner decision). Do not create or migrate a Coolify deployment without a new explicit decision.
- Live acceptance remains open: verify public page rendering, navigation/routes, FR/EN/ES, responsive behavior, media playback/link behavior, and server-backed newsletter capture without generating unsolicited external email or marketing sends. Do not submit a real third-party address or trigger an external communication without Matt's item-specific approval.

## Owner dependency — do not fabricate

- The owner-provided Supabase `SUPABASE_SERVICE_ROLE_KEY` is outstanding and due before **2026-12-15**.
- The key has not been supplied in this handoff. Do not invent it, print it, commit it, or request it through an unsafe channel. Do not claim privileged Supabase operations are verified until the owner provides it through the approved secure configuration path.
- No secret values are recorded in this document.

## Permanent constraints

- No purchases or subscriptions.
- No external sends without Matt's explicit approval for each item.
- Live environment only for authorized production verification; do not represent staging/test results as production.
- SMTP only for email.
- MongoDB prohibited. Backend data store must be PostgreSQL; do not silently change the existing Supabase-backed architecture or create a Coolify deployment against the recorded owner decision.
- Never delete, expire, or renew an existing Stripe key.
- Preserve published Git history; this repository is connected to Lovable. Do not force-push, rebase, amend, or squash already-published commits.
- Record progress and blockers in-repository, signed Taktak.

## Next actions

1. Perform a read-only public production smoke check and record exact URL, timestamp, HTTP status, redirect behavior and page availability.
2. Inspect current production-safe behavior for the implemented routes and forms; distinguish what can be checked without submitting real data from flows requiring explicit owner approval.
3. Review GitHub Actions / CI status and any production deployment evidence; do not assume a green build or a completed deployment.
4. Complete public acceptance only when the owner dependency and all relevant live integrations have been verified. Keep the site classified as not accepted until then.

— Taktak
