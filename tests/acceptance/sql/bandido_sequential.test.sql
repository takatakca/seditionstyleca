\set ON_ERROR_STOP on
-- Run ONLY on a newly initialized disposable PostgreSQL database.
-- The actual schema migrations and BANDIDO production migration must be installed.
BEGIN;
DO $$
BEGIN
 IF (SELECT count(*) FROM public.brands WHERE slug = 'sedition-music') <> 1
    OR EXISTS (SELECT 1 FROM public.master_people)
    OR EXISTS (SELECT 1 FROM public.newsletter_subscriptions)
    OR EXISTS (SELECT 1 FROM public.bandido_signup_requests) THEN
  RAISE EXCEPTION 'Expected disposable schema with seeded brand and no customers';
 END IF;
END $$;
INSERT INTO public.brand_sites(brand_id,name,domain)
 SELECT id,'Synthetic','seditionstyle.ca' FROM public.brands WHERE slug='sedition-music';
CREATE FUNCTION public.bandido_test_assert_true(p boolean, msg text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN IF p IS DISTINCT FROM true THEN RAISE EXCEPTION 'FAIL: %',msg; END IF; END $$;
REVOKE ALL ON FUNCTION public.bandido_test_assert_true(boolean,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.bandido_test_assert_true(boolean,text) TO service_role, authenticated;

-- 1: successful normalized signup, exact brand consent and site mapping.
SET LOCAL ROLE service_role;
SELECT public.bandido_test_assert_true(public.bandido_signup_atomic('30000000-0000-4000-8000-000000000001','  Example@invalid.test ','fr',true) = '{"ok":true,"replayed":false}'::jsonb,'first result');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions WHERE email_normalized='example@invalid.test'),'subscription');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.person_contact_points WHERE value_normalized='example@invalid.test' AND NOT is_verified),'unverified contact');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.master_people),'person');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.customer_brand_relationships),'relationship');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.consent_records WHERE scope='brand' AND purpose='bandido_release_email' AND channel='email' AND status='granted'),'consent');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.consent_records c JOIN public.brand_sites s ON s.id=c.site_id WHERE c.purpose='bandido_release_email' AND s.domain='seditionstyle.ca'),'production site mapped');
\echo PASS scenario 1

-- 2: invalid input and absent consent make no writes.
DO $$ BEGIN
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000002','invalid','fr',true);
  RAISE EXCEPTION 'invalid input accepted';
 EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000002','other@invalid.test','fr',false);
  RAISE EXCEPTION 'missing consent accepted';
 EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
END $$;
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.master_people),'no invalid person');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.bandido_signup_requests),'no invalid receipt');
\echo PASS scenario 2

-- 3: inject a failure at each mandatory write, executing the RPC as service_role.
RESET ROLE;
CREATE FUNCTION public.bandido_fixture_fail_write() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
 IF current_setting('bandido.test_fail_table', true) = TG_TABLE_NAME THEN
   RAISE EXCEPTION 'injected fixture failure' USING ERRCODE='P1234';
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.bandido_fixture_fail_write() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bandido_fixture_fail_write() TO service_role;
DO $$
DECLARE t text;
BEGIN
 FOREACH t IN ARRAY ARRAY['master_people','person_contact_points','customer_brand_relationships','brand_customer_profiles','consent_records','newsletter_subscriptions','customer_activity_events','marketing_touchpoints','bandido_signup_requests'] LOOP
  EXECUTE format('CREATE TRIGGER fixture_fail BEFORE INSERT ON public.%I FOR EACH ROW EXECUTE FUNCTION public.bandido_fixture_fail_write()',t);
 END LOOP;
END $$;
SET LOCAL ROLE service_role;
DO $$
DECLARE t text;
BEGIN
 FOREACH t IN ARRAY ARRAY['master_people','person_contact_points','customer_brand_relationships','brand_customer_profiles','consent_records','newsletter_subscriptions','customer_activity_events','marketing_touchpoints','bandido_signup_requests'] LOOP
  PERFORM set_config('bandido.test_fail_table',t,true);
  BEGIN
   PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000003','rollback@invalid.test','en',true);
   RAISE EXCEPTION 'write unexpectedly succeeded at %',t;
  EXCEPTION WHEN SQLSTATE 'P1234' THEN NULL; END;
  PERFORM public.bandido_test_assert_true((SELECT count(*)=1 FROM public.master_people),'rollback people '||t);
  PERFORM public.bandido_test_assert_true((SELECT count(*)=1 FROM public.person_contact_points),'rollback contacts '||t);
  PERFORM public.bandido_test_assert_true((SELECT count(*)=1 FROM public.customer_brand_relationships),'rollback relationships '||t);
  PERFORM public.bandido_test_assert_true((SELECT count(*)=1 FROM public.brand_customer_profiles),'rollback profiles '||t);
  PERFORM public.bandido_test_assert_true((SELECT count(*)=1 FROM public.consent_records),'rollback consent '||t);
  PERFORM public.bandido_test_assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions),'rollback subscription '||t);
  PERFORM public.bandido_test_assert_true((SELECT count(*)=1 FROM public.customer_activity_events),'rollback activity '||t);
  PERFORM public.bandido_test_assert_true((SELECT count(*)=1 FROM public.marketing_touchpoints),'rollback touchpoint '||t);
  PERFORM public.bandido_test_assert_true((SELECT count(*)=1 FROM public.bandido_signup_requests),'rollback receipt '||t);
 END LOOP;
END $$;
RESET ROLE;
DO $$
DECLARE t text;
BEGIN
 FOREACH t IN ARRAY ARRAY['master_people','person_contact_points','customer_brand_relationships','brand_customer_profiles','consent_records','newsletter_subscriptions','customer_activity_events','marketing_touchpoints','bandido_signup_requests'] LOOP
  EXECUTE format('DROP TRIGGER fixture_fail ON public.%I',t);
 END LOOP;
END $$;
DROP FUNCTION public.bandido_fixture_fail_write();
\echo PASS scenario 3

-- 4: identical key replay, changed payload denied, distinct key records a distinct consent event.
SET LOCAL ROLE service_role;
SELECT public.bandido_test_assert_true(public.bandido_signup_atomic('30000000-0000-4000-8000-000000000001','example@invalid.test','fr',true) = '{"ok":true,"replayed":true}'::jsonb,'replay');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.consent_records),'no duplicate consent');
DO $$ BEGIN
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000001','different@invalid.test','fr',true);
  RAISE EXCEPTION 'key mismatch accepted';
 EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
END $$;
SELECT public.bandido_test_assert_true(public.bandido_signup_atomic('30000000-0000-4000-8000-000000000004','example@invalid.test','fr',true) = '{"ok":true,"replayed":false}'::jsonb,'fresh request');
SELECT public.bandido_test_assert_true((SELECT count(*)=2 FROM public.consent_records),'distinct consent events');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions),'unique subscription');
\echo PASS scenario 4

-- 7: stale replay never re-grants after withdrawal; site/company/ecosystem suppressions block fresh requests.
INSERT INTO public.consent_records(master_person_id,brand_id,scope,purpose,channel,status,withdrawn_at)
 SELECT master_person_id,brand_id,'brand','bandido_release_email','email','withdrawn',now() FROM public.newsletter_subscriptions WHERE email_normalized='example@invalid.test';
UPDATE public.newsletter_subscriptions SET status='unsubscribed' WHERE email_normalized='example@invalid.test';
SELECT public.bandido_test_assert_true(public.bandido_signup_atomic('30000000-0000-4000-8000-000000000001','example@invalid.test','fr',true) = '{"ok":true,"replayed":true}'::jsonb,'historical acknowledgement');
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions WHERE email_normalized='example@invalid.test' AND status='unsubscribed'),'withdrawal preserved');
DO $$ BEGIN
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000007','example@invalid.test','fr',true);
  RAISE EXCEPTION 'fresh withdrawal request accepted' USING ERRCODE='P1235';
 EXCEPTION WHEN SQLSTATE 'P0001' THEN NULL; END;
END $$;
SELECT public.bandido_test_assert_true((SELECT count(*)=3 FROM public.consent_records WHERE master_person_id=(SELECT master_person_id FROM public.newsletter_subscriptions WHERE email_normalized='example@invalid.test')),'no new consent after withdrawal');

-- Site-level suppression is respected using the active production site ID.
SELECT public.bandido_signup_atomic('30000000-0000-4000-8000-000000000009','site-block@invalid.test','fr',true);
INSERT INTO public.communication_suppressions(master_person_id,channel,scope_type,scope_id,reason)
 SELECT n.master_person_id,'email','site',s.id,'fixture site suppression'
 FROM public.newsletter_subscriptions n JOIN public.brand_sites s ON s.brand_id=n.brand_id AND s.domain='seditionstyle.ca'
 WHERE n.email_normalized='site-block@invalid.test';
DO $$ BEGIN
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-00000000000a','site-block@invalid.test','fr',true);
  RAISE EXCEPTION 'site suppression bypassed';
 EXCEPTION WHEN SQLSTATE 'P0001' THEN NULL; END;
END $$;

-- Company-level withdrawal must not be overridden by a brand signup.
SELECT public.bandido_signup_atomic('30000000-0000-4000-8000-00000000000b','company-block@invalid.test','fr',true);
INSERT INTO public.consent_records(master_person_id,company_id,scope,purpose,channel,status,withdrawn_at)
 SELECT n.master_person_id,b.company_id,'company','all_email','email','withdrawn',now()
 FROM public.newsletter_subscriptions n JOIN public.brands b ON b.id=n.brand_id
 WHERE n.email_normalized='company-block@invalid.test';
DO $$ BEGIN
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-00000000000c','company-block@invalid.test','fr',true);
  RAISE EXCEPTION 'company withdrawal bypassed';
 EXCEPTION WHEN SQLSTATE 'P0001' THEN NULL; END;
END $$;

-- Ecosystem-level withdrawal must not be overridden by a brand signup.
SELECT public.bandido_signup_atomic('30000000-0000-4000-8000-00000000000d','ecosystem-block@invalid.test','fr',true);
INSERT INTO public.consent_records(master_person_id,scope,purpose,channel,status,withdrawn_at)
 SELECT master_person_id,'takatak_ecosystem','all_email','email','withdrawn',now()
 FROM public.newsletter_subscriptions WHERE email_normalized='ecosystem-block@invalid.test';
DO $$ BEGIN
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-00000000000e','ecosystem-block@invalid.test','fr',true);
  RAISE EXCEPTION 'ecosystem withdrawal bypassed';
 EXCEPTION WHEN SQLSTATE 'P0001' THEN NULL; END;
END $$;
SELECT public.bandido_test_assert_true(NOT EXISTS(SELECT 1 FROM public.bandido_signup_requests WHERE request_id IN ('30000000-0000-4000-8000-00000000000a','30000000-0000-4000-8000-00000000000c','30000000-0000-4000-8000-00000000000e')),'blocked requests leave no receipts');
\echo PASS scenario 7

-- 8: unverified email from another brand never links identities; RLS/ACL are exercised as actual roles.
RESET ROLE;
INSERT INTO public.brands(company_id,name,slug,vertical)
 SELECT company_id,'Other synthetic brand','other-fixture','music' FROM public.brands WHERE slug='sedition-music';
WITH person AS (
 INSERT INTO public.master_people(preferred_language) VALUES('en') RETURNING id
), contact AS (
 INSERT INTO public.person_contact_points(master_person_id,type,value_normalized,value_display,is_verified)
 SELECT id,'email','shared@invalid.test','shared@invalid.test',false FROM person RETURNING master_person_id
)
INSERT INTO public.customer_brand_relationships(master_person_id,brand_id,relationship_type,first_source,last_source)
 SELECT contact.master_person_id,b.id,'fan','fixture','fixture'
 FROM contact CROSS JOIN public.brands b WHERE b.slug='other-fixture';
SET LOCAL ROLE service_role;
SELECT public.bandido_signup_atomic('30000000-0000-4000-8000-00000000000f','shared@invalid.test','en',true);
SELECT public.bandido_test_assert_true((SELECT count(DISTINCT master_person_id)=2 FROM public.person_contact_points WHERE value_normalized='shared@invalid.test'),'cross-brand unverified email stays separate');
RESET ROLE;
WITH person AS (
 INSERT INTO public.master_people(preferred_language) VALUES('en') RETURNING id
), contact AS (
 INSERT INTO public.person_contact_points(master_person_id,type,value_normalized,value_display,is_verified)
 SELECT id,'email','same-brand@invalid.test','same-brand@invalid.test',false FROM person RETURNING master_person_id
)
INSERT INTO public.customer_brand_relationships(master_person_id,brand_id,relationship_type,first_source,last_source)
 SELECT contact.master_person_id,b.id,'fan','fixture','fixture'
 FROM contact CROSS JOIN public.brands b WHERE b.slug='sedition-music';
SET LOCAL ROLE service_role;
SELECT public.bandido_signup_atomic('30000000-0000-4000-8000-000000000011','same-brand@invalid.test','en',true);
SELECT public.bandido_test_assert_true((SELECT count(DISTINCT master_person_id)=2 FROM public.person_contact_points WHERE value_normalized='same-brand@invalid.test'),'same-brand unverified email stays separate');
RESET ROLE;
INSERT INTO public.newsletter_subscriptions(brand_id,email_normalized,status)
 SELECT id,'other@invalid.test','subscribed' FROM public.brands WHERE slug='other-fixture';
INSERT INTO public.role_assignments(user_id,role,scope_type,scope_id)
 SELECT '40000000-0000-4000-8000-000000000001','marketing_manager','brand',id FROM public.brands WHERE slug='sedition-music';
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','40000000-0000-4000-8000-000000000002',true);
SELECT public.bandido_test_assert_true((SELECT count(*)=0 FROM public.newsletter_subscriptions),'unrelated authenticated cannot read');
SELECT set_config('request.jwt.claim.sub','40000000-0000-4000-8000-000000000001',true);
SELECT public.bandido_test_assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions WHERE email_normalized='example@invalid.test'),'authorized staff can read own brand');
SELECT public.bandido_test_assert_true((SELECT count(*)=0 FROM public.newsletter_subscriptions WHERE email_normalized='other@invalid.test'),'other brand hidden');
DO $$ BEGIN
 BEGIN
  UPDATE public.newsletter_subscriptions SET status='subscribed';
  RAISE EXCEPTION 'authenticated write was allowed';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
SET LOCAL ROLE anon;
DO $$ BEGIN
 BEGIN
  PERFORM 1 FROM public.newsletter_subscriptions;
  RAISE EXCEPTION 'anonymous read was allowed';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000010','anon@invalid.test','fr',true);
  RAISE EXCEPTION 'anonymous RPC was allowed';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
\echo PASS scenario 8
ROLLBACK;
\echo Sequential harness complete; concurrency, lost response, handler and isolation checked separately.
