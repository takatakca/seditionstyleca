import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { runInNewContext } from "node:vm";

// Execute the real handler body with mocked dependencies; no network, no credentials.
const source = readFileSync(new URL("../../src/lib/takatak/bandido.functions.ts", import.meta.url), "utf8");
const start = '.handler(async ({ data }) => {';
const end = '\n  });';
assert.equal(source.split(start).length, 2);
const body = source.slice(source.indexOf(start) + start.length, source.lastIndexOf(end));
assert.ok(body.includes("return { ok: true as const };"));
const imports = [
  ['await import("./identity.server")', 'identityMock'],
  ['await import("@/integrations/supabase/client.server")', 'databaseMock'],
];
let isolated = body;
for (const [from,to] of imports) {
  assert.equal(isolated.split(from).length, 2);
  isolated = isolated.replace(from,to);
}
assert.doesNotMatch(isolated, /\bimport\s*\(|\brequire\s*\(|\bfetch\s*\(/);
const executable = stripTypeScriptTypes("(async ({data}) => {" + isolated + "})");
function fixture(fail) {
  const calls = [];
  const record = name => async () => { calls.push(name); };
  const context = {
    identityMock: {
      normalizeEmail: e => e.trim().toLowerCase(),
      TakatakIdentityService: {
        getBrand: async () => ({id:"brand", company_id:"company"}),
        getSiteId: async () => "site",
        resolvePerson: async () => "person",
        ensureBrandRelationship: record("relationship"),
        recordConsent: async () => {
          calls.push("consent");
          if (fail) throw new Error("fixture consent failure");
        },
        recordActivity: record("activity"),
        recordMarketingTouchpoint: record("touchpoint"),
      },
    },
    databaseMock: {supabaseAdmin: {from: table => {
      assert.equal(table, "newsletter_subscriptions");
      return {upsert: async () => {calls.push("subscription"); return {error:null};}};
    }}},
  };
  const invoke = runInNewContext(executable,context,{codeGeneration:{strings:false,wasm:false}});
  return {calls,invoke};
}
const input = {data:{email:"fixture@invalid.test",lang:"fr",consent:true}};
test("scenario 9: actual handler body rejects consent error before subscription", async () => {
  const {calls,invoke} = fixture(true);
  await assert.rejects(invoke(input), /fixture consent failure/);
  assert.deepEqual(calls,["relationship","consent"]);
});
test("scenario 9 control: successful mock reaches persistence", async () => {
  const {calls,invoke} = fixture(false);
  assert.equal((await invoke(input)).ok,true);
  assert.deepEqual(calls,["relationship","consent","subscription","activity","touchpoint"]);
});
