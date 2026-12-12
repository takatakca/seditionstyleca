-- SEDITION MUSIC BANDIDO signup: atomic identity, consent, subscription and audit capture.
-- Apply after the identity and content migrations; callable only by service_role.
CREATE TABLE public.bandido_signup_requests (
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  request_id uuid NOT NULL,
  subscription_id uuid NOT NULL REFERENCES public.newsletter_subscriptions(id) ON DELETE CASCADE,
  lang text NOT NULL CHECK (lang IN ('fr','en','es')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (brand_id, request_id)
);
ALTER TABLE public.bandido_signup_requests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.bandido_signup_requests FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA public TO service_role;
GRANT SELECT, INSERT ON public.bandido_signup_requests TO service_role;

CREATE FUNCTION public.bandido_signup_atomic(
  p_request_id uuid, p_email text, p_lang text, p_consent boolean
) RETURNS jsonb
LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
DECLARE
  v_email text := lower(btrim(p_email));
  v_brand uuid;
  v_company uuid;
  v_site uuid;
  v_person uuid;
  v_relationship uuid;
  v_subscription uuid;
  v_existing_person uuid;
  v_status text;
  v_old_email text;
  v_old_lang text;
  v_candidates uuid[];
BEGIN
  IF p_request_id IS NULL OR p_consent IS DISTINCT FROM true
      OR v_email IS NULL OR length(v_email) > 254
      OR v_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
      OR p_lang IS NULL OR p_lang NOT IN ('fr','en','es') THEN
    RAISE EXCEPTION 'Invalid signup input' USING ERRCODE = '22023';
  END IF;
  SELECT id, company_id INTO STRICT v_brand, v_company
    FROM public.brands WHERE slug = 'sedition-music' AND status = 'active';
  -- Request lock first; then brand/email lock. All candidate callers share ordering.
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('bandido:req:' || v_brand::text || ':' || p_request_id::text, 0));
  SELECT n.email_normalized, r.lang INTO v_old_email, v_old_lang
    FROM public.bandido_signup_requests r
    JOIN public.newsletter_subscriptions n ON n.id = r.subscription_id
    WHERE r.brand_id = v_brand AND r.request_id = p_request_id;
  IF FOUND THEN
    IF v_old_email IS DISTINCT FROM v_email OR v_old_lang IS DISTINCT FROM p_lang THEN
      RAISE EXCEPTION 'Request key already used with different input' USING ERRCODE = '22023';
    END IF;
    -- A retry acknowledges the historical request, never re-grants consent.
    RETURN jsonb_build_object('ok', true, 'replayed', true);
  END IF;
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('bandido:email:' || v_brand::text || ':' || v_email, 0));
  SELECT id INTO v_site FROM public.brand_sites
    WHERE brand_id = v_brand AND environment = 'production' AND status = 'active'
    ORDER BY (domain = 'seditionstyle.ca') DESC NULLS LAST, id
    LIMIT 1;
  IF v_site IS NULL THEN
    RAISE EXCEPTION 'Active production site mapping requires review' USING ERRCODE = 'P0001';
  END IF;
  SELECT id, master_person_id, status INTO v_subscription, v_existing_person, v_status
    FROM public.newsletter_subscriptions
    WHERE brand_id = v_brand AND email_normalized = v_email FOR UPDATE;
  IF FOUND THEN
    IF v_status IS DISTINCT FROM 'subscribed' OR v_existing_person IS NULL THEN
      RAISE EXCEPTION 'Existing subscription requires review' USING ERRCODE = 'P0001';
    END IF;
    v_person := v_existing_person;
  ELSE
    -- Reuse only a verified email contact point in an active relationship for this brand.
    SELECT array_agg(DISTINCT cp.master_person_id) INTO v_candidates
      FROM public.person_contact_points cp
      JOIN public.customer_brand_relationships r ON r.master_person_id = cp.master_person_id
      WHERE cp.type = 'email' AND cp.value_normalized = v_email AND cp.is_verified = true
        AND r.brand_id = v_brand AND r.status = 'active';
    IF cardinality(v_candidates) > 1 THEN
      RAISE EXCEPTION 'Ambiguous identity' USING ERRCODE = 'P0001';
    END IF;
    v_person := v_candidates[1];
    IF v_person IS NULL THEN
      INSERT INTO public.master_people(preferred_language, last_seen_at)
        VALUES (p_lang, now()) RETURNING id INTO v_person;
    END IF;
  END IF;
  -- Conservative policy: do not bypass active suppressions or recorded withdrawals.
  IF EXISTS (
    SELECT 1 FROM public.communication_suppressions s
    WHERE s.master_person_id = v_person AND s.channel = 'email'
      AND (s.expires_at IS NULL OR s.expires_at > now())
      AND (s.scope_type = 'platform' OR (s.scope_type = 'company' AND s.scope_id = v_company)
        OR (s.scope_type = 'brand' AND s.scope_id = v_brand)
        OR (s.scope_type = 'site' AND s.scope_id = v_site))
  ) OR EXISTS (
    SELECT 1 FROM public.consent_records c
    WHERE c.master_person_id = v_person AND c.channel = 'email' AND c.status = 'withdrawn'
      AND ((c.scope = 'brand' AND c.brand_id = v_brand)
        OR (c.scope = 'company' AND c.company_id = v_company)
        OR c.scope = 'takatak_ecosystem')
  ) THEN
    RAISE EXCEPTION 'Consent requires review' USING ERRCODE = 'P0001';
  END IF;
  INSERT INTO public.person_contact_points(master_person_id,type,value_normalized,value_display,is_verified)
    VALUES(v_person,'email',v_email,v_email,false)
    ON CONFLICT(master_person_id,type,value_normalized) DO NOTHING;
  INSERT INTO public.customer_brand_relationships(master_person_id,brand_id,relationship_type,first_source,last_source,last_activity_at)
    VALUES(v_person,v_brand,'fan','bandido_popup','bandido_popup',now())
    ON CONFLICT(master_person_id,brand_id) DO UPDATE SET last_source = EXCLUDED.last_source, last_activity_at = EXCLUDED.last_activity_at
    RETURNING id INTO v_relationship;
  INSERT INTO public.brand_customer_profiles(relationship_id,brand_id,master_person_id,last_activity_at)
    VALUES(v_relationship,v_brand,v_person,now())
    ON CONFLICT(relationship_id) DO UPDATE SET last_activity_at = EXCLUDED.last_activity_at;
  INSERT INTO public.consent_records(master_person_id,company_id,brand_id,site_id,scope,purpose,channel,status,source)
    VALUES(v_person,v_company,v_brand,v_site,'brand','bandido_release_email','email','granted','bandido_popup');
  -- Do not overwrite an existing subscriber's identity or silently resubscribe.
  IF v_subscription IS NULL THEN
    INSERT INTO public.newsletter_subscriptions(brand_id,master_person_id,email_normalized,status,source)
      VALUES(v_brand,v_person,v_email,'subscribed','bandido_popup') RETURNING id INTO v_subscription;
  END IF;
  INSERT INTO public.customer_activity_events(master_person_id,brand_id,site_id,event_type,source,channel,metadata)
    VALUES(v_person,v_brand,v_site,'bandido_signup','bandido_popup','web',jsonb_build_object('lang',p_lang,'release','bandido_2026-12-15'));
  INSERT INTO public.marketing_touchpoints(master_person_id,brand_id,site_id,source,medium,content,landing_page)
    VALUES(v_person,v_brand,v_site,'bandido_popup','popup','bandido_launch_2026-12-15','/');
  INSERT INTO public.bandido_signup_requests(brand_id,request_id,subscription_id,lang)
    VALUES(v_brand,p_request_id,v_subscription,p_lang);
  RETURN jsonb_build_object('ok', true, 'replayed', false);
END;
$$;
REVOKE ALL ON FUNCTION public.bandido_signup_atomic(uuid,text,text,boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bandido_signup_atomic(uuid,text,text,boolean) TO service_role;

COMMENT ON TABLE public.bandido_signup_requests IS 'Idempotency receipts for successful BANDIDO release signup requests; no raw email is stored here.';
COMMENT ON FUNCTION public.bandido_signup_atomic(uuid,text,text,boolean) IS 'Atomically records a BANDIDO release signup, brand-scoped consent, identity and audit rows; service_role only.';
