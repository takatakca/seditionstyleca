import { createServerFn } from "@tanstack/react-start";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CATEGORIES = new Set(["booking", "press", "collab", "merch", "general", "privacy"]);

export type ContactRequestInput = {
  name: string;
  email: string;
  phone?: string | undefined;
  category: string;
  eventName?: string | undefined;
  proposedDate?: string | undefined;
  city?: string | undefined;
  country?: string | undefined;
  venue?: string | undefined;
  estimatedAttendance?: number | undefined;
  message: string;
  website?: string;
};

function text(value: unknown, max: number, required = false): string | null {
  if (typeof value !== "string") {
    if (required) throw new Error("invalid_request");
    return null;
  }
  const normalized = value.trim();
  if (required && !normalized) throw new Error("invalid_request");
  if (normalized.length > max) throw new Error("invalid_request");
  return normalized || null;
}

function validate(raw: unknown): ContactRequestInput {
  const input = (raw ?? {}) as Record<string, unknown>;
  const website = text(input["website"], 200) ?? "";
  if (website) throw new Error("invalid_request");

  const name = text(input["name"], 160, true)!;
  const email = (text(input["email"], 254, true) ?? "").toLowerCase();
  if (!EMAIL_RE.test(email)) throw new Error("invalid_request");

  const category = text(input["category"], 40, true)!;
  if (!CATEGORIES.has(category)) throw new Error("invalid_request");

  const message = text(input["message"], 5000, true)!;
  const date = text(input["proposedDate"], 10);
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("invalid_request");

  const attendance =
    typeof input["estimatedAttendance"] === "number" &&
    Number.isSafeInteger(input["estimatedAttendance"])
      ? input["estimatedAttendance"]
      : undefined;
  if (attendance !== undefined && (attendance < 0 || attendance > 1_000_000)) {
    throw new Error("invalid_request");
  }

  return {
    name,
    email,
    phone: text(input["phone"], 40) ?? undefined,
    category,
    eventName: text(input["eventName"], 200) ?? undefined,
    proposedDate: date ?? undefined,
    city: text(input["city"], 160) ?? undefined,
    country: text(input["country"], 160) ?? undefined,
    venue: text(input["venue"], 200) ?? undefined,
    estimatedAttendance: attendance,
    message,
    website: "",
  };
}

export const submitContactRequest = createServerFn({ method: "POST" })
  .inputValidator(validate)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { TakatakIdentityService } = await import("./identity.server");

    const brand = await TakatakIdentityService.getBrand();
    const cutoff = new Date(Date.now() - 10 * 60_000).toISOString();

    const { count, error: countError } = await supabaseAdmin
      .from("contact_requests")
      .select("id", { head: true, count: "exact" })
      .eq("brand_id", brand.id)
      .eq("email", data.email)
      .eq("category", data.category)
      .gte("created_at", cutoff);
    if (countError) throw countError;
    if ((count ?? 0) >= 3) throw new Error("rate_limited");

    const masterPersonId = await TakatakIdentityService.resolvePerson({
      email: data.email,
      emailVerified: false,
      displayName: data.name,
      source: "sedition_contact_form",
    });

    const { error } = await supabaseAdmin.from("contact_requests").insert({
      brand_id: brand.id,
      master_person_id: masterPersonId,
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      category: data.category,
      event_name: data.eventName ?? null,
      proposed_date: data.proposedDate ?? null,
      city: data.city ?? null,
      country: data.country ?? null,
      venue: data.venue ?? null,
      estimated_attendance: data.estimatedAttendance ?? null,
      message: data.message,
      status: "new",
    });
    if (error) throw error;

    await TakatakIdentityService.recordActivity({
      masterPersonId,
      brandId: brand.id,
      siteId: await TakatakIdentityService.getSiteId(brand.id),
      eventType:
        data.category === "privacy" ? "privacy_request_received" : "contact_request_received",
      source: "sedition_contact_form",
      channel: "web",
      metadata: { category: data.category },
    });

    return { ok: true as const };
  });
