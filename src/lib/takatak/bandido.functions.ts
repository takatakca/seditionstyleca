/**
 * BANDIDO launch popup — server-side email capture.
 *
 * The popup used to save signups to localStorage only, so every address was
 * lost with the visitor's browser. This server function records the signup
 * in the TAKATAK master identity system (master_people + brand relationship
 * + append-only consent record) and in newsletter_subscriptions — the list
 * the admin newsletter page reads. All writes go through the service role:
 * the inbound tables are staff-read only (see the migrations: "writes go
 * through server functions").
 */

import { createServerFn } from "@tanstack/react-start";

export type BandidoSignupInput = {
  email: string;
  lang: "fr" | "en" | "es";
  consent: boolean;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LANGS = ["fr", "en", "es"] as const;

function validateInput(raw: unknown): BandidoSignupInput {
  const data = (raw ?? {}) as Record<string, unknown>;
  const email = typeof data["email"] === "string" ? data["email"].trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    throw new Error("Invalid email address.");
  }
  const lang = LANGS.includes(data["lang"] as (typeof LANGS)[number])
    ? (data["lang"] as BandidoSignupInput["lang"])
    : "fr";
  if (data["consent"] !== true) {
    throw new Error("Email consent is required.");
  }
  return { email, lang, consent: true };
}

export const subscribeBandido = createServerFn({ method: "POST" })
  .inputValidator(validateInput)
  .handler(async ({ data }) => {
    // Server-only modules are imported inside the handler so nothing from
    // them can leak into the client bundle.
    const { TakatakIdentityService, normalizeEmail } = await import("./identity.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const brand = await TakatakIdentityService.getBrand();
    const siteId = await TakatakIdentityService.getSiteId(brand.id);

    const masterPersonId = await TakatakIdentityService.resolvePerson({
      email: data.email,
      preferredLanguage: data.lang,
      source: "bandido_popup",
    });

    await TakatakIdentityService.ensureBrandRelationship(masterPersonId, brand.id, {
      relationshipType: "fan",
      source: "bandido_popup",
    });

    await TakatakIdentityService.recordConsent({
      masterPersonId,
      scope: "brand",
      purpose: "bandido_release_email",
      channel: "email",
      status: "granted",
      brandId: brand.id,
      companyId: brand.company_id,
      siteId,
      source: "bandido_popup",
    });

    const { error } = await supabaseAdmin.from("newsletter_subscriptions").upsert(
      {
        brand_id: brand.id,
        master_person_id: masterPersonId,
        email_normalized: normalizeEmail(data.email),
        status: "subscribed",
        source: "bandido_popup",
      },
      { onConflict: "brand_id,email_normalized" },
    );
    if (error) throw error;

    await TakatakIdentityService.recordActivity({
      masterPersonId,
      brandId: brand.id,
      siteId,
      eventType: "bandido_signup",
      source: "bandido_popup",
      channel: "web",
      metadata: { lang: data.lang, release: "bandido_2026-12-15" },
    });

    await TakatakIdentityService.recordMarketingTouchpoint({
      masterPersonId,
      brandId: brand.id,
      siteId,
      source: "bandido_popup",
      medium: "popup",
      content: "bandido_launch_2026-12-15",
      landingPage: "/",
    });

    return { ok: true as const };
  });
