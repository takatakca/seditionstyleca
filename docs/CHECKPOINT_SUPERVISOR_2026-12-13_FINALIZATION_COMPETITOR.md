# SEDITION MUSIC — checkpoint finalisation + concurrent direct competitor
Date: 2026-12-13
Continuity owner: Taktak / ChatGPT (text attribution; not a cryptographic signature)
Session: CHAT. No email or external send.

## BEFORE — source notes reread
- Read GitHub issue #1 and its latest AFTER comment: https://github.com/takatakca/seditionstyleca/issues/1
- Read GitHub checkpoint `docs/CHECKPOINT_SUPERVISOR_2026-12-13_1155_READINESS_503.md` at commit `a911ab3498fdb632d2375c66d0d4c4bbc7e22b9d`; blob `9618bd319c803359829039f1c9a5c2def6532dc4`.
- Read Drive checkpoint `SEDITION-2026-12-13-1738-READINESS-DB-HOLD` and the matching 11:55 / 10:03 checkpoints.
- Read the current README on `takatakca/seditionstyleca` and the README on private `takatakca/SEDITION`.
- Target reconciliation remains binding: the production SEDITION MUSIC/BANDIDO product is `takatakca/seditionstyleca` + the Lovable/Supabase deployment at `seditionstyle.ca`. Private `takatakca/SEDITION` is a parallel support foundation; do not route it to or replace the live domain. No Coolify deployment for SEDITIONSTYLE is required by the current handoff.

## VERIFIED THIS PASS — GitHub and candidate
- Product repository default branch `main`: `5842b679dbecb2149f37732788ba4cb26a82dbd2` (latest commit search confirms).
- PR #2 `BANDIDO: validate acceptance on current main`: OPEN, DRAFT, mergeable=true, merged=false; base `5842b679`; head branch `taktak/2026-12-12-bandido-integration`, SHA `b8f0b811aa4b990f3d4387c282f7857f3050ceb5`; 15 files, no submitted reviews.
- Exact-head GitHub Actions:
  - Push disposable acceptance run `49029875180`, job `150811056792`: SUCCESS.
  - PR disposable acceptance run `49029878960`, job `150811069790`: SUCCESS.
  - PR CI/build/functional lint run `49029878948`, job `150811069004`: SUCCESS.
- Read the job logs. Disposable harness passed SQL scenarios 1–8, mocked server/RPC scenario 9, and network-isolated socket-only scenario 10; Node tests 11/11 passed. Build succeeded; functional lint had 0 errors and 12 warnings.
- Main CI run `49014345074`, job `150760813443`: SUCCESS. Main LIVE smoke run `49014345078`, job `150811362920`: FAILURE because readiness returned HTTP 503.
- Combined-status API returned no status contexts for main or candidate; keep that separate from the three completed successful Actions runs.
- Candidate migration `supabase/migrations/20261212214000_bandido_signup_atomic.sql` and RPC exist only on PR #2's candidate branch. The disposable SQL harness is not production migration evidence. No production SQL was executed.
- Candidate popup has a required consent checkbox; its server function persists the signup via one atomic RPC and explicitly has no delivery side effects. The visible copy promises a later email/link. No email is sent by this code or this session; before activation, an approved delivery workflow must actually exist and the promise must be accurate.

## LIVE — current limits and last evidence
- Latest fresh Drive checkpoint (17:38 EST, checks approximately 17:40) recorded `https://seditionstyle.ca/api/readiness` returning origin HTTP 503. Its response body was not exposed; do not claim today's exact missing-variable list from that check.
- The same 17:40 retrieval extracted content for `/`, `/music`, `/tour`, `/privacy`, and `/contact`, with unchanged final URLs, but did not expose individual HTTP codes.
- Last exact terminal production evidence remains main smoke run `49014345078` on 2026-12-12: all five routes returned HTTP 200; `/api/readiness` returned HTTP 503 with `ready:false`, `database:not_configured`, and `missing:["SUPABASE_SERVICE_ROLE_KEY"]`. This exact body is historical, not a newly observed 2026-12-13 body.
- The readiness source on main (blob `93a9b34bbea79ad17644cacc4710ea114fe8ddca`) checks presence of `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`, then performs a read-only SELECT for brand slug `sedition-music`; only HTTP 200 + `ready:true` + `database:"ok"` is acceptance.
- Current direct web fetch was inaccessible; connected Browser access also failed because the originating browser context was unavailable. Therefore no newer direct production body is claimed.
- Supabase project `onwiuquzpagkdlaytaht`: latest recorded metadata-only access was denied by connector permission. No DB query or secret access was attempted.

## DIRECT COMPETITOR — Bandcamp
Official sources reviewed:
- Bandcamp Pro: https://bandcamp.com/pro
- Bandcamp fees (published 2026-06-10): https://get.bandcamp.help/en/articles/15263193-what-are-bandcamp-s-fees
- Bandcamp Live: https://bandcamp.com/about_livestreams
- Bandcamp overview: https://bandcamp.com/about

Verified competitor strengths:
- Free customizable direct-to-fan store, fan notifications, listening parties and live streaming.
- Pro is advertised at USD $10/month and adds deeper audience analytics, location/amount-spent targeted messaging, ad-free HD video, private streaming, and Shopify inventory sync.
- Revenue share: 15% on digital sales and 10% on physical goods, plus separate payment-processing fees (typically 4–6%); digital share falls to 10% after USD $5,000 in sales in the prior 12 months.
- Bandcamp Live supports ticketed livestreams, live chat, merch alongside the stream and digital gifts. It has meaningful built-in discovery and a ready-made fan community.

SEDITION differentiation opportunity (product direction, NOT a claim that all features are live):
- Own the canonical branded domain and visual identity rather than relying on a marketplace storefront.
- Deliver the Québec × Cuba artist story with FR/EN/ES language choice.
- Unify in-person tour dates/ticketing, merchandise, artist story, community/membership and Cuba impact under one artist-owned experience.
- Keep real streaming destinations and commerce providers configurable; never invent links, events, totals or connected integrations.
- Bandcamp's discovery/community is a strength SEDITION does not yet have evidence of matching. Strategic positioning: keep Bandcamp as an additional distribution/storefront channel where configured, while making seditionstyle.ca the canonical artist-owned hub. Prioritize verified first-party identity/consent, real ticket and order flows, inventory, and reliable fan follow-up before claiming feature parity.

## REMAINING — exact blockers and next sequence
1. Matt must personally verify/configure `SUPABASE_SERVICE_ROLE_KEY` in the approved secure production runtime; verify `SUPABASE_URL` presence without disclosing values. Never request, read, paste, copy, expose, rotate or manipulate secret values in chat or notes.
2. If independent database inspection is needed, Matt must grant the connector authorized read-only access to project `onwiuquzpagkdlaytaht` or provide a sanctioned read-only proof path. Do not bypass permission.
3. After Matt confirms secure configuration, perform a fresh read-only GET of `/api/readiness`; require HTTP 200, `ready:true`, `database:"ok"`.
4. Only then continue production end-to-end certification of contact/privacy intake and BANDIDO signup against the real database, with consent/RLS checks. Do not send email; the later delivery promise needs an approved and actually configured process before activation.
5. Complete Matt's remaining owner holds: Loi 25/legal approval, any required secret review, and explicit merge/deploy authorization. Keep PR #2 OPEN/DRAFT and unchanged until those gates are cleared.
6. No current evidence certifies the full commerce, ticket, account/membership, donation/impact, admin, storage or order lifecycle as production-functional; verify each real user path before 100% certification.

## DISPOSITION / SAFETY
- NOT 100% complete. NO-GO LIVE because production readiness remains 503 and the real database path is not certified.
- Completed autonomously in this pass: reread continuity notes, rechecked repo/PR/Actions and exact logs, inspected readiness and candidate implementation, completed Bandcamp competitor analysis, and documented the remaining gates.
- No merge, deployment, migration, production mutation, email, external send, purchase, payment, account change, disconnect, sign-out, password/code entry or RESET. RESET INTERDIT. `inntime.ca` untouched.
- Preserve main at `5842b679`, PR #2 at `b8f0b811`, and the production routing decision.
— Taktak / ChatGPT


## ADDITIONAL CONTINUITY — private support foundation and prior competitor review
- Read private repository `takatakca/SEDITION` `WORKLOG.md` and `docs/competitive-review.md`. Latest private-repo main commit is `f44ecd2a76a0b3fa8ddc938cbcb3bc46f0a89201`, whose message corrects the SEDITION product target to the Lovable repository. The WORKLOG's final TARGET CORRECTION says the private repository is a parallel support foundation, not the production site; do not route it to `seditionstyle.ca` or trigger a Coolify migration for the actual product.
- Read historical Drive `SEDITION-2026-12-12-OCI-FINAL` and `SEDITION-2026-12-12-NETNS-FINAL`. They record a separate private-foundation runner/PostgreSQL investigation (0/10 actual SQL in the OCI checkpoint; no production engine or release). Those historical blockers are not the current product's Supabase readiness gate and should not be mixed into the Lovable product's status.
- Read product repository `docs/STATUS_HANDOFF.md` (dated 2026-12-05). It is older than GitHub issue #1 and the 2026-12-13 supervisor notes; use the newer issue/checkpoints for current target and status.
- Prior competitor analysis was already present in private-repo `docs/competitive-review.md` (2026-12-08), comparing Chance the Rapper / Star Line and Bandcamp. This session refreshed the Bandcamp portion with current official pricing and Bandcamp Live capabilities; it is not the first competitor review.
