import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = p => readFileSync(new URL("../../" + p, import.meta.url), "utf8");
const popup = read("src/components/site/BandidoPopup.tsx");
const server = read("src/lib/takatak/bandido.functions.ts");
const identity = read("src/lib/takatak/identity.server.ts");
const home = read("src/routes/index.tsx");
const types = read("src/integrations/supabase/types.ts");
const submit = popup.slice(popup.indexOf("const submit = async"), popup.indexOf("if (!open) return null"));
const consent = identity.slice(identity.indexOf("async recordConsent("), identity.indexOf("async recordMarketingTouchpoint("));
const newsletter = home.slice(home.indexOf("function Newsletter()"));
test("signup marker is constant and contains no address", () => {
  assert.match(submit, /localStorage\.setItem\(SIGNUP_KEY, "1"\)/);
  assert.doesNotMatch(submit, /JSON\.stringify/);
});
test("server call precedes marker and success", () => {
  assert.ok(submit.indexOf("await subscribeBandido") >= 0);
  assert.ok(submit.indexOf("await subscribeBandido") < submit.indexOf("localStorage.setItem"));
  assert.ok(submit.indexOf("localStorage.setItem") < submit.indexOf("setDone(true)"));
  assert.match(submit, /catch\s*\{[\s\S]*?setFailed\(true\);\s*return;/);
});
test("server validates consent and rejects malformed email", () => {
  assert.match(server, /data\["consent"\] !== true/);
  assert.match(server, /!EMAIL_RE\.test\(email\) \|\| email\.length > 254/);
});
test("consent insert error is propagated", () => {
  assert.match(consent, /const \{ error \} = await db\.from\("consent_records"\)\.insert/);
  assert.match(consent, /if \(error\) throw error/);
});
test("newsletter does not claim success or collect information while unavailable", () => {
  assert.match(newsletter, /Newsletter signups are temporarily unavailable/);
  assert.doesNotMatch(newsletter, /<form|<input|setDone\(|Saved locally/);
});
test("server uses the typed atomic idempotent signup RPC only", () => {
  assert.match(server, /requestId: string/);
  assert.match(server, /UUID_RE\.test\(requestId\)/);
  assert.match(server, /supabaseAdmin\.rpc\("bandido_signup_atomic"/);
  assert.match(server, /p_request_id: data\.requestId/);
  assert.match(server, /if \(error\) throw error/);
  assert.doesNotMatch(server, /TakatakIdentityService|newsletter_subscriptions/);
  assert.match(types, /bandido_signup_atomic:/);
});
test("popup uses an ephemeral idempotency key and does not promise an unsent email", () => {
  assert.match(submit, /window\.crypto\.randomUUID\(\)/);
  assert.match(submit, /requestId: activeRequestId/);
  assert.doesNotMatch(submit, /sessionStorage|JSON\.stringify/);
  assert.doesNotMatch(popup, /we'll send you the link|on t'envoie le lien|te enviamos el enlace/i);
});

const resolve = identity.slice(identity.indexOf("async resolvePerson"), identity.indexOf("async ensurePlatformUser"));
const activity = identity.slice(identity.indexOf("async recordActivity"), identity.indexOf("async recordConsent"));
const touchpoint = identity.slice(identity.indexOf("async recordMarketingTouchpoint"), identity.indexOf("async publishOutbox"));
test("unverified email never links to an existing master person", () => {
  assert.match(resolve, /An unverified email is not a deterministic identity key/);
  assert.doesNotMatch(resolve, /\.select\("master_person_id"\)[\s\S]*?\.eq\("value_normalized", email\)/);
});
test("conflicting verified identity signals stop resolution", () => {
  const conflict = resolve.slice(resolve.indexOf("if (unique.length > 1)"), resolve.indexOf("if (!personId) personId = await this.createPerson(input);"));
  assert.match(conflict, /Conflicting verified identity signals require review/);
});
test("activity and marketing writes propagate persistence errors", () => {
  assert.match(activity, /if \(activityError\) throw activityError/);
  assert.match(activity, /if \(relationshipError\) throw relationshipError/);
  assert.match(touchpoint, /if \(error\) throw error/);
});
