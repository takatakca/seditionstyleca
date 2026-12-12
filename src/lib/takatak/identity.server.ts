/**
 * TakatakIdentityService
 * ----------------------
 * The ONLY place where TAKATAK master identity is created or resolved.
 * Server-only (service role). Never import from client code.
 *
 * Rules enforced here:
 *  - master_people is the single source of truth for a human being.
 *  - Deterministic resolution only: authenticated subject > verified email >
 *    verified phone > explicit link. Weak signals become merge candidates.
 *  - Consent scope is never inferred: a brand consent is not an ecosystem consent.
 */

import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export const SEDITION_BRAND_SLUG = "sedition-music";

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function normalizePhone(value: string): string {
  const digits = value.replace(/[^\d+]/g, "");
  return digits.startsWith("+") ? digits : `+${digits}`;
}

type Admin = SupabaseClient<Database>;

async function admin(): Promise<Admin> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin as unknown as Admin;
}

export type ResolveInput = {
  authUserId?: string | null;
  email?: string | null;
  emailVerified?: boolean;
  phone?: string | null;
  phoneVerified?: boolean;
  displayName?: string | null;
  preferredLanguage?: string | null;
  countryCode?: string | null;
  source?: string | null;
};

export const TakatakIdentityService = {
  async getBrand(slug: string = SEDITION_BRAND_SLUG) {
    const db = await admin();
    const { data, error } = await db.from("brands").select("id, name, slug, company_id").eq("slug", slug).maybeSingle();
    if (error) throw error;
    if (!data) throw new Error(`Unknown TAKATAK brand: ${slug}`);
    return data as { id: string; name: string; slug: string; company_id: string };
  },

  async getSiteId(brandId: string) {
    const db = await admin();
    const { data, error } = await db.from("brand_sites").select("id").eq("brand_id", brandId).limit(1).maybeSingle();
    if (error) throw error;
    return data?.id ?? null;
  },

  async getMasterPerson(masterPersonId: string) {
    const db = await admin();
    const { data, error } = await db.from("master_people").select("*").eq("id", masterPersonId).maybeSingle();
    if (error) throw error;
    return data;
  },

  /** Deterministic lookup on an identity key. */
  async lookupIdentityKey(identityType: string, normalizedValue: string): Promise<string | null> {
    const db = await admin();
    const { data, error } = await db
      .from("identity_keys")
      .select("master_person_id")
      .eq("identity_type", identityType)
      .eq("normalized_value", normalizedValue)
      .maybeSingle();
    if (error) throw error;
    return data?.master_person_id ?? null;
  },

  async createPerson(input: ResolveInput): Promise<string> {
    const db = await admin();
    const { data, error } = await db
      .from("master_people")
      .insert({
        display_name: input.displayName ?? null,
        preferred_language: input.preferredLanguage ?? null,
        country_code: input.countryCode ?? null,
        last_seen_at: new Date().toISOString(),
      })
      .select("id")
      .single();
    if (error) throw error;
    return data.id as string;
  },

  /**
   * Resolve (or create) the master person for a set of signals.
   * Never merges two existing people silently — it records a merge candidate.
   */
  async resolvePerson(input: ResolveInput): Promise<string> {
    const db = await admin();
    const email = input.email ? normalizeEmail(input.email) : null;
    const phone = input.phone ? normalizePhone(input.phone) : null;

    const bySubject = input.authUserId ? await this.lookupIdentityKey("auth_subject", input.authUserId) : null;
    const byEmail = email && input.emailVerified ? await this.lookupIdentityKey("verified_email", email) : null;
    const byPhone = phone && input.phoneVerified ? await this.lookupIdentityKey("verified_phone", phone) : null;

    const candidates = [bySubject, byEmail, byPhone].filter(Boolean) as string[];
    const unique = Array.from(new Set(candidates));

    let personId = unique[0] ?? null;

    if (unique.length > 1) {
      // Two verified signals resolve to different people: record the conflict and stop.
      for (const other of unique.slice(1)) {
        const { error } = await db.from("identity_merge_candidates").insert({
          person_a_id: unique[0]!,
          person_b_id: other,
          reason: "shared_deterministic_identity_signal",
          confidence: 0.9,
        });
        if (error) throw error;
      }
      throw new Error("Conflicting verified identity signals require review");
    }

    // An unverified email is not a deterministic identity key and never links to an existing person.
    // Without another verified signal, create a separate person rather than cross-linking by guesswork.

    if (!personId) personId = await this.createPerson(input);

    // Attach identity keys + contact points (idempotent).
    if (input.authUserId) {
      const { error: subjectKeyError } = await db
        .from("identity_keys")
        .upsert(
          {
            master_person_id: personId,
            identity_type: "auth_subject",
            normalized_value: input.authUserId,
            verification_status: "verified",
            source_system: input.source ?? "sedition_web",
          },
          { onConflict: "identity_type,normalized_value" },
        );
      if (subjectKeyError) throw subjectKeyError;
    }
    if (email) {
      const { error: emailContactError } = await db.from("person_contact_points").upsert(
        {
          master_person_id: personId,
          type: "email",
          value_normalized: email,
          value_display: input.email!.trim(),
          is_verified: !!input.emailVerified,
          verification_source: input.emailVerified ? (input.source ?? "auth") : null,
          verified_at: input.emailVerified ? new Date().toISOString() : null,
        },
        { onConflict: "master_person_id,type,value_normalized" },
      );
      if (emailContactError) throw emailContactError;
      if (input.emailVerified) {
        const { error: emailKeyError } = await db.from("identity_keys").upsert(
          {
            master_person_id: personId,
            identity_type: "verified_email",
            normalized_value: email,
            verification_status: "verified",
            source_system: input.source ?? "sedition_web",
          },
          { onConflict: "identity_type,normalized_value" },
        );
        if (emailKeyError) throw emailKeyError;
      }
    }
    if (phone) {
      const { error: phoneContactError } = await db.from("person_contact_points").upsert(
        {
          master_person_id: personId,
          type: "phone",
          value_normalized: phone,
          value_display: input.phone!.trim(),
          is_verified: !!input.phoneVerified,
        },
        { onConflict: "master_person_id,type,value_normalized" },
      );
      if (phoneContactError) throw phoneContactError;
      if (input.phoneVerified) {
        const { error: phoneKeyError } = await db.from("identity_keys").upsert(
          {
            master_person_id: personId,
            identity_type: "verified_phone",
            normalized_value: phone,
            verification_status: "verified",
            source_system: input.source ?? "sedition_web",
          },
          { onConflict: "identity_type,normalized_value" },
        );
        if (phoneKeyError) throw phoneKeyError;
      }
    }

    const { error: personUpdateError } = await db
      .from("master_people")
      .update({
        last_seen_at: new Date().toISOString(),
        ...(input.displayName ? { display_name: input.displayName } : {}),
        ...(input.preferredLanguage ? { preferred_language: input.preferredLanguage } : {}),
      })
      .eq("id", personId);
    if (personUpdateError) throw personUpdateError;

    return personId;
  },

  async ensurePlatformUser(authUserId: string, masterPersonId: string, preferredLanguage?: string | null) {
    const db = await admin();
    const { error } = await db.from("platform_users").upsert(
      {
        auth_user_id: authUserId,
        master_person_id: masterPersonId,
        preferred_language: preferredLanguage ?? null,
        last_login_at: new Date().toISOString(),
      },
      { onConflict: "auth_user_id" },
    );
    if (error) throw error;
  },

  async ensureBrandRelationship(
    masterPersonId: string,
    brandId: string,
    opts: { relationshipType?: string; source?: string | null } = {},
  ): Promise<string> {
    const db = await admin();
    const { data: existing, error: existingError } = await db
      .from("customer_brand_relationships")
      .select("id")
      .eq("master_person_id", masterPersonId)
      .eq("brand_id", brandId)
      .maybeSingle();
    if (existingError) throw existingError;

    if (existing) {
      const { error: updateError } = await db
        .from("customer_brand_relationships")
        .update({ last_activity_at: new Date().toISOString(), last_source: opts.source ?? null })
        .eq("id", existing.id);
      if (updateError) throw updateError;
      return existing.id as string;
    }

    const { data, error } = await db
      .from("customer_brand_relationships")
      .insert({
        master_person_id: masterPersonId,
        brand_id: brandId,
        relationship_type: opts.relationshipType ?? "fan",
        first_source: opts.source ?? null,
        last_source: opts.source ?? null,
        last_activity_at: new Date().toISOString(),
      })
      .select("id")
      .single();
    if (error) throw error;

    const { error: profileError } = await db.from("brand_customer_profiles").insert({
      relationship_id: data.id,
      brand_id: brandId,
      master_person_id: masterPersonId,
      last_activity_at: new Date().toISOString(),
    });
    if (profileError) throw profileError;
    return data.id as string;
  },

  async getBrandCustomerView(relationshipId: string) {
    const db = await admin();
    const { data, error } = await db
      .from("customer_brand_relationships")
      .select(
        "id, brand_id, master_person_id, relationship_type, status, customer_since, last_activity_at, first_source, brand_customer_profiles(*), master_people(display_name, preferred_language, country_code)",
      )
      .eq("id", relationshipId)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  async recordActivity(params: {
    masterPersonId?: string | null;
    anonymousSessionId?: string | null;
    brandId: string;
    siteId?: string | null;
    eventType: string;
    entityType?: string | null;
    entityId?: string | null;
    source?: string | null;
    channel?: string | null;
    metadata?: Record<string, unknown>;
  }) {
    const db = await admin();
    const { error: activityError } = await db.from("customer_activity_events").insert({
      master_person_id: params.masterPersonId ?? null,
      anonymous_session_id: params.anonymousSessionId ?? null,
      brand_id: params.brandId,
      site_id: params.siteId ?? null,
      event_type: params.eventType,
      entity_type: params.entityType ?? null,
      entity_id: params.entityId ?? null,
      source: params.source ?? null,
      channel: params.channel ?? null,
      metadata: params.metadata ?? {},
    });
    if (activityError) throw activityError;
    if (params.masterPersonId) {
      const { error: relationshipError } = await db
        .from("customer_brand_relationships")
        .update({ last_activity_at: new Date().toISOString() })
        .eq("master_person_id", params.masterPersonId)
        .eq("brand_id", params.brandId);
      if (relationshipError) throw relationshipError;
    }
  },

  /**
   * Consent is append-only and scope-explicit.
   * scope: 'brand' | 'company' | 'takatak_ecosystem'
   */
  async recordConsent(params: {
    masterPersonId: string;
    scope: "brand" | "company" | "takatak_ecosystem";
    purpose: string;
    channel: "email" | "sms" | "push";
    status: "granted" | "withdrawn" | "unknown";
    brandId?: string | null;
    companyId?: string | null;
    siteId?: string | null;
    source?: string | null;
    policyVersion?: string | null;
  }) {
    const db = await admin();
    const { error } = await db.from("consent_records").insert({
      master_person_id: params.masterPersonId,
      scope: params.scope,
      purpose: params.purpose,
      channel: params.channel,
      status: params.status,
      brand_id: params.scope === "brand" ? (params.brandId ?? null) : null,
      company_id: params.companyId ?? null,
      site_id: params.siteId ?? null,
      source: params.source ?? null,
      policy_version: params.policyVersion ?? null,
      withdrawn_at: params.status === "withdrawn" ? new Date().toISOString() : null,
    });
    if (error) throw error;
  },

  async recordMarketingTouchpoint(params: {
    masterPersonId?: string | null;
    anonymousSessionId?: string | null;
    brandId: string;
    siteId?: string | null;
    source: string;
    medium?: string | null;
    content?: string | null;
    referrer?: string | null;
    landingPage?: string | null;
  }) {
    const db = await admin();
    const { error } = await db.from("marketing_touchpoints").insert({
      master_person_id: params.masterPersonId ?? null,
      anonymous_session_id: params.anonymousSessionId ?? null,
      brand_id: params.brandId,
      site_id: params.siteId ?? null,
      source: params.source,
      medium: params.medium ?? null,
      content: params.content ?? null,
      referrer: params.referrer ?? null,
      landing_page: params.landingPage ?? null,
    });
    if (error) throw error;
  },

  async publishOutbox(params: {
    brandId: string;
    siteId?: string | null;
    eventType: string;
    entityType?: string | null;
    entityId?: string | null;
    payload?: Record<string, unknown>;
    idempotencyKey?: string | null;
  }) {
    const db = await admin();
    const { error } = await db
      .from("integration_outbox_events")
      .upsert(
        {
          brand_id: params.brandId,
          site_id: params.siteId ?? null,
          event_type: params.eventType,
          entity_type: params.entityType ?? null,
          entity_id: params.entityId ?? null,
          payload: params.payload ?? {},
          idempotency_key: params.idempotencyKey ?? null,
        },
        { onConflict: "idempotency_key", ignoreDuplicates: true },
      );
    if (error) throw error;
  },

  async audit(params: {
    actorUserId?: string | null;
    brandId?: string | null;
    companyId?: string | null;
    eventType: string;
    entityType?: string | null;
    entityId?: string | null;
    metadata?: Record<string, unknown>;
  }) {
    const db = await admin();
    const { error } = await db.from("audit_events").insert({
      actor_user_id: params.actorUserId ?? null,
      brand_id: params.brandId ?? null,
      company_id: params.companyId ?? null,
      event_type: params.eventType,
      entity_type: params.entityType ?? null,
      entity_id: params.entityId ?? null,
      metadata: params.metadata ?? {},
    });
    if (error) throw error;
  },

  async assignRole(userId: string, role: string, scopeType: string, scopeId: string | null) {
    const db = await admin();
    const { error } = await db
      .from("role_assignments")
      .upsert({ user_id: userId, role, scope_type: scopeType, scope_id: scopeId }, { onConflict: "user_id,role,scope_type,scope_id", ignoreDuplicates: true });
    if (error) throw error;
  },
};
