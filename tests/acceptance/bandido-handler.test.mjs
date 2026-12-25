import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { runInNewContext } from "node:vm";

const source = readFileSync(
  new URL("../../src/lib/takatak/bandido.functions.ts", import.meta.url),
  "utf8",
);
const start = ".handler(async ({ data }) => {";
const end = "\n  });";
assert.equal(source.split(start).length, 2);
const body = source.slice(source.indexOf(start) + start.length, source.lastIndexOf(end));
const from = 'await import("@/integrations/supabase/client.server")';
assert.equal(body.split(from).length, 2);
const isolated = body.replace(from, "databaseMock");
assert.doesNotMatch(isolated, /\bimport\s*\(|\brequire\s*\(|\bfetch\s*\(/);
const executable = stripTypeScriptTypes("(async ({data}) => {" + isolated + "})");
const validatorSource = source.slice(
  source.indexOf("const EMAIL_RE"),
  source.indexOf("export const subscribeBandido"),
);
const validate = runInNewContext(
  stripTypeScriptTypes(validatorSource + "\nvalidateInput;"),
  {},
  { codeGeneration: { strings: false, wasm: false } },
);
const input = {
  email: "fixture@invalid.test",
  lang: "fr",
  consent: true,
  requestId: "90000000-0000-4000-8000-000000000009",
};
function fixture(response) {
  const calls = [];
  const context = {
    databaseMock: {
      supabaseAdmin: {
        rpc: async (name, args) => {
          calls.push({ name, args: JSON.parse(JSON.stringify(args)) });
          return response;
        },
      },
    },
  };
  const invoke = runInNewContext(executable, context, {
    codeGeneration: { strings: false, wasm: false },
  });
  return { calls, invoke };
}
const expected = [
  {
    name: "bandido_signup_atomic",
    args: {
      p_request_id: input.requestId,
      p_email: input.email,
      p_lang: "fr",
      p_consent: true,
    },
  },
];
test("scenario 9: RPC failure refuses success and does not expose database diagnostics", async () => {
  const { calls, invoke } = fixture({
    data: null,
    error: { message: "synthetic database diagnostic" },
  });
  await assert.rejects(invoke({ data: input }), /^Error: Signup could not be recorded\.$/);
  assert.deepEqual(calls, expected);
});
test("scenario 9 control: successful RPC and replay are acknowledged once per call", async () => {
  for (const replayed of [false, true]) {
    const { calls, invoke } = fixture({ data: { ok: true, replayed }, error: null });
    assert.equal((await invoke({ data: input })).ok, true);
    assert.deepEqual(calls, expected);
  }
});
test("malformed RPC response fails closed", async () => {
  for (const data of [null, [], false, {}, { ok: false }]) {
    const { invoke } = fixture({ data, error: null });
    await assert.rejects(invoke({ data: input }), /Signup could not be recorded/);
  }
});
test("validator normalizes input and rejects invalid key, consent or language", () => {
  assert.equal(validate({ ...input, email: " Fixture@INVALID.TEST " }).email, input.email);
  assert.equal(validate(input).requestId, input.requestId);
  for (const patch of [
    { requestId: "bad" },
    { consent: false },
    { lang: "xx" },
    { email: "bad" },
  ]) {
    assert.throws(() => validate({ ...input, ...patch }));
  }
});
