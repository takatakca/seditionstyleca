
-- =========================================================
-- TAKATAK MASTER CUSTOMER PLATFORM
-- =========================================================

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- ---------- role model ----------
CREATE TYPE public.app_role AS ENUM (
  'platform_super_admin','platform_admin','platform_marketing_admin','platform_crm_admin',
  'platform_support','platform_auditor',
  'brand_owner','brand_admin','brand_manager','content_editor','store_manager',
  'tour_manager','marketing_manager','support_agent','ticket_scanner',
  'customer'
);

CREATE TYPE public.scope_type AS ENUM ('platform','company','brand','site');

CREATE TABLE public.role_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role public.app_role NOT NULL,
  scope_type public.scope_type NOT NULL DEFAULT 'platform',
  scope_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid,
  UNIQUE (user_id, role, scope_type, scope_id)
);
GRANT SELECT ON public.role_assignments TO authenticated;
GRANT ALL ON public.role_assignments TO service_role;
ALTER TABLE public.role_assignments ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role, _scope_type public.scope_type, _scope_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.role_assignments ra
    WHERE ra.user_id = _user_id AND ra.role = _role
      AND ra.scope_type = _scope_type
      AND (ra.scope_id IS NOT DISTINCT FROM _scope_id));
$$;

-- any platform-scoped role at all
CREATE OR REPLACE FUNCTION public.is_platform_staff(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.role_assignments ra
    WHERE ra.user_id = _user_id AND ra.scope_type = 'platform'
      AND ra.role IN ('platform_super_admin','platform_admin','platform_marketing_admin',
                      'platform_crm_admin','platform_support','platform_auditor'));
$$;

CREATE OR REPLACE FUNCTION public.has_any_platform_role(_user_id uuid, _roles public.app_role[])
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.role_assignments ra
    WHERE ra.user_id = _user_id AND ra.scope_type = 'platform' AND ra.role = ANY(_roles));
$$;

-- brand staff: brand-scoped role, or platform admin override
CREATE OR REPLACE FUNCTION public.has_brand_access(_user_id uuid, _brand_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_any_platform_role(_user_id, ARRAY['platform_super_admin','platform_admin']::public.app_role[])
      OR EXISTS (SELECT 1 FROM public.role_assignments ra
                 WHERE ra.user_id = _user_id AND ra.scope_type = 'brand' AND ra.scope_id = _brand_id);
$$;

CREATE OR REPLACE FUNCTION public.has_any_brand_role(_user_id uuid, _brand_id uuid, _roles public.app_role[])
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_any_platform_role(_user_id, ARRAY['platform_super_admin','platform_admin']::public.app_role[])
      OR EXISTS (SELECT 1 FROM public.role_assignments ra
                 WHERE ra.user_id = _user_id AND ra.scope_type = 'brand'
                   AND ra.scope_id = _brand_id AND ra.role = ANY(_roles));
$$;

CREATE POLICY "own role assignments readable" ON public.role_assignments
  FOR SELECT TO authenticated USING (user_id = auth.uid() OR public.is_platform_staff(auth.uid()));

-- ---------- companies / brands / sites ----------
CREATE TABLE public.companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  legal_name text,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.brands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  vertical text NOT NULL,
  ownership_type text NOT NULL DEFAULT 'takatak_operated',
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.brand_sites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  name text NOT NULL,
  domain text,
  environment text NOT NULL DEFAULT 'production',
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.companies, public.brands, public.brand_sites TO anon, authenticated;
GRANT ALL ON public.companies, public.brands, public.brand_sites TO service_role;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brand_sites ENABLE ROW LEVEL SECURITY;
CREATE POLICY "brands are public directory" ON public.brands FOR SELECT USING (status = 'active');
CREATE POLICY "companies readable by platform staff" ON public.companies
  FOR SELECT TO authenticated USING (public.is_platform_staff(auth.uid()));
CREATE POLICY "sites readable by brand staff" ON public.brand_sites
  FOR SELECT TO authenticated USING (public.has_brand_access(auth.uid(), brand_id));

-- ---------- master person ----------
CREATE TABLE public.master_people (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name text,
  first_name text,
  last_name text,
  preferred_language text,
  country_code text,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz
);

CREATE TABLE public.platform_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id uuid NOT NULL UNIQUE,
  master_person_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'active',
  preferred_language text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_login_at timestamptz
);

CREATE OR REPLACE FUNCTION public.current_master_person_id()
RETURNS uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT pu.master_person_id FROM public.platform_users pu WHERE pu.auth_user_id = auth.uid();
$$;

CREATE TABLE public.person_contact_points (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  master_person_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('email','phone')),
  value_normalized text NOT NULL,
  value_display text NOT NULL,
  is_primary boolean NOT NULL DEFAULT false,
  is_verified boolean NOT NULL DEFAULT false,
  verification_source text,
  verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (master_person_id, type, value_normalized)
);
CREATE INDEX idx_contact_points_normalized ON public.person_contact_points(type, value_normalized);

CREATE TABLE public.identity_keys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  master_person_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  identity_type text NOT NULL CHECK (identity_type IN ('verified_email','verified_phone','auth_subject','external_customer_identifier')),
  normalized_value text NOT NULL,
  verification_status text NOT NULL DEFAULT 'verified',
  source_system text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (identity_type, normalized_value)
);

GRANT SELECT ON public.master_people, public.platform_users, public.person_contact_points TO authenticated;
GRANT ALL ON public.master_people, public.platform_users, public.person_contact_points, public.identity_keys TO service_role;
ALTER TABLE public.master_people ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.platform_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.person_contact_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.identity_keys ENABLE ROW LEVEL SECURITY;

CREATE POLICY "person self or platform" ON public.master_people FOR SELECT TO authenticated
  USING (id = public.current_master_person_id() OR public.is_platform_staff(auth.uid()));
CREATE POLICY "platform user self or platform" ON public.platform_users FOR SELECT TO authenticated
  USING (auth_user_id = auth.uid() OR public.is_platform_staff(auth.uid()));
CREATE POLICY "contact points self or platform" ON public.person_contact_points FOR SELECT TO authenticated
  USING (master_person_id = public.current_master_person_id() OR public.is_platform_staff(auth.uid()));
-- identity_keys: service role only (no authenticated grant)

-- ---------- customer <-> brand ----------
CREATE TABLE public.customer_brand_relationships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  master_person_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  relationship_type text NOT NULL DEFAULT 'customer',
  status text NOT NULL DEFAULT 'active',
  customer_since timestamptz NOT NULL DEFAULT now(),
  last_activity_at timestamptz,
  first_source text,
  last_source text,
  brand_customer_number text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (master_person_id, brand_id)
);

CREATE TABLE public.brand_customer_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  relationship_id uuid NOT NULL UNIQUE REFERENCES public.customer_brand_relationships(id) ON DELETE CASCADE,
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  master_person_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  preferred_name text,
  customer_status text NOT NULL DEFAULT 'active',
  vip_status text,
  brand_tags jsonb NOT NULL DEFAULT '[]'::jsonb,
  brand_notes text,
  last_activity_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.customer_brand_relationships, public.brand_customer_profiles TO authenticated;
GRANT ALL ON public.customer_brand_relationships, public.brand_customer_profiles TO service_role;
ALTER TABLE public.customer_brand_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brand_customer_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "relationship self, brand staff or platform" ON public.customer_brand_relationships
  FOR SELECT TO authenticated USING (
    master_person_id = public.current_master_person_id()
    OR public.has_any_brand_role(auth.uid(), brand_id, ARRAY['brand_owner','brand_admin','brand_manager','store_manager','tour_manager','marketing_manager','support_agent']::public.app_role[])
    OR public.has_any_platform_role(auth.uid(), ARRAY['platform_super_admin','platform_admin','platform_crm_admin','platform_marketing_admin','platform_support','platform_auditor']::public.app_role[])
  );
CREATE POLICY "brand profile brand staff or platform" ON public.brand_customer_profiles
  FOR SELECT TO authenticated USING (
    public.has_any_brand_role(auth.uid(), brand_id, ARRAY['brand_owner','brand_admin','brand_manager','store_manager','tour_manager','marketing_manager','support_agent']::public.app_role[])
    OR public.has_any_platform_role(auth.uid(), ARRAY['platform_super_admin','platform_admin','platform_crm_admin','platform_support','platform_auditor']::public.app_role[])
  );
CREATE POLICY "brand profile brand staff write" ON public.brand_customer_profiles
  FOR UPDATE TO authenticated USING (
    public.has_any_brand_role(auth.uid(), brand_id, ARRAY['brand_owner','brand_admin','brand_manager','support_agent']::public.app_role[])
  ) WITH CHECK (
    public.has_any_brand_role(auth.uid(), brand_id, ARRAY['brand_owner','brand_admin','brand_manager','support_agent']::public.app_role[])
  );

-- ---------- customer 360 activity ----------
CREATE TABLE public.customer_activity_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  master_person_id uuid REFERENCES public.master_people(id) ON DELETE CASCADE,
  anonymous_session_id text,
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  site_id uuid REFERENCES public.brand_sites(id) ON DELETE SET NULL,
  event_type text NOT NULL,
  entity_type text,
  entity_id text,
  source text,
  channel text,
  campaign_id uuid,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  occurred_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_activity_person ON public.customer_activity_events(master_person_id, occurred_at DESC);
CREATE INDEX idx_activity_brand ON public.customer_activity_events(brand_id, occurred_at DESC);
GRANT SELECT ON public.customer_activity_events TO authenticated;
GRANT ALL ON public.customer_activity_events TO service_role;
ALTER TABLE public.customer_activity_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "activity self, brand staff or platform" ON public.customer_activity_events
  FOR SELECT TO authenticated USING (
    master_person_id = public.current_master_person_id()
    OR public.has_any_brand_role(auth.uid(), brand_id, ARRAY['brand_owner','brand_admin','brand_manager','marketing_manager','support_agent']::public.app_role[])
    OR public.has_any_platform_role(auth.uid(), ARRAY['platform_super_admin','platform_admin','platform_crm_admin','platform_marketing_admin','platform_support','platform_auditor']::public.app_role[])
  );

-- ---------- marketing ----------
CREATE TABLE public.marketing_audiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  scope_type public.scope_type NOT NULL DEFAULT 'brand',
  scope_id uuid,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.audience_memberships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  audience_id uuid NOT NULL REFERENCES public.marketing_audiences(id) ON DELETE CASCADE,
  master_person_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  source text,
  added_at timestamptz NOT NULL DEFAULT now(),
  removed_at timestamptz,
  UNIQUE (audience_id, master_person_id)
);
CREATE TABLE public.consent_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  master_person_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  company_id uuid REFERENCES public.companies(id) ON DELETE SET NULL,
  brand_id uuid REFERENCES public.brands(id) ON DELETE SET NULL,
  site_id uuid REFERENCES public.brand_sites(id) ON DELETE SET NULL,
  scope text NOT NULL CHECK (scope IN ('brand','company','takatak_ecosystem')),
  purpose text NOT NULL,
  channel text NOT NULL CHECK (channel IN ('email','sms','push')),
  status text NOT NULL CHECK (status IN ('granted','withdrawn','unknown')),
  source text,
  policy_version text,
  captured_at timestamptz NOT NULL DEFAULT now(),
  withdrawn_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_consent_person ON public.consent_records(master_person_id, scope, purpose, channel, captured_at DESC);

CREATE TABLE public.communication_suppressions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  master_person_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  channel text NOT NULL CHECK (channel IN ('email','sms','push')),
  scope_type public.scope_type NOT NULL DEFAULT 'platform',
  scope_id uuid,
  reason text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz
);

CREATE TABLE public.marketing_touchpoints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  master_person_id uuid REFERENCES public.master_people(id) ON DELETE CASCADE,
  anonymous_session_id text,
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  site_id uuid REFERENCES public.brand_sites(id) ON DELETE SET NULL,
  campaign_id uuid,
  source text NOT NULL,
  medium text,
  content text,
  referrer text,
  landing_page text,
  occurred_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.marketing_campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  brand_id uuid REFERENCES public.brands(id) ON DELETE SET NULL,
  name text NOT NULL,
  campaign_type text NOT NULL DEFAULT 'lifecycle',
  status text NOT NULL DEFAULT 'draft',
  audience_id uuid REFERENCES public.marketing_audiences(id) ON DELETE SET NULL,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.consent_records, public.communication_suppressions, public.marketing_audiences, public.audience_memberships TO authenticated;
GRANT ALL ON public.marketing_audiences, public.audience_memberships, public.consent_records,
             public.communication_suppressions, public.marketing_touchpoints, public.marketing_campaigns TO service_role;
ALTER TABLE public.marketing_audiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audience_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consent_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communication_suppressions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketing_touchpoints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketing_campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "audiences marketing roles" ON public.marketing_audiences FOR SELECT TO authenticated
  USING (public.has_any_platform_role(auth.uid(), ARRAY['platform_super_admin','platform_admin','platform_marketing_admin','platform_crm_admin','platform_auditor']::public.app_role[])
      OR (scope_type = 'brand' AND scope_id IS NOT NULL AND public.has_any_brand_role(auth.uid(), scope_id, ARRAY['brand_owner','brand_admin','marketing_manager']::public.app_role[])));
CREATE POLICY "audience membership marketing roles" ON public.audience_memberships FOR SELECT TO authenticated
  USING (master_person_id = public.current_master_person_id()
      OR public.has_any_platform_role(auth.uid(), ARRAY['platform_super_admin','platform_admin','platform_marketing_admin','platform_crm_admin','platform_auditor']::public.app_role[]));
CREATE POLICY "consent self or privileged" ON public.consent_records FOR SELECT TO authenticated
  USING (master_person_id = public.current_master_person_id()
      OR public.has_any_platform_role(auth.uid(), ARRAY['platform_super_admin','platform_admin','platform_marketing_admin','platform_crm_admin','platform_auditor']::public.app_role[])
      OR (brand_id IS NOT NULL AND public.has_any_brand_role(auth.uid(), brand_id, ARRAY['brand_owner','brand_admin','marketing_manager']::public.app_role[])));
CREATE POLICY "suppression self or privileged" ON public.communication_suppressions FOR SELECT TO authenticated
  USING (master_person_id = public.current_master_person_id()
      OR public.has_any_platform_role(auth.uid(), ARRAY['platform_super_admin','platform_admin','platform_marketing_admin','platform_crm_admin','platform_auditor']::public.app_role[]));
-- touchpoints & campaigns: service role only for now

-- ---------- identity merge governance ----------
CREATE TABLE public.identity_merge_candidates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  person_a_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  person_b_id uuid NOT NULL REFERENCES public.master_people(id) ON DELETE CASCADE,
  reason text NOT NULL,
  confidence numeric NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by uuid
);
CREATE TABLE public.identity_merge_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_person_id uuid NOT NULL,
  destination_person_id uuid NOT NULL,
  actor_user_id uuid,
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.identity_merge_candidates, public.identity_merge_log TO service_role;
ALTER TABLE public.identity_merge_candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.identity_merge_log ENABLE ROW LEVEL SECURITY;

-- ---------- audit + outbox ----------
CREATE TABLE public.audit_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id uuid,
  company_id uuid,
  brand_id uuid,
  event_type text NOT NULL,
  entity_type text,
  entity_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.integration_outbox_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid REFERENCES public.brands(id) ON DELETE CASCADE,
  site_id uuid REFERENCES public.brand_sites(id) ON DELETE SET NULL,
  event_type text NOT NULL,
  entity_type text,
  entity_id text,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  idempotency_key text UNIQUE,
  status text NOT NULL DEFAULT 'pending',
  attempt_count integer NOT NULL DEFAULT 0,
  last_attempt_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  processed_at timestamptz
);
GRANT SELECT ON public.audit_events TO authenticated;
GRANT ALL ON public.audit_events, public.integration_outbox_events TO service_role;
ALTER TABLE public.audit_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.integration_outbox_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "audit readable by platform auditors" ON public.audit_events FOR SELECT TO authenticated
  USING (public.has_any_platform_role(auth.uid(), ARRAY['platform_super_admin','platform_admin','platform_auditor']::public.app_role[]));

-- ---------- updated_at triggers ----------
CREATE TRIGGER t_companies_updated BEFORE UPDATE ON public.companies FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_brands_updated BEFORE UPDATE ON public.brands FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_brand_sites_updated BEFORE UPDATE ON public.brand_sites FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_master_people_updated BEFORE UPDATE ON public.master_people FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_platform_users_updated BEFORE UPDATE ON public.platform_users FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_contact_points_updated BEFORE UPDATE ON public.person_contact_points FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_identity_keys_updated BEFORE UPDATE ON public.identity_keys FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_rel_updated BEFORE UPDATE ON public.customer_brand_relationships FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_bcp_updated BEFORE UPDATE ON public.brand_customer_profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_audiences_updated BEFORE UPDATE ON public.marketing_audiences FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER t_campaigns_updated BEFORE UPDATE ON public.marketing_campaigns FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------- seed the platform ----------
INSERT INTO public.companies (name, legal_name) VALUES ('TAKATAK', 'TAKATAK');
INSERT INTO public.brands (company_id, name, slug, vertical, ownership_type)
  SELECT id, 'SEDITION MUSIC', 'sedition-music', 'music_entertainment', 'takatak_operated' FROM public.companies WHERE name = 'TAKATAK';
INSERT INTO public.brand_sites (brand_id, name, domain, environment)
  SELECT id, 'SEDITION MUSIC — web', 'seditionstyle.lovable.app', 'production' FROM public.brands WHERE slug = 'sedition-music';
