/** BANDIDO signup: one server-only, atomic database RPC. No delivery side effects. */
import { createServerFn } from "@tanstack/react-start";

export type BandidoSignupInput = {
  email: string;
  lang: "fr" | "en" | "es";
  consent: boolean;
  requestId: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const LANGS = ["fr", "en", "es"] as const;

function validateInput(raw: unknown): BandidoSignupInput {
  const data = (raw ?? {}) as Record<string, unknown>;
  const email = typeof data["email"] === "string" ? data["email"].trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    throw new Error("Invalid email address.");
  }
  if (!LANGS.includes(data["lang"] as (typeof LANGS)[number])) {
    throw new Error("Invalid language.");
  }
  if (data["consent"] !== true) {
    throw new Error("Email consent is required.");
  }
  if (typeof data["requestId"] !== "string" || !UUID_V4.test(data["requestId"])) {
    throw new Error("Invalid request identifier.");
  }
  return {
    email,
    lang: data["lang"] as BandidoSignupInput["lang"],
    consent: true,
    requestId: data["requestId"],
  };
}

export const subscribeBandido = createServerFn({ method: "POST" })
  .inputValidator(validateInput)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: result, error } = await supabaseAdmin.rpc("bandido_signup_atomic", {
      p_request_id: data.requestId,
      p_email: data.email,
      p_lang: data.lang,
      p_consent: data.consent,
    });
    // Fail closed, without exposing database diagnostics or personal information.
    if (
      error ||
      !result ||
      typeof result !== "object" ||
      Array.isArray(result) ||
      result["ok"] !== true
    ) {
      throw new Error("Signup could not be recorded.");
    }
    return { ok: true as const };
  });
