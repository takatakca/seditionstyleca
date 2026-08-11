# TAKATAK Master Customer Architecture

TAKATAK is the parent platform. SEDITION MUSIC is one brand operated inside it.
TAKATAK owns the central identity, CRM, activity, consent and marketing intelligence
layer. Brands do not own isolated customer databases — they own *views* of the same
master customer.

```text
                 TAKATAK (company)
              MASTER CUSTOMER PLATFORM
                        |
                   master_people
                        |
      +-----------------+-----------------+
      |                 |                 |
  SEDITION           BRAND B           BRAND C
  relationship       relationship      relationship
```

## Core tables

| Table | Purpose |
| --- | --- |
| `companies` / `brands` / `brand_sites` | TAKATAK parent, its brands (SEDITION MUSIC, vertical `music_entertainment`, `takatak_operated`) and their web properties. |
| `master_people` | Source of truth for a human. Email is **not** the primary key. |
| `person_contact_points` | Emails/phones (normalized + display), verification state. |
| `identity_keys` | Deterministic resolution keys: `auth_subject`, `verified_email`, `verified_phone`, `external_customer_identifier`. Unique per (type, value). |
| `platform_users` | Login ↔ master person. Credentials stay with the auth provider. |
| `customer_brand_relationships` | One canonical relationship per (person, brand). |
| `brand_customer_profiles` | Brand-private CRM data: tags, notes, VIP, status. |
| `customer_activity_events` | The central Customer 360 timeline (person or anonymous session). |
| `marketing_audiences` / `audience_memberships` | Segment definitions (brand- or platform-scoped) and membership. |
| `consent_records` | Append-only, scope-explicit consent. |
| `communication_suppressions` | Unsubscribes, bounces, complaints, admin suppression. |
| `marketing_touchpoints` | Attribution, including pre-identity anonymous sessions. |
| `marketing_campaigns` | Campaign foundation only — nothing is sent. |
| `identity_merge_candidates` / `identity_merge_log` | Reviewable, auditable merges. No silent merging. |
| `role_assignments` | Scoped roles (`platform` / `company` / `brand` / `site`). No `is_admin` flag. |
| `audit_events` | Identity merges, role changes, consent, notes, exports. |
| `integration_outbox_events` | Reliable publish of brand events to TAKATAK Core (idempotency key + status). |

## Identity resolution

Deterministic only, in priority order:

1. authenticated TAKATAK account (`auth_subject`)
2. verified email
3. verified phone
4. explicit account linkage

Weak signals (same IP, similar name/address, behaviour) never merge people; they
create rows in `identity_merge_candidates`. When two known people share a
deterministic signal, the service records a candidate rather than merging.

All identity work goes through `TakatakIdentityService`
(`src/lib/takatak/identity.server.ts`): `resolvePerson`, `createPerson`,
`ensurePlatformUser`, `ensureBrandRelationship`, `getMasterPerson`,
`getBrandCustomerView`, `recordActivity`, `recordConsent`,
`recordMarketingTouchpoint`, `publishOutbox`, `audit`, `assignRole`.
Application/UI code must never write identity tables directly.

## Consent model

Central ownership of the database and permission to market are **separate**.

- `scope = 'brand'` — e.g. SEDITION newsletter, SEDITION tour alerts.
- `scope = 'company'` — company-level programme.
- `scope = 'takatak_ecosystem'` — TAKATAK family-of-brands marketing.

A brand consent is **never** upgraded into an ecosystem consent, and vice versa.
Ecosystem marketing requires its own captured record. Records are append-only:
withdrawal is a new row with `status = 'withdrawn'`. Any activation must check
`communication_suppressions` first.

## Role boundaries

- Platform: `platform_super_admin`, `platform_admin`, `platform_marketing_admin`,
  `platform_crm_admin`, `platform_support`, `platform_auditor`.
- Brand: `brand_owner`, `brand_admin`, `brand_manager`, `content_editor`,
  `store_manager`, `tour_manager`, `marketing_manager`, `support_agent`,
  `ticket_scanner`.
- Customer: `customer`.

Central ownership does not mean open employee access. RLS derives access from
`role_assignments` through security-definer helpers: `has_role`,
`is_platform_staff`, `has_any_platform_role`, `has_brand_access`,
`has_any_brand_role`, `can_edit_brand_content`, `current_master_person_id`.
A SEDITION role cannot reach another brand's rows by changing an id, and a
content editor gets no CRM access.

## Brand views vs platform knowledge

- SEDITION admin sees the SEDITION projection: relationship, tickets, orders,
  membership, donations, activity, notes — keyed internally by `master_person_id`.
- The cross-brand Customer 360 (`/customers`, `/customers/:masterPersonId`,
  `/audiences`, `/campaigns`, `/identity-resolution`, `/companies`, `/brands`)
  belongs to the TAKATAK platform, not to SEDITION admin.
- Same data, different authorized projections — not separate databases.

## Future centralization

SEDITION currently shares the Cloud environment during development. The
architecture assumes TAKATAK Core later becomes a central API + identity
database + CRM + event ingestion service. SEDITION then integrates through the
TAKATAK API and the `integration_outbox_events` stream
(`customer.created`, `newsletter.subscribed`, `contact.created`,
`streaming.clicked`, `order.completed`, `ticket.purchased`, …) rather than
permanent direct cross-database coupling.

## Data honesty

No fabricated customers, analytics, tour dates, prices, donation totals or
biography copy. Zero means zero; unknown stays empty until an operator enters it.
