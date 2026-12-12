import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { runInNewContext } from "node:vm";

// Execute the real handler body with a mocked server-only Supabase client.
// No network, credentials, production database, or email delivery is used.
const source = readFileSync(new URL("../../src/lib/takatak/bandido.functions.ts", import.meta.url), "utf8");
const start = '.handler(async ({ data }) => {';
const end = '\n  });';
assert.equal(source.split(start).length, 2);
const body = source.slice(source.indexOf(start) + start.length, source.lastIndexOf(end));
assert.ok(body.includes('supabaseAdmin.rpc("bandido_signup_atomic"'));
const imports = [
  ['await import("@/integrations/supabase/client.server")', 'databaseMock'],
];
let isolated = body;
for (const [from, to] of imports) {
  assert.equal(isolated.split(from).length, 2);
  isolated = isolated.replace(from, to);
}
assert.doesNotMatch(isolated, /\bimport\s*\(|\brequire\s*\(|\bfetch\s*\(/);
const executable = stripTypeScriptTypes("(async ({data}) => {" + isolated + "})");
function fixture({ data = { ok: true, replayed: false }, error = null } = {}) {
  const calls = [];
  const context = {
    databaseMock: {
      supabaseAdmin: {
        rpc: async (name, args) => {
          calls.push({ name, args });
          return { data, error };
        },
      },
    },
  };
  const invoke = runInNewContext(executable, context, { codeGeneration: { strings: false, wasm: false } });
  return { calls, invoke };
}
const input = {
  data: {
    email: "fixture@invalid.test",
    lang: "fr",
    consent: true,
    requestId: "30000000-0000-4000-8000-000000000001",
  },
};
test("scenario 9: atomic RPC failure is propagated without false success", async () => {
  const { calls, invoke } = fixture({ error: new Error("fixture database failure") });
  await assert.rejects(invoke(input), /fixture database failure/);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, "bandido_signup_atomic");
  assert.equal(calls[0].args.p_request_id, input.data.requestId);
  assert.equal(calls[0].args.p_email, input.data.email);
  assert.equal(calls[0].args.p_lang, input.data.lang);
  assert.equal(calls[0].args.p_consent, true);
});
test("scenario 9 control: successful atomic RPC confirms one signup", async () => {
  const { calls, invoke } = fixture();
  const result = await invoke(input);
  assert.equal(result.ok, true);
  assert.equal(result.replayed, false);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, "bandido_signup_atomic");
});
test("scenario 9 replay: idempotent receipt is returned to the caller", async () => {
  const { invoke } = fixture({ data: { ok: true, replayed: true } });
  const result = await invoke(input);
  assert.equal(result.ok, true);
  assert.equal(result.replayed, true);
});
