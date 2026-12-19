\set ON_ERROR_STOP on
-- Run ONLY on a newly initialized disposable PostgreSQL database.
-- Actual schema migrations and bandido_atomic_candidate.sql must be installed.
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
CREATE FUNCTION pg_temp.assert_true(p boolean, msg text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN IF p IS DISTINCT FROM true THEN RAISE EXCEPTION 'FAIL: %',msg; END IF; END $$;

-- 1: successful normalized signup and exact scope.
SET LOCAL ROLE service_role;
SELECT pg_temp.assert_true(public.bandido_signup_atomic('30000000-0000-4000-8000-000000000001','  Example@invalid.test ','fr',true) = '{"ok":true,"replayed":false}'::jsonb,'first result');
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions WHERE email_normalized='example@invalid.test'),'subscription');
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.person_contact_points WHERE value_normalized='example@invalid.test' AND NOT is_verified),'unverified contact');
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.master_people),'person');
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.customer_brand_relationships),'relationship');
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.consent_records WHERE scope='brand' AND purpose='bandido_release_email' AND channel='email' AND status='granted'),'consent');
\echo PASS scenario 1
-- 2: invalid input, no writes.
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
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.master_people),'no invalid person');
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.bandido_signup_requests),'no invalid receipt');
\echo PASS scenario 2
-- 3: inject a failure at each mandatory write. The trigger is installed by the fixture owner.
RESET ROLE;
CREATE FUNCTION pg_temp.fail_write() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'injected fixture failure' USING ERRCODE='P1234'; END $$;
DO $$
DECLARE t text;
BEGIN
 FOREACH t IN ARRAY ARRAY['master_people','person_contact_points','customer_brand_relationships','brand_customer_profiles','consent_records','newsletter_subscriptions','customer_activity_events','marketing_touchpoints','bandido_signup_requests'] LOOP
  EXECUTE format('CREATE TRIGGER fixture_fail BEFORE INSERT ON public.%I FOR EACH ROW EXECUTE FUNCTION pg_temp.fail_write()',t);
  BEGIN
   PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000003','rollback@invalid.test','en',true);
   RAISE EXCEPTION 'write unexpectedly succeeded at %',t;
  EXCEPTION WHEN SQLSTATE 'P1234' THEN NULL; END;
  EXECUTE format('DROP TRIGGER fixture_fail ON public.%I',t);
  PERFORM pg_temp.assert_true((SELECT count(*)=1 FROM public.master_people),'rollback people '||t);
  PERFORM pg_temp.assert_true((SELECT count(*)=1 FROM public.person_contact_points),'rollback contacts '||t);
  PERFORM pg_temp.assert_true((SELECT count(*)=1 FROM public.customer_brand_relationships),'rollback relationships '||t);
  PERFORM pg_temp.assert_true((SELECT count(*)=1 FROM public.brand_customer_profiles),'rollback profiles '||t);
  PERFORM pg_temp.assert_true((SELECT count(*)=1 FROM public.consent_records),'rollback consent '||t);
  PERFORM pg_temp.assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions),'rollback subscription '||t);
  PERFORM pg_temp.assert_true((SELECT count(*)=1 FROM public.customer_activity_events),'rollback activity '||t);
  PERFORM pg_temp.assert_true((SELECT count(*)=1 FROM public.marketing_touchpoints),'rollback touchpoint '||t);
  PERFORM pg_temp.assert_true((SELECT count(*)=1 FROM public.bandido_signup_requests),'rollback receipt '||t);
 END LOOP;
END $$;
\echo PASS scenario 3
SET LOCAL ROLE service_role;
-- 4: same key replay, distinct payload denied, distinct key creates separate consent.
SELECT pg_temp.assert_true(public.bandido_signup_atomic('30000000-0000-4000-8000-000000000001','example@invalid.test','fr',true) = '{"ok":true,"replayed":true}'::jsonb,'replay');
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.consent_records),'no duplicate consent');
DO $$ BEGIN
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000001','different@invalid.test','fr',true);
  RAISE EXCEPTION 'key mismatch accepted';
 EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
END $$;
SELECT pg_temp.assert_true(public.bandido_signup_atomic('30000000-0000-4000-8000-000000000004','example@invalid.test','fr',true) = '{"ok":true,"replayed":false}'::jsonb,'fresh request');
SELECT pg_temp.assert_true((SELECT count(*)=2 FROM public.consent_records),'distinct consent events');
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions),'unique subscription');
\echo PASS scenario 4
-- 7: replay after withdrawal must not change current consent; fresh request refused.
INSERT INTO public.consent_records(master_person_id,brand_id,scope,purpose,channel,status,withdrawn_at)
 SELECT master_person_id,brand_id,'brand','bandido_release_email','email','withdrawn',now() FROM public.newsletter_subscriptions;
UPDATE public.newsletter_subscriptions SET status='unsubscribed';
SELECT pg_temp.assert_true(public.bandido_signup_atomic('30000000-0000-4000-8000-000000000001','example@invalid.test','fr',true) = '{"ok":true,"replayed":true}'::jsonb,'historical acknowledgement');
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions WHERE status='unsubscribed'),'withdrawal preserved');
DO $$ BEGIN
 BEGIN
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000007','example@invalid.test','fr',true);
  RAISE EXCEPTION 'fresh withdrawal request accepted' USING ERRCODE='P1235';
 EXCEPTION WHEN SQLSTATE 'P0001' THEN NULL; END;
END $$;
SELECT pg_temp.assert_true((SELECT count(*)=3 FROM public.consent_records),'no new consent after withdrawal');
\echo PASS scenario 7
RESET ROLE;
-- 8: ACL and real roles, synthetic JWT subject (auth.uid fixture).
SELECT pg_temp.assert_true(NOT has_function_privilege('anon','public.bandido_signup_atomic(uuid,text,text,boolean)','EXECUTE'),'anon rpc denied');
SELECT pg_temp.assert_true(NOT has_function_privilege('authenticated','public.bandido_signup_atomic(uuid,text,text,boolean)','EXECUTE'),'auth rpc denied');
SELECT pg_temp.assert_true(NOT has_table_privilege('anon','public.bandido_signup_requests','SELECT'),'anon receipts denied');
SELECT pg_temp.assert_true(NOT has_table_privilege('authenticated','public.bandido_signup_requests','SELECT'),'auth receipts denied');
SELECT pg_temp.assert_true(NOT has_table_privilege('anon','public.newsletter_subscriptions','SELECT'),'anon subscriptions denied');
INSERT INTO public.brands(company_id,name,slug,vertical)
 SELECT company_id,'Other synthetic brand','other-fixture','music' FROM public.brands WHERE slug='sedition-music';
INSERT INTO public.newsletter_subscriptions(brand_id,email_normalized)
 SELECT id,'other@invalid.test' FROM public.brands WHERE slug='other-fixture';
INSERT INTO public.role_assignments(user_id,role,scope_type,scope_id)
 SELECT '40000000-0000-4000-8000-000000000001','marketing_manager','brand',id FROM public.brands WHERE slug='sedition-music';
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','40000000-0000-4000-8000-000000000002',true);
SELECT pg_temp.assert_true((SELECT count(*)=0 FROM public.newsletter_subscriptions),'unrelated authenticated cannot read');
SELECT set_config('request.jwt.claim.sub','40000000-0000-4000-8000-000000000001',true);
SELECT pg_temp.assert_true((SELECT count(*)=1 FROM public.newsletter_subscriptions WHERE email_normalized='example@invalid.test'),'authorized staff can read own brand');
SELECT pg_temp.assert_true((SELECT count(*)=0 FROM public.newsletter_subscriptions WHERE email_normalized='other@invalid.test'),'other brand hidden');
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
  PERFORM public.bandido_signup_atomic('30000000-0000-4000-8000-000000000008','anon@invalid.test','fr',true);
  RAISE EXCEPTION 'anonymous RPC was allowed';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
\echo PASS scenario 8
ROLLBACK;
\echo Sequential harness complete; concurrency, lost response, handler and isolation checked separately.
