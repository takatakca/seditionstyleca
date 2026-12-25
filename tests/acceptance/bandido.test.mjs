import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL("../../" + p, import.meta.url), "utf8");
const popup = read("src/components/site/BandidoPopup.tsx");
const server = read("src/lib/takatak/bandido.functions.ts");
const identity = read("src/lib/takatak/identity.server.ts");
const home = read("src/routes/index.tsx");
const submit = popup.slice(
  popup.indexOf("const submit = async"),
  popup.indexOf("if (!open) return null"),
);
const consent = identity.slice(
  identity.indexOf("async recordConsent("),
  identity.indexOf("async recordMarketingTouchpoint("),
);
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
  assert.match(consent, /if \(error\) throw new Error/);
});
test("newsletter does not claim success or collect information while unavailable", () => {
  assert.match(newsletter, /Newsletter signups are temporarily unavailable/);
  assert.doesNotMatch(newsletter, /<form|<input|setDone\(|Saved locally/);
});
test("server uses one atomic RPC and fails closed", () => {
  assert.equal((server.match(/supabaseAdmin\.rpc\(/g) ?? []).length, 1);
  assert.match(server, /rpc\("bandido_signup_atomic"/);
  assert.match(server, /p_request_id: data\.requestId/);
  assert.match(server, /if \(\s*error\s*\|\|\s*!result/);
  assert.doesNotMatch(server, /\.from\(|recordConsent\(|resolvePerson\(/);
});
test("retry key stays in memory and is reused for matching payload", () => {
  assert.match(
    submit,
    /attempt\.current\?\.email !== normalized \|\| attempt\.current\?\.lang !== lang/,
  );
  assert.match(submit, /window\.crypto\.randomUUID\(\)/);
  assert.match(submit, /requestId: attempt\.current\.requestId/);
  assert.equal((submit.match(/localStorage\.setItem/g) ?? []).length, 1);
  assert.match(submit, /attempt\.current = null/);
});
