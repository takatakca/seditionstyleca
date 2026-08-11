
-- helper: brand editor check
CREATE OR REPLACE FUNCTION public.can_edit_brand_content(_user_id uuid, _brand_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_any_brand_role(_user_id, _brand_id,
    ARRAY['brand_owner','brand_admin','brand_manager','content_editor','store_manager','tour_manager','marketing_manager']::public.app_role[]);
$$;

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role, public.scope_type, uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_platform_staff(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_any_platform_role(uuid, public.app_role[]) FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_brand_access(uuid, uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_any_brand_role(uuid, uuid, public.app_role[]) FROM anon;
REVOKE EXECUTE ON FUNCTION public.current_master_person_id() FROM anon;
REVOKE EXECUTE ON FUNCTION public.can_edit_brand_content(uuid, uuid) FROM anon;

-- ---------- media ----------
CREATE TABLE public.media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  storage_path text NOT NULL,
  category text NOT NULL CHECK (category IN ('artist','releases','videos','tour','merch','journal','impact','gallery','press')),
  alt_text text, caption text, credit text, copyright text,
  width integer, height integer, orientation text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ---------- music ----------
CREATE TABLE public.releases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  slug text NOT NULL,
  title text NOT NULL,
  release_type text NOT NULL DEFAULT 'single',
  release_date date,
  cover_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  cover_url text,
  genre text,
  description_fr text, description_en text, description_es text,
  is_featured boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'draft',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz,
  UNIQUE (brand_id, slug)
);
CREATE TABLE public.release_artists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  release_id uuid NOT NULL REFERENCES public.releases(id) ON DELETE CASCADE,
  artist_name text NOT NULL,
  role text NOT NULL DEFAULT 'featured',
  sort_order integer NOT NULL DEFAULT 0
);
CREATE TABLE public.streaming_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  release_id uuid REFERENCES public.releases(id) ON DELETE CASCADE,
  platform text NOT NULL CHECK (platform IN ('spotify','apple_music','youtube','youtube_music','amazon_music','tidal','deezer','soundcloud','audiomack','other')),
  url text NOT NULL,
  country text,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  title text NOT NULL,
  slug text NOT NULL,
  youtube_id text,
  video_url text,
  thumbnail_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  release_id uuid REFERENCES public.releases(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'draft',
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (brand_id, slug)
);

-- ---------- tour ----------
CREATE TABLE public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  slug text NOT NULL,
  title text NOT NULL,
  venue text, city text, region text, country text,
  starts_at timestamptz, doors_at timestamptz,
  poster_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  poster_url text,
  description_fr text, description_en text, description_es text,
  external_ticket_url text,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','announced','on_sale','sold_out','completed','cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz,
  UNIQUE (brand_id, slug)
);

-- ---------- shop ----------
CREATE TABLE public.product_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  name text NOT NULL,
  name_fr text, name_es text,
  slug text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'published',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (brand_id, slug)
);
CREATE TABLE public.collections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  name text NOT NULL, slug text NOT NULL,
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (brand_id, slug)
);
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  collection_id uuid REFERENCES public.collections(id) ON DELETE SET NULL,
  slug text NOT NULL,
  name text NOT NULL,
  description_fr text, description_en text, description_es text,
  materials_fr text, materials_en text, materials_es text,
  shipping_fr text, shipping_en text, shipping_es text,
  returns_fr text, returns_en text, returns_es text,
  size_info_fr text, size_info_en text, size_info_es text,
  base_price numeric(10,2),
  currency text NOT NULL DEFAULT 'CAD',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','sold_out','archived')),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz,
  UNIQUE (brand_id, slug)
);
CREATE TABLE public.product_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  sku text,
  size text, color text,
  price numeric(10,2), compare_at_price numeric(10,2),
  inventory_quantity integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','sold_out','archived')),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  image_url text,
  alt_text text,
  sort_order integer NOT NULL DEFAULT 0
);
CREATE TABLE public.product_category_assignments (
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  category_id uuid NOT NULL REFERENCES public.product_categories(id) ON DELETE CASCADE,
  PRIMARY KEY (product_id, category_id)
);

-- ---------- impact ----------
CREATE TABLE public.impact_campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  slug text NOT NULL,
  title_fr text, title_en text, title_es text,
  summary_fr text, summary_en text, summary_es text,
  body_fr text, body_en text, body_es text,
  hero_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  hero_url text,
  campaign_status text NOT NULL DEFAULT 'preparation',
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz,
  UNIQUE (brand_id, slug)
);
CREATE TABLE public.impact_updates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL REFERENCES public.impact_campaigns(id) ON DELETE CASCADE,
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  title_fr text, title_en text, title_es text,
  body_fr text, body_en text, body_es text,
  occurred_on date,
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);

-- ---------- editorial ----------
CREATE TABLE public.journal_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  slug text NOT NULL,
  category text,
  title_fr text, title_en text, title_es text,
  excerpt_fr text, excerpt_en text, excerpt_es text,
  body_fr text, body_en text, body_es text,
  hero_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  hero_url text,
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz,
  UNIQUE (brand_id, slug)
);
CREATE TABLE public.story_chapters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  chapter_index integer NOT NULL,
  title_fr text, title_en text, title_es text,
  body_fr text, body_en text, body_es text,
  media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  image_url text,
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);
CREATE TABLE public.gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  image_url text,
  caption_fr text, caption_en text, caption_es text,
  credit text,
  sort_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);
CREATE TABLE public.press_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  asset_type text NOT NULL CHECK (asset_type IN ('short_bio','long_bio','press_photo','logo','press_kit','tech_rider','stage_plot','hospitality_rider')),
  title text,
  body_fr text, body_en text, body_es text,
  media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  file_url text,
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);

-- ---------- settings / social / inbound ----------
CREATE TABLE public.social_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  platform text NOT NULL,
  url text NOT NULL,
  handle text,
  sort_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'published',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (brand_id, platform)
);
CREATE TABLE public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  key text NOT NULL,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_public boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (brand_id, key)
);
CREATE TABLE public.contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  master_person_id uuid REFERENCES public.master_people(id) ON DELETE SET NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  category text NOT NULL DEFAULT 'general',
  event_name text, proposed_date date, city text, country text, venue text,
  estimated_attendance integer,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.newsletter_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  master_person_id uuid REFERENCES public.master_people(id) ON DELETE SET NULL,
  email_normalized text NOT NULL,
  status text NOT NULL DEFAULT 'subscribed',
  source text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (brand_id, email_normalized)
);

-- ---------- grants ----------
GRANT SELECT ON public.media_assets, public.releases, public.release_artists, public.streaming_links,
  public.videos, public.events, public.products, public.product_variants, public.product_images,
  public.product_categories, public.product_category_assignments, public.collections,
  public.impact_campaigns, public.impact_updates, public.journal_posts, public.story_chapters,
  public.gallery_items, public.press_assets, public.social_links, public.site_settings
  TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON public.media_assets, public.releases, public.release_artists, public.streaming_links,
  public.videos, public.events, public.products, public.product_variants, public.product_images,
  public.product_categories, public.product_category_assignments, public.collections,
  public.impact_campaigns, public.impact_updates, public.journal_posts, public.story_chapters,
  public.gallery_items, public.press_assets, public.social_links, public.site_settings
  TO authenticated;

GRANT SELECT ON public.contact_requests, public.newsletter_subscriptions TO authenticated;
GRANT ALL ON public.media_assets, public.releases, public.release_artists, public.streaming_links,
  public.videos, public.events, public.products, public.product_variants, public.product_images,
  public.product_categories, public.product_category_assignments, public.collections,
  public.impact_campaigns, public.impact_updates, public.journal_posts, public.story_chapters,
  public.gallery_items, public.press_assets, public.social_links, public.site_settings,
  public.contact_requests, public.newsletter_subscriptions TO service_role;

-- ---------- RLS ----------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['media_assets','releases','release_artists','streaming_links','videos','events',
    'products','product_variants','product_images','product_categories','product_category_assignments',
    'collections','impact_campaigns','impact_updates','journal_posts','story_chapters','gallery_items',
    'press_assets','social_links','site_settings','contact_requests','newsletter_subscriptions']
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
  END LOOP;
END $$;

-- brand-scoped tables with a status column: public read published, staff full access
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['releases','videos','events','products','product_categories','collections',
    'impact_campaigns','journal_posts','story_chapters','gallery_items','press_assets','social_links']
  LOOP
    EXECUTE format($f$CREATE POLICY "%1$s public read published" ON public.%1$I FOR SELECT
      USING (status IN ('published','announced','on_sale','sold_out','completed'))$f$, t);
    EXECUTE format($f$CREATE POLICY "%1$s staff manage" ON public.%1$I FOR ALL TO authenticated
      USING (public.can_edit_brand_content(auth.uid(), brand_id))
      WITH CHECK (public.can_edit_brand_content(auth.uid(), brand_id))$f$, t);
  END LOOP;
END $$;

CREATE POLICY "media public read" ON public.media_assets FOR SELECT USING (true);
CREATE POLICY "media staff manage" ON public.media_assets FOR ALL TO authenticated
  USING (public.can_edit_brand_content(auth.uid(), brand_id)) WITH CHECK (public.can_edit_brand_content(auth.uid(), brand_id));

CREATE POLICY "streaming public read" ON public.streaming_links FOR SELECT USING (is_active);
CREATE POLICY "streaming staff manage" ON public.streaming_links FOR ALL TO authenticated
  USING (public.can_edit_brand_content(auth.uid(), brand_id)) WITH CHECK (public.can_edit_brand_content(auth.uid(), brand_id));

CREATE POLICY "impact updates public read" ON public.impact_updates FOR SELECT USING (status = 'published');
CREATE POLICY "impact updates staff manage" ON public.impact_updates FOR ALL TO authenticated
  USING (public.can_edit_brand_content(auth.uid(), brand_id)) WITH CHECK (public.can_edit_brand_content(auth.uid(), brand_id));

CREATE POLICY "settings public read" ON public.site_settings FOR SELECT USING (is_public);
CREATE POLICY "settings staff manage" ON public.site_settings FOR ALL TO authenticated
  USING (public.can_edit_brand_content(auth.uid(), brand_id)) WITH CHECK (public.can_edit_brand_content(auth.uid(), brand_id));

-- child tables inherit their parent's visibility
CREATE POLICY "release artists public read" ON public.release_artists FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.releases r WHERE r.id = release_id AND r.status = 'published'));
CREATE POLICY "release artists staff manage" ON public.release_artists FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.releases r WHERE r.id = release_id AND public.can_edit_brand_content(auth.uid(), r.brand_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.releases r WHERE r.id = release_id AND public.can_edit_brand_content(auth.uid(), r.brand_id)));

CREATE POLICY "variants public read" ON public.product_variants FOR SELECT
  USING (status <> 'archived' AND EXISTS (SELECT 1 FROM public.products p WHERE p.id = product_id AND p.status IN ('published','sold_out')));
CREATE POLICY "variants staff manage" ON public.product_variants FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.products p WHERE p.id = product_id AND public.can_edit_brand_content(auth.uid(), p.brand_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.products p WHERE p.id = product_id AND public.can_edit_brand_content(auth.uid(), p.brand_id)));

CREATE POLICY "product images public read" ON public.product_images FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.products p WHERE p.id = product_id AND p.status IN ('published','sold_out')));
CREATE POLICY "product images staff manage" ON public.product_images FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.products p WHERE p.id = product_id AND public.can_edit_brand_content(auth.uid(), p.brand_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.products p WHERE p.id = product_id AND public.can_edit_brand_content(auth.uid(), p.brand_id)));

CREATE POLICY "category assignments public read" ON public.product_category_assignments FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.products p WHERE p.id = product_id AND p.status IN ('published','sold_out')));
CREATE POLICY "category assignments staff manage" ON public.product_category_assignments FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.products p WHERE p.id = product_id AND public.can_edit_brand_content(auth.uid(), p.brand_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.products p WHERE p.id = product_id AND public.can_edit_brand_content(auth.uid(), p.brand_id)));

-- inbound: staff read only, writes go through server functions
CREATE POLICY "contact requests staff read" ON public.contact_requests FOR SELECT TO authenticated
  USING (public.has_any_brand_role(auth.uid(), brand_id, ARRAY['brand_owner','brand_admin','brand_manager','support_agent','marketing_manager']::public.app_role[]));
CREATE POLICY "newsletter staff read" ON public.newsletter_subscriptions FOR SELECT TO authenticated
  USING (public.has_any_brand_role(auth.uid(), brand_id, ARRAY['brand_owner','brand_admin','marketing_manager']::public.app_role[]));

-- ---------- updated_at ----------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['media_assets','releases','streaming_links','videos','events','products',
    'product_variants','product_categories','collections','impact_campaigns','impact_updates',
    'journal_posts','story_chapters','gallery_items','press_assets','social_links','site_settings',
    'newsletter_subscriptions']
  LOOP
    EXECUTE format('CREATE TRIGGER t_%1$s_updated BEFORE UPDATE ON public.%1$I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at()', t);
  END LOOP;
END $$;
