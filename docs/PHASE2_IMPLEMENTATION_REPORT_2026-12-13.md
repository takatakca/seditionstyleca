# SEDITION — Phase 2 implementation report
Date: 2026-12-13 (America/Toronto)
Scope: SEDITION MUSIC / BANDIDO only
Production authority: https://seditionstyle.ca
Implementation repository: https://github.com/takatakca/seditionstyleca
Status: NO-GO for production readiness; safe implementation work and evidence review only.

## 0. Execution boundaries
- No email, purchases, external sends, payment transactions, production writes, migrations, secret reads, secret edits, DNS changes, deployments, merges, or Lovable project changes were performed.
- No contents of the tracked root .env file were fetched or displayed. Its presence is recorded as a security finding only.
- No Supabase secret value was requested, accessed, copied, or exposed.
- No Coolify migration or replacement deployment was attempted.
- GitHub progress notes are on an isolated branch, not main. A Drive report was created. Neither is a production change.

## 1. Authoritative target reconciliation
The current product is SEDITION MUSIC / BANDIDO at seditionstyle.ca. The controlling Drive checkpoint explicitly states: “production SEDITION MUSIC/BANDIDO is takatakca/seditionstyleca + Lovable/Supabase deployment at seditionstyle.ca.” It further says: “Private takatakca/SEDITION is a parallel support foundation; do not route it to or replace the live domain.”
The public repository takatakca/seditionstyleca was independently retrieved. Its default branch is main; the repository is public; the connected GitHub integration reports admin/maintain/push permissions. Main at verification: 5842b679dbecb2149f37732788ba4cb26a82dbd2.
The separate takatakca/SEDITION README describes a private support foundation, Node 22/Coolify/PostgreSQL target and explicitly says not to reroute or overwrite seditionstyle.ca. Do not confuse the two repos. Do not modify seditionstyleca's Lovable-connected history with force pushes/rebases; AGENTS.md says pushes to the connected branch sync to Lovable and history rewrites may lose project history.

## 2. Fresh GitHub verification
### Repository and branch state
- Repository: https://github.com/takatakca/seditionstyleca
- Main: 5842b679dbecb2149f37732788ba4cb26a82dbd2.
- Open PR #2: “BANDIDO: validate acceptance on current main”; OPEN, DRAFT, mergeable=true, merged=false; base 5842b679; head b8f0b811aa4b990f3d4387c282f7857f3050ceb5; 15 changed files; no submitted reviews recorded in the checkpoint.
  Link: https://github.com/takatakca/seditionstyleca/pull/2
- Open PR #3: “Fail closed for donations and member registration until backends are verified”; OPEN, DRAFT, mergeable=true, merged=false; base 5842b679; head 0bad6fc8487078c2a34ca401ac9c27fd94db1d8f; 2 changed files (donation and crew/membership UI).
  Link: https://github.com/takatakca/seditionstyleca/pull/3
- PR #3 exact-head workflow run 49196345111 is reported SUCCESS for dependency install, functional lint and production build. This is branch CI, not production proof.
- Candidate BANDIDO exact-head acceptance: run 49029875180 (push acceptance) SUCCESS; run 49029878960 (PR acceptance) SUCCESS; run 49029878948 (PR CI/build/functional lint) SUCCESS. The checkpoint reports PostgreSQL disposable harness 10/10, Node tests 11/11, functional lint and build PASS. No hosted production RPC proof is established.
- Another offline candidate branch taktak/2026-12-12-mainline-acceptance has latest branch SHA 36a74678a0e2cc506fe20a5e39978cada200f4af; a PostgreSQL 17 acceptance run 49031405299 on commit a249cbea8b4b994cbd8db31b6bd8e96a4fe46fe0 is SUCCESS. Treat as offline candidate validation, not production readiness.
- Main CI run 49014345074 is SUCCESS (locked install, lint/build workflow).
- Main LIVE smoke run 49014345078, job 150811362920, is FAILURE. Its terminal evidence recorded /, /music, /tour, /privacy and /contact as HTTP 200, and /api/readiness as HTTP 503.

### Current implementation files inspected
1. src/routes/api.readiness.ts: readiness checks process env names SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY; if either absent it returns 503 with ready:false, database:not_configured and missing variable names only. If configured, it dynamically imports the server-only admin client, performs a read-only query against brands where slug is sedition-music, and returns 200 only when a row is found and no error occurs. It returns 503 for unavailable DB or missing brand.
2. src/integrations/supabase/client.server.ts: server admin client reads SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY from process.env; uses service-role key only server-side; disables session persistence/refresh. It explicitly warns that this key bypasses RLS and must never be exposed to client code.
3. src/integrations/supabase/client.ts: browser client uses VITE_SUPABASE_URL or SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY or SUPABASE_PUBLISHABLE_KEY. These are public/publishable variables, not the service role.
4. .github/workflows/live-readonly.yml: probes required public routes, verifies current contact copy, then retries readiness up to 20 times and requires HTTP 200 plus ready=true and database=ok. This is an appropriate fail-closed production acceptance gate.
5. .github/workflows/ci.yml: removes .env before install/build; runs Bun 1.3.1, frozen install, ESLint and build.
6. .gitignore: contains .env, .env.*, and allows .env.example. However the Git tree for main still contains root .env as a tracked blob (size 361 bytes, SHA 0122ce75ae8af71f0479979e5c5799974ae4e5a0). The file contents were deliberately not retrieved. Because the repository is public, this is a P0 security review item. Ignore rules do not untrack an already tracked file and do not erase historical blobs.
7. AGENTS.md: Lovable-connected repository; warns against force push/rebase/amend/squash of pushed history and says commits pushed to connected branch sync back to Lovable.
8. supabase/config.toml: project_id is onwiuquzpagkdlaytaht. Historical operator checkpoint says Supabase get_project for this ref returned permission denied and the accessible project list did not contain a SEDITION project. Do not assume this is the production target or attempt migrations without owner confirmation.
9. package.json: React/TypeScript/TanStack Start/Vite and Supabase JS client; scripts include build, lint and preview. No production test should assume a separate Coolify Node runtime for the authoritative public app.
10. Root tree: includes .env, .github/workflows/ci.yml, .github/workflows/live-readonly.yml, README, src, supabase, and package/lock configuration.

## 3. Ten-plus distinct Drive evidence records inspected
These are distinct SEDITION records, not duplicated excerpts. The quotations below are intentionally short and exact.

1. [SEDITION-2026-12-13-FINALIZATION-COMPETITOR-CHECKPOINT](https://docs.google.com/document/d/1NIEjoLpRG1ml4NAEgkBKod301PMnqeLLTv29XErbEFc/edit) — “production SEDITION MUSIC/BANDIDO is takatakca/seditionstyleca + Lovable/Supabase deployment at seditionstyle.ca.” Also records PR #2 OPEN/DRAFT and three candidate checks successful.
2. [SEDITION-2026-12-13-1155-READINESS-CI-CHECKPOINT](https://docs.google.com/document/d/19kfwqSmBHGAE1nFEonDyMXnh4zFtewzoHLQa3N8trfY/edit) — “/api/readiness -> target_http_error, HTTP 503.” It also cautions that current response body was not exposed.
3. [SEDITION — notes de suivi 2026-12-13](https://docs.google.com/document/d/1XrWWxt8ZxTbmhWCjs_fxvzOsY1OGNxyQFXAlZOQGwEI/edit) — “takatakca/seditionstyleca (SEDITION MUSIC) : tête 5842b679”. It records the historical 503 behavior and the earlier write permission refusal for a note branch.
4. [SEDITION-2026-12-13-1003-READINESS-DB-BLOCKER](https://docs.google.com/document/d/1Eqnt9QXAh_bD1QltFl67W0Vqeq55RRB506CkNMGI/edit) — search-result excerpt: “Fresh GitHub verification: main = 5842b679...” and “/api/readiness returned target origin HTTP 503.” A direct fetch of this file ID later returned 404, so its evidence is limited to the search result and is not treated as freshly fetched full content.
5. [SEDITION-2026-12-13-1738-READINESS-DB-HOLD](https://docs.google.com/document/d/1yVspdaWo7W3_tEofIxjf_FN3CU4WFwlT4xTbi-5Z354/edit) — “Public fetch with ttl=0 returned target_http_error, HTTP 503”. It states the current body was unavailable and the Supabase permission check was refused.
6. [SEDITION-2026-12-13-0215-LIVE-503](https://docs.google.com/document/d/1iX9Mf4O32mdX9CJG60ivrjzFYvUV2uYFHiwKlknYIS8/edit) — “returned a target origin HTTP error with status 503 (fresh response).” It explicitly separates current 503 status from the historical body.
7. [SEDITION-2026-12-12-2100-LIVE-BLOCKER](https://docs.google.com/document/d/1c6-zMfzMi0K4PAmBuBgN2Fu_jEqe1Nij_AyOq6ex-rQ/edit) — “/api/readiness HTTP 503” and the exact historical body was ready:false, database:not_configured, missing SUPABASE_SERVICE_ROLE_KEY. This is terminal run evidence, not a newly sampled Dec 13 body.
8. [SEDITION-2026-12-12-2215-SUPERVISOR-NO-CHANGE](https://docs.google.com/document/d/1tH1zqXwW5pzwYTVlOMXQVBqqkcWcaJE1SrStph2YIFI/edit) — “A fresh direct HTTP result ... could not be obtained.” It warns not to claim a new 503 observation at that checkpoint time.
9. [SEDITION-2026-12-13-0315-READINESS-503](https://docs.google.com/document/d/1dJJrCySXyqluCkk3s4S5HwzWl31LYVr0RbAONxrBTGw/edit) — “returned target origin HTTP error status 503 (fresh response).” It notes page content retrieval but no page HTTP codes.
10. [SEDITION — checkpoint 2026-12-12 16h45 EST — DURING](https://docs.google.com/document/d/1rhhUnGNtFrcOxQNMafrsa-CP_AntvtF38RGcXn6Jdyw/edit) — “New branch created from exact main SHA ... taktak/2026-12-12-mainline-acceptance.” It describes offline SQL and regression test additions.
11. [SEDITION — checkpoint 2026-12-12 16h35 EST — BEFORE](https://docs.google.com/document/d/1fOOovloCvul7jC45ac0CPOWnEavvgCHbg648uiSQqKY/edit) — “Supabase get_project on that ref returns permission denied” and notes no Coolify or Cloudflare DNS tooling.
12. [SEDITION-2026-12-12-2305-READINESS-UNVERIFIED](https://docs.google.com/document/d/1n6vPaL0Alz0GUu2UjgthmHJmSovObcY03VwQhynv0Ec/edit) — “curl error (6), ‘Could not resolve host: seditionstyle.ca’.” This documents a failed attempt to get a fresh HTTP status at that earlier time; it is not proof of current DNS failure.

## 4. Verified complete vs not complete
### Verified complete (bounded claims)
- Correct production repository and domain have been reconciled against current GitHub and Drive evidence.
- Public content route success is recorded in the terminal live smoke for /, /music, /tour, /privacy, /contact.
- Main CI passed at main SHA 5842b679.
- Candidate BANDIDO checks passed in disposable PostgreSQL / Node test harnesses; no production RPC claim is made.
- PR #3 fail-closed UI changes have green CI and are still draft/unmerged.
- Readiness endpoint is implemented as fail-closed and returns 503 when required server env is missing; the historical terminal response confirms that condition.
- No secret values were retrieved, no payment or email was sent, and no production write was made during this task.
- Progress branch and Drive report are created separately from production main.

### Not complete / not certified
- Production database configuration and connectivity; /api/readiness is NO-GO.
- Correct owner-confirmed Supabase project and access rights.
- Tracked .env exposure review and any required credential revocation/rotation/history cleanup.
- Hosted BANDIDO RPC integration and live consent/unsubscribe behavior.
- PR #2 and PR #3 owner review, merge and post-merge verification.
- Complete legal/privacy compliance (retention schedule, rights-request operational mechanism, approved responsible-party details and validated consent language).
- Real authentication, membership entitlement, donation/payment processing, ticketing and commerce.
- Complete production browser E2E, monitoring/alerting, backup/restore and rollback rehearsal.
- Final release approval and live readiness certificate.

## 5. Highest-priority remaining-work table
| Priority | Item | Dependency | Acceptance criteria |
|---|---|---|---|
| P0 | Investigate tracked root .env in public repo | Owner/security operator inspects privately | Confirm whether it contains any credential; if yes revoke/rotate at provider, remove tracked file, purge history only with approved plan, verify no secrets in current tree/history; never paste values in chat |
| P0 | Restore backend readiness | Matt/authorized operator confirms correct Supabase project and configures server env in Lovable Cloud | /api/readiness HTTP 200; JSON ready:true, database:ok; no secrets in logs/output |
| P0 | Confirm database ownership and access | Owner confirms project identity and grants sanctioned read-only access if needed | project ref matches intended SEDITION production DB; DB health and brands.slug=sedition-music row verified; no speculative migrations |
| P1 | Review/merge PR #3 fail-closed UI | Owner review; CI green | Donation stays disabled until server-side payment integration verified; membership does not link to placeholder signup; FR/EN/ES copy and keyboard accessibility pass |
| P1 | Review PR #2 BANDIDO | Production DB readiness, hosted RPC test plan, owner review | All acceptance tests pass against sanctioned non-production DB first; production RPC proof only after explicit approval; no sends during this phase |
| P1 | Privacy / Loi 25 readiness | Legal/owner approval, verified data map and retention | Approved FR/EN/ES privacy text, retention periods, rights-request process, responsible party, consent purpose and withdrawal path |
| P1 | Secure identity and membership | Auth provider and entitlement rules approved | Auth flow works; server-side authorization and entitlement checks prevent client-only access; no placeholder signup |
| P1 | Donation/payment integration | Payment provider approval, legal copy, server-side webhook design | No client-side secret; signed webhook; idempotency; refund/chargeback handling; end-to-end sandbox tests before any live payment |
| P2 | Production observability | Ready endpoint and hosting access | Alert on readiness failure, 5xx, elevated latency; logs redact PII and secrets; documented incident owner |
| P2 | Backup/restore and rollback | Confirmed DB owner and deployment operator | Backup created and restore tested in isolated environment; release rollback rehearsed; RPO/RTO documented |
| P2 | Full launch certification | All P0/P1 gates | Main SHA, deployed SHA, public routes, readiness, smoke results, legal approvals and release signoff agree |

## 6. Exact configuration plan (no secret values)
The code currently expects these server-side variables:
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY

The browser-side Supabase client accepts:
- VITE_SUPABASE_URL (or server-render fallback SUPABASE_URL)
- VITE_SUPABASE_PUBLISHABLE_KEY (or fallback SUPABASE_PUBLISHABLE_KEY)

Do not substitute a service-role key into any VITE_ variable. The service-role key bypasses RLS and belongs only in a protected server-side secret store.
The source README / current integration code references Lovable Cloud as the managed configuration destination. Use the existing authorized Lovable project and its secure environment-variable UI. Do not create a replacement project, paste values into GitHub, commit .env, or use a chat message as a secret transport.
Before changing config, owner must independently verify the target project identity. The repository's supabase/config.toml contains project id onwiuquzpagkdlaytaht, but the historical checkpoint reports permission denied for that project and absence from the accessible project list. That is not enough to prove it is the production target.

### Safe .env.example template (names only; placeholders are not credentials)
~~~dotenv
# Browser-safe publishable configuration only
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=

# Server-only configuration. Never expose via VITE_ prefix.
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
~~~
Keep real values exclusively in the authorized secret manager. The root .env must not be committed. .gitignore already ignores .env and .env.*, but tracked status must be corrected separately. Do not delete or rewrite history until security review and approved remediation plan.

## 7. Existing readiness implementation — acceptance contract
Current code already implements the core contract; no speculative rewrite is recommended before the owner configures the correct environment.
- Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY: HTTP 503; ready:false; database:not_configured; response lists missing variable names only.
- DB connection/query error: HTTP 503; database:unavailable.
- No brands row for slug sedition-music: HTTP 503; database:brand_missing.
- DB reachable and brand row found: HTTP 200; ready:true; database:ok.
- Response includes Cache-Control no-store and JSON content type.
- Admin client is dynamically imported from server handler and must remain server-only.

Example expected healthy response (not an observed response):
~~~json
{"service":"sedition-music","ready":true,"database":"ok"}
~~~

## 8. Step-by-step application guide
1. Owner/security operator reviews the tracked .env privately. Do not copy its contents into tickets, chat, logs, or screenshots. Determine whether it contains live credentials.
2. If any credential was present in public Git history, revoke/rotate it at its provider before considering it safe. Record only provider, credential class, revocation timestamp and confirmation—never the value.
3. Owner verifies the production Supabase project identity through their authorized account. Do not assume the project id in config is the right one.
4. In the authorized Lovable Cloud project for seditionstyle.ca, add the server-only SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY using the secret manager. Add browser-safe publishable variables only if the app's client requires them. Keep service-role out of all client variables.
5. Confirm the brands table has the intended sedition-music brand row via sanctioned read-only access. Do not run migrations or write queries during this step.
6. Trigger a controlled redeploy through the existing Lovable-connected release process only after owner authorization. Do not push to main or merge PRs as part of this report.
7. Run GET https://seditionstyle.ca/api/readiness; capture HTTP status and sanitized JSON. Healthy means 200 + ready=true + database=ok.
8. Run the existing read-only LIVE smoke workflow. It must pass all five required content routes, current contact copy, and readiness.
9. Review PR #3 and PR #2 against the newly verified baseline. Re-run CI after any rebase or changes. Do not mark a PR ready or merge without owner review.
10. Test BANDIDO against a sanctioned non-production database. Verify consent, idempotency, unsubscribe/suppression and error propagation before any production RPC. Do not send messages.
11. Complete legal review, rights-request workflow and retention schedule. Do not publish unsupported claims about privacy or donations.
12. Perform backup/restore and rollback rehearsal. Then produce a release certificate that binds main SHA, candidate SHA, deployed SHA, database state, smoke evidence and owner approval.

## 9. QA matrix and expected results
| ID | Scenario | Expected result |
|---|---|---|
| RDY-01 | No SUPABASE_URL | 503, ready=false, not_configured; only variable name disclosed |
| RDY-02 | URL set, service key absent | 503, ready=false, not_configured; no value disclosed |
| RDY-03 | Both variables set but invalid/unreachable | 503, unavailable; no stack trace or credential in response |
| RDY-04 | DB reachable, brand row absent | 503, brand_missing |
| RDY-05 | DB reachable, brand row present | 200, ready=true, database=ok |
| RDY-06 | Readiness response cache | Cache-Control no-store |
| WEB-01 | GET / | HTTP 200 and SEDITION identity |
| WEB-02 | GET /music | HTTP 200 and catalogue page renders |
| WEB-03 | GET /tour | HTTP 200 and tour page renders |
| WEB-04 | GET /privacy | HTTP 200 and privacy content renders |
| WEB-05 | GET /contact | HTTP 200 and current server-side processing copy renders |
| PAY-01 | Active donation campaign but no verified checkout | Donate action disabled; no request/transaction |
| PAY-02 | Attempt keyboard activation on disabled donation button | No transaction; accessible status explains unavailability |
| MEM-01 | Membership CTA before auth/entitlements ready | Disabled; no navigation to placeholder /signup |
| MEM-02 | FR/EN/ES switch | Correct language-specific disabled explanation |
| BAND-01 | Same consent/event replayed | Idempotent behavior; no duplicate action |
| BAND-02 | Withdraw brand/company/ecosystem consent | Future processing blocked according to suppression rules |
| BAND-03 | Database failure during multi-write transaction | Atomic rollback; no partial state |
| BAND-04 | Unverified email identity | Cannot access another brand's consent record |
| BAND-05 | Network-isolated acceptance runner | No outbound request or external send |
| SEC-01 | Inspect repo tree and Git history for .env | No real secret tracked in current tree or reachable history after approved remediation |
| SEC-02 | Inspect client bundle | No service-role credential or server-only module included |
| OPS-01 | Production deploy SHA differs from approved SHA | Release fails certification; no GO |
| OPS-02 | Backup restore rehearsal | Restored DB passes integrity checks and readiness in isolated environment |

## 10. Risk register
| Risk | Severity | Likelihood | Mitigation / gate |
|---|---|---|---|
| Root .env is tracked in public repository | Critical | Unknown until owner review | P0 private inspection; revoke/rotate any exposed values; remove tracked file and assess history purge |
| Production database is not configured/reachable | Critical | Confirmed historical 503; current 17:40 checkpoint fresh 503 | Owner-controlled secure config; repeat readiness and smoke |
| Wrong Supabase project selected | Critical | Elevated; project access refused | Confirm project identity before any secret or migration action |
| Service-role key exposed to browser | Critical | Prevented by current server/client split, must continuously test | Never use VITE_ prefix; bundle scan; keep server client server-only |
| Consent/RLS behavior not proven in hosted production | High | Confirmed not proven | Disposable PostgreSQL tests plus sanctioned hosted RPC tests before production |
| PRs merged without production validation | High | Possible | Keep #2/#3 draft until explicit gates pass |
| Donations appear available without payment backend | High | Guarded in PR #3, not merged | Keep fail-closed guard and verify after release |
| Membership CTA sends users to placeholder signup | High | Guarded in PR #3, not merged | Keep disabled until secure auth/entitlements exist |
| Loi 25 retention/rights flow incomplete | High | Historical checkpoint says uncertified | Legal/owner approval and operational evidence |
| Lovable history disrupted by force push/rebase | High | Avoidable | Follow AGENTS.md; use additive commits/PRs only |
| Public content routes healthy but readiness unhealthy | High | Confirmed | Distinguish website availability from app readiness in dashboards |
| Unverified payment, email or external sends | High | Not active | No production activation without explicit owner approval and sandbox evidence |

## 11. Exact progress made in this Phase-2 pass
- Reconciled the correct production repository and domain against GitHub and Drive.
- Read ten-plus distinct SEDITION Drive records and cross-checked current GitHub repository, PRs, branch refs, workflow definitions, readiness route, Supabase clients and repository tree.
- Identified the P0 tracked .env concern from Git tree metadata without reading its contents.
- Confirmed PR #2 and PR #3 are open draft PRs and not merged.
- Confirmed green candidate CI is not equivalent to production readiness.
- Created isolated GitHub branch taktak/phase2-sedition-implementation-2026-12-13 from main and placed this report in docs/PHASE2_IMPLEMENTATION_REPORT_2026-12-13.md.
- Created a separate Google Drive report. No main-branch commit, merge, production deployment, secret operation, payment or send occurred.

## 12. Final disposition
NO-GO LIVE until the P0 security review and owner-controlled database configuration are resolved and a fresh readiness result returns 200 / ready=true / database=ok. The first next step is not speculative code: it is secure owner action on the production secret/configuration and tracked .env review. Only then should hosted RPC, legal/privacy, identity, donation and membership work proceed through isolated validation and explicit release gates.
