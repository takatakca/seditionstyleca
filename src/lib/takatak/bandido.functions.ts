/**
 * BANDIDO launch popup — server-side, atomic signup capture.
 *
 * A single service-role RPC commits the brand-scoped consent, identity,
 * subscription, activity, marketing touchpoint and idempotency receipt in
 * one PostgreSQL transaction. No mail is sent by this function.
 */

import { createServerFn } from "@tanstack/react-start";

export type BandidoSignupInput = {
  email: string;
  lang: "fr" | "en" | "es";
  consent: true;
  requestId: string;
};

const EMAIL_RE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const LANGS = ["fr", "en", "es"] as const;

function validateInput(raw: unknown): BandidoSignupInput {
  const data = (raw ?? {}) as Record<string, unknown>;
  const email = typeof data["email"] === "string" ? data["email"].trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    throw new Error("Invalid email address.");
  }

  const lang = data["lang"];
  if (typeof lang !== "string" || !LANGS.includes(lang as (typeof LANGS)[number])) {
    throw new Error("Invalid language.");
  }

  const requestId = typeof data["requestId"] === "string" ? data["requestId"].trim() : "";
  if (!UUID_RE.test(requestId)) {
    throw new Error("Invalid signup request identifier.");
  }

  if (data["consent"] !== true) {
    throw new Error("Email consent is required.");
  }

  return {
    email,
    lang: lang as BandidoSignupInput["lang"],
    consent: true,
    requestId,
  };
}

export const subscribeBandido = createServerFn({ method: "POST" })
  .inputValidator(validateInput)
  .handler(async ({ data }) => {
    // Server-only client; no identity or database credentials enter the browser bundle.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rpcData, error } = await supabaseAdmin.rpc("bandido_signup_atomic", {
      p_request_id: data.requestId,
      p_email: data.email,
      p_lang: data.lang,
      p_consent: data.consent,
    });

    if (error) throw error;

    const result = rpcData as { ok?: boolean; replayed?: boolean } | null;
    if (!result || result.ok !== true) {
      throw new Error("BANDIDO signup was not confirmed.");
    }

    return { ok: true as const, replayed: result.replayed === true };
  });
