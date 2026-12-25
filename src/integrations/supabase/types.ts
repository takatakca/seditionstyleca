export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18";
  };
  public: {
    Tables: {
      audience_memberships: {
        Row: {
          added_at: string;
          audience_id: string;
          id: string;
          master_person_id: string;
          removed_at: string | null;
          source: string | null;
        };
        ComputedFields: never;
        Insert: {
          added_at?: string;
          audience_id: string;
          id?: string;
          master_person_id: string;
          removed_at?: string | null;
          source?: string | null;
        };
        Update: {
          added_at?: string;
          audience_id?: string;
          id?: string;
          master_person_id?: string;
          removed_at?: string | null;
          source?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "audience_memberships_audience_id_fkey";
            columns: ["audience_id"];
            isOneToOne: false;
            referencedRelation: "marketing_audiences";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "audience_memberships_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
        ];
      };
      audit_events: {
        Row: {
          actor_user_id: string | null;
          brand_id: string | null;
          company_id: string | null;
          created_at: string;
          entity_id: string | null;
          entity_type: string | null;
          event_type: string;
          id: string;
          metadata: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          actor_user_id?: string | null;
          brand_id?: string | null;
          company_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: string | null;
          event_type: string;
          id?: string;
          metadata?: NonNullable<Json>;
        };
        Update: {
          actor_user_id?: string | null;
          brand_id?: string | null;
          company_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: string | null;
          event_type?: string;
          id?: string;
          metadata?: NonNullable<Json>;
        };
        Relationships: [];
      };
      brand_customer_profiles: {
        Row: {
          brand_id: string;
          brand_notes: string | null;
          brand_tags: NonNullable<Json>;
          created_at: string;
          customer_status: string;
          id: string;
          last_activity_at: string | null;
          master_person_id: string;
          preferred_name: string | null;
          relationship_id: string;
          updated_at: string;
          vip_status: string | null;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          brand_notes?: string | null;
          brand_tags?: NonNullable<Json>;
          created_at?: string;
          customer_status?: string;
          id?: string;
          last_activity_at?: string | null;
          master_person_id: string;
          preferred_name?: string | null;
          relationship_id: string;
          updated_at?: string;
          vip_status?: string | null;
        };
        Update: {
          brand_id?: string;
          brand_notes?: string | null;
          brand_tags?: NonNullable<Json>;
          created_at?: string;
          customer_status?: string;
          id?: string;
          last_activity_at?: string | null;
          master_person_id?: string;
          preferred_name?: string | null;
          relationship_id?: string;
          updated_at?: string;
          vip_status?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "brand_customer_profiles_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "brand_customer_profiles_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "brand_customer_profiles_relationship_id_fkey";
            columns: ["relationship_id"];
            isOneToOne: true;
            referencedRelation: "customer_brand_relationships";
            referencedColumns: ["id"];
          },
        ];
      };
      brand_sites: {
        Row: {
          brand_id: string;
          created_at: string;
          domain: string | null;
          environment: string;
          id: string;
          name: string;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          created_at?: string;
          domain?: string | null;
          environment?: string;
          id?: string;
          name: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          brand_id?: string;
          created_at?: string;
          domain?: string | null;
          environment?: string;
          id?: string;
          name?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "brand_sites_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
        ];
      };
      brands: {
        Row: {
          company_id: string;
          created_at: string;
          id: string;
          name: string;
          ownership_type: string;
          slug: string;
          status: string;
          updated_at: string;
          vertical: string;
        };
        ComputedFields: never;
        Insert: {
          company_id: string;
          created_at?: string;
          id?: string;
          name: string;
          ownership_type?: string;
          slug: string;
          status?: string;
          updated_at?: string;
          vertical: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          id?: string;
          name?: string;
          ownership_type?: string;
          slug?: string;
          status?: string;
          updated_at?: string;
          vertical?: string;
        };
        Relationships: [
          {
            foreignKeyName: "brands_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      collections: {
        Row: {
          brand_id: string;
          created_at: string;
          id: string;
          name: string;
          slug: string;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          created_at?: string;
          id?: string;
          name: string;
          slug: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          brand_id?: string;
          created_at?: string;
          id?: string;
          name?: string;
          slug?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "collections_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
        ];
      };
      communication_suppressions: {
        Row: {
          channel: string;
          created_at: string;
          expires_at: string | null;
          id: string;
          master_person_id: string;
          reason: string;
          scope_id: string | null;
          scope_type: Database["public"]["Enums"]["scope_type"];
        };
        ComputedFields: never;
        Insert: {
          channel: string;
          created_at?: string;
          expires_at?: string | null;
          id?: string;
          master_person_id: string;
          reason: string;
          scope_id?: string | null;
          scope_type?: Database["public"]["Enums"]["scope_type"];
        };
        Update: {
          channel?: string;
          created_at?: string;
          expires_at?: string | null;
          id?: string;
          master_person_id?: string;
          reason?: string;
          scope_id?: string | null;
          scope_type?: Database["public"]["Enums"]["scope_type"];
        };
        Relationships: [
          {
            foreignKeyName: "communication_suppressions_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
        ];
      };
      companies: {
        Row: {
          created_at: string;
          id: string;
          legal_name: string | null;
          name: string;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          legal_name?: string | null;
          name: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          legal_name?: string | null;
          name?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      consent_records: {
        Row: {
          brand_id: string | null;
          captured_at: string;
          channel: string;
          company_id: string | null;
          created_at: string;
          id: string;
          master_person_id: string;
          policy_version: string | null;
          purpose: string;
          scope: string;
          site_id: string | null;
          source: string | null;
          status: string;
          withdrawn_at: string | null;
        };
        ComputedFields: never;
        Insert: {
          brand_id?: string | null;
          captured_at?: string;
          channel: string;
          company_id?: string | null;
          created_at?: string;
          id?: string;
          master_person_id: string;
          policy_version?: string | null;
          purpose: string;
          scope: string;
          site_id?: string | null;
          source?: string | null;
          status: string;
          withdrawn_at?: string | null;
        };
        Update: {
          brand_id?: string | null;
          captured_at?: string;
          channel?: string;
          company_id?: string | null;
          created_at?: string;
          id?: string;
          master_person_id?: string;
          policy_version?: string | null;
          purpose?: string;
          scope?: string;
          site_id?: string | null;
          source?: string | null;
          status?: string;
          withdrawn_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "consent_records_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "consent_records_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "consent_records_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "consent_records_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "brand_sites";
            referencedColumns: ["id"];
          },
        ];
      };
      contact_requests: {
        Row: {
          brand_id: string;
          category: string;
          city: string | null;
          country: string | null;
          created_at: string;
          email: string;
          estimated_attendance: number | null;
          event_name: string | null;
          id: string;
          master_person_id: string | null;
          message: string;
          name: string;
          phone: string | null;
          proposed_date: string | null;
          status: string;
          venue: string | null;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          category?: string;
          city?: string | null;
          country?: string | null;
          created_at?: string;
          email: string;
          estimated_attendance?: number | null;
          event_name?: string | null;
          id?: string;
          master_person_id?: string | null;
          message: string;
          name: string;
          phone?: string | null;
          proposed_date?: string | null;
          status?: string;
          venue?: string | null;
        };
        Update: {
          brand_id?: string;
          category?: string;
          city?: string | null;
          country?: string | null;
          created_at?: string;
          email?: string;
          estimated_attendance?: number | null;
          event_name?: string | null;
          id?: string;
          master_person_id?: string | null;
          message?: string;
          name?: string;
          phone?: string | null;
          proposed_date?: string | null;
          status?: string;
          venue?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "contact_requests_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "contact_requests_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
        ];
      };
      customer_activity_events: {
        Row: {
          anonymous_session_id: string | null;
          brand_id: string;
          campaign_id: string | null;
          channel: string | null;
          created_at: string;
          entity_id: string | null;
          entity_type: string | null;
          event_type: string;
          id: string;
          master_person_id: string | null;
          metadata: NonNullable<Json>;
          occurred_at: string;
          site_id: string | null;
          source: string | null;
        };
        ComputedFields: never;
        Insert: {
          anonymous_session_id?: string | null;
          brand_id: string;
          campaign_id?: string | null;
          channel?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: string | null;
          event_type: string;
          id?: string;
          master_person_id?: string | null;
          metadata?: NonNullable<Json>;
          occurred_at?: string;
          site_id?: string | null;
          source?: string | null;
        };
        Update: {
          anonymous_session_id?: string | null;
          brand_id?: string;
          campaign_id?: string | null;
          channel?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: string | null;
          event_type?: string;
          id?: string;
          master_person_id?: string | null;
          metadata?: NonNullable<Json>;
          occurred_at?: string;
          site_id?: string | null;
          source?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "customer_activity_events_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "customer_activity_events_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "customer_activity_events_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "brand_sites";
            referencedColumns: ["id"];
          },
        ];
      };
      customer_brand_relationships: {
        Row: {
          brand_customer_number: string | null;
          brand_id: string;
          created_at: string;
          customer_since: string;
          first_source: string | null;
          id: string;
          last_activity_at: string | null;
          last_source: string | null;
          master_person_id: string;
          relationship_type: string;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          brand_customer_number?: string | null;
          brand_id: string;
          created_at?: string;
          customer_since?: string;
          first_source?: string | null;
          id?: string;
          last_activity_at?: string | null;
          last_source?: string | null;
          master_person_id: string;
          relationship_type?: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          brand_customer_number?: string | null;
          brand_id?: string;
          created_at?: string;
          customer_since?: string;
          first_source?: string | null;
          id?: string;
          last_activity_at?: string | null;
          last_source?: string | null;
          master_person_id?: string;
          relationship_type?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "customer_brand_relationships_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "customer_brand_relationships_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
        ];
      };
      events: {
        Row: {
          brand_id: string;
          city: string | null;
          country: string | null;
          created_at: string;
          description_en: string | null;
          description_es: string | null;
          description_fr: string | null;
          doors_at: string | null;
          external_ticket_url: string | null;
          id: string;
          poster_media_id: string | null;
          poster_url: string | null;
          published_at: string | null;
          region: string | null;
          slug: string;
          starts_at: string | null;
          status: string;
          title: string;
          updated_at: string;
          venue: string | null;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          city?: string | null;
          country?: string | null;
          created_at?: string;
          description_en?: string | null;
          description_es?: string | null;
          description_fr?: string | null;
          doors_at?: string | null;
          external_ticket_url?: string | null;
          id?: string;
          poster_media_id?: string | null;
          poster_url?: string | null;
          published_at?: string | null;
          region?: string | null;
          slug: string;
          starts_at?: string | null;
          status?: string;
          title: string;
          updated_at?: string;
          venue?: string | null;
        };
        Update: {
          brand_id?: string;
          city?: string | null;
          country?: string | null;
          created_at?: string;
          description_en?: string | null;
          description_es?: string | null;
          description_fr?: string | null;
          doors_at?: string | null;
          external_ticket_url?: string | null;
          id?: string;
          poster_media_id?: string | null;
          poster_url?: string | null;
          published_at?: string | null;
          region?: string | null;
          slug?: string;
          starts_at?: string | null;
          status?: string;
          title?: string;
          updated_at?: string;
          venue?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "events_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "events_poster_media_id_fkey";
            columns: ["poster_media_id"];
            isOneToOne: false;
            referencedRelation: "media_assets";
            referencedColumns: ["id"];
          },
        ];
      };
      gallery_items: {
        Row: {
          brand_id: string;
          caption_en: string | null;
          caption_es: string | null;
          caption_fr: string | null;
          created_at: string;
          credit: string | null;
          id: string;
          image_url: string | null;
          media_id: string | null;
          published_at: string | null;
          sort_order: number;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          caption_en?: string | null;
          caption_es?: string | null;
          caption_fr?: string | null;
          created_at?: string;
          credit?: string | null;
          id?: string;
          image_url?: string | null;
          media_id?: string | null;
          published_at?: string | null;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Update: {
          brand_id?: string;
          caption_en?: string | null;
          caption_es?: string | null;
          caption_fr?: string | null;
          created_at?: string;
          credit?: string | null;
          id?: string;
          image_url?: string | null;
          media_id?: string | null;
          published_at?: string | null;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "gallery_items_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "gallery_items_media_id_fkey";
            columns: ["media_id"];
            isOneToOne: false;
            referencedRelation: "media_assets";
            referencedColumns: ["id"];
          },
        ];
      };
      identity_keys: {
        Row: {
          created_at: string;
          id: string;
          identity_type: string;
          master_person_id: string;
          normalized_value: string;
          source_system: string | null;
          updated_at: string;
          verification_status: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          identity_type: string;
          master_person_id: string;
          normalized_value: string;
          source_system?: string | null;
          updated_at?: string;
          verification_status?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          identity_type?: string;
          master_person_id?: string;
          normalized_value?: string;
          source_system?: string | null;
          updated_at?: string;
          verification_status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "identity_keys_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
        ];
      };
      identity_merge_candidates: {
        Row: {
          confidence: number;
          created_at: string;
          id: string;
          person_a_id: string;
          person_b_id: string;
          reason: string;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          confidence?: number;
          created_at?: string;
          id?: string;
          person_a_id: string;
          person_b_id: string;
          reason: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: string;
        };
        Update: {
          confidence?: number;
          created_at?: string;
          id?: string;
          person_a_id?: string;
          person_b_id?: string;
          reason?: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "identity_merge_candidates_person_a_id_fkey";
            columns: ["person_a_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "identity_merge_candidates_person_b_id_fkey";
            columns: ["person_b_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
        ];
      };
      identity_merge_log: {
        Row: {
          actor_user_id: string | null;
          created_at: string;
          destination_person_id: string;
          id: string;
          reason: string | null;
          source_person_id: string;
        };
        ComputedFields: never;
        Insert: {
          actor_user_id?: string | null;
          created_at?: string;
          destination_person_id: string;
          id?: string;
          reason?: string | null;
          source_person_id: string;
        };
        Update: {
          actor_user_id?: string | null;
          created_at?: string;
          destination_person_id?: string;
          id?: string;
          reason?: string | null;
          source_person_id?: string;
        };
        Relationships: [];
      };
      impact_campaigns: {
        Row: {
          body_en: string | null;
          body_es: string | null;
          body_fr: string | null;
          brand_id: string;
          campaign_status: string;
          created_at: string;
          hero_media_id: string | null;
          hero_url: string | null;
          id: string;
          published_at: string | null;
          slug: string;
          status: string;
          summary_en: string | null;
          summary_es: string | null;
          summary_fr: string | null;
          title_en: string | null;
          title_es: string | null;
          title_fr: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id: string;
          campaign_status?: string;
          created_at?: string;
          hero_media_id?: string | null;
          hero_url?: string | null;
          id?: string;
          published_at?: string | null;
          slug: string;
          status?: string;
          summary_en?: string | null;
          summary_es?: string | null;
          summary_fr?: string | null;
          title_en?: string | null;
          title_es?: string | null;
          title_fr?: string | null;
          updated_at?: string;
        };
        Update: {
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id?: string;
          campaign_status?: string;
          created_at?: string;
          hero_media_id?: string | null;
          hero_url?: string | null;
          id?: string;
          published_at?: string | null;
          slug?: string;
          status?: string;
          summary_en?: string | null;
          summary_es?: string | null;
          summary_fr?: string | null;
          title_en?: string | null;
          title_es?: string | null;
          title_fr?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "impact_campaigns_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "impact_campaigns_hero_media_id_fkey";
            columns: ["hero_media_id"];
            isOneToOne: false;
            referencedRelation: "media_assets";
            referencedColumns: ["id"];
          },
        ];
      };
      impact_updates: {
        Row: {
          body_en: string | null;
          body_es: string | null;
          body_fr: string | null;
          brand_id: string;
          campaign_id: string;
          created_at: string;
          id: string;
          occurred_on: string | null;
          published_at: string | null;
          status: string;
          title_en: string | null;
          title_es: string | null;
          title_fr: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id: string;
          campaign_id: string;
          created_at?: string;
          id?: string;
          occurred_on?: string | null;
          published_at?: string | null;
          status?: string;
          title_en?: string | null;
          title_es?: string | null;
          title_fr?: string | null;
          updated_at?: string;
        };
        Update: {
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id?: string;
          campaign_id?: string;
          created_at?: string;
          id?: string;
          occurred_on?: string | null;
          published_at?: string | null;
          status?: string;
          title_en?: string | null;
          title_es?: string | null;
          title_fr?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "impact_updates_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "impact_updates_campaign_id_fkey";
            columns: ["campaign_id"];
            isOneToOne: false;
            referencedRelation: "impact_campaigns";
            referencedColumns: ["id"];
          },
        ];
      };
      integration_outbox_events: {
        Row: {
          attempt_count: number;
          brand_id: string | null;
          created_at: string;
          entity_id: string | null;
          entity_type: string | null;
          event_type: string;
          id: string;
          idempotency_key: string | null;
          last_attempt_at: string | null;
          payload: NonNullable<Json>;
          processed_at: string | null;
          site_id: string | null;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          attempt_count?: number;
          brand_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: string | null;
          event_type: string;
          id?: string;
          idempotency_key?: string | null;
          last_attempt_at?: string | null;
          payload?: NonNullable<Json>;
          processed_at?: string | null;
          site_id?: string | null;
          status?: string;
        };
        Update: {
          attempt_count?: number;
          brand_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: string | null;
          event_type?: string;
          id?: string;
          idempotency_key?: string | null;
          last_attempt_at?: string | null;
          payload?: NonNullable<Json>;
          processed_at?: string | null;
          site_id?: string | null;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "integration_outbox_events_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "integration_outbox_events_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "brand_sites";
            referencedColumns: ["id"];
          },
        ];
      };
      journal_posts: {
        Row: {
          body_en: string | null;
          body_es: string | null;
          body_fr: string | null;
          brand_id: string;
          category: string | null;
          created_at: string;
          excerpt_en: string | null;
          excerpt_es: string | null;
          excerpt_fr: string | null;
          hero_media_id: string | null;
          hero_url: string | null;
          id: string;
          published_at: string | null;
          slug: string;
          status: string;
          title_en: string | null;
          title_es: string | null;
          title_fr: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id: string;
          category?: string | null;
          created_at?: string;
          excerpt_en?: string | null;
          excerpt_es?: string | null;
          excerpt_fr?: string | null;
          hero_media_id?: string | null;
          hero_url?: string | null;
          id?: string;
          published_at?: string | null;
          slug: string;
          status?: string;
          title_en?: string | null;
          title_es?: string | null;
          title_fr?: string | null;
          updated_at?: string;
        };
        Update: {
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id?: string;
          category?: string | null;
          created_at?: string;
          excerpt_en?: string | null;
          excerpt_es?: string | null;
          excerpt_fr?: string | null;
          hero_media_id?: string | null;
          hero_url?: string | null;
          id?: string;
          published_at?: string | null;
          slug?: string;
          status?: string;
          title_en?: string | null;
          title_es?: string | null;
          title_fr?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "journal_posts_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "journal_posts_hero_media_id_fkey";
            columns: ["hero_media_id"];
            isOneToOne: false;
            referencedRelation: "media_assets";
            referencedColumns: ["id"];
          },
        ];
      };
      marketing_audiences: {
        Row: {
          created_at: string;
          description: string | null;
          id: string;
          name: string;
          scope_id: string | null;
          scope_type: Database["public"]["Enums"]["scope_type"];
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: string;
          name: string;
          scope_id?: string | null;
          scope_type?: Database["public"]["Enums"]["scope_type"];
          status?: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: string;
          name?: string;
          scope_id?: string | null;
          scope_type?: Database["public"]["Enums"]["scope_type"];
          status?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      marketing_campaigns: {
        Row: {
          audience_id: string | null;
          brand_id: string | null;
          campaign_type: string;
          company_id: string;
          created_at: string;
          ends_at: string | null;
          id: string;
          name: string;
          starts_at: string | null;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          audience_id?: string | null;
          brand_id?: string | null;
          campaign_type?: string;
          company_id: string;
          created_at?: string;
          ends_at?: string | null;
          id?: string;
          name: string;
          starts_at?: string | null;
          status?: string;
          updated_at?: string;
        };
        Update: {
          audience_id?: string | null;
          brand_id?: string | null;
          campaign_type?: string;
          company_id?: string;
          created_at?: string;
          ends_at?: string | null;
          id?: string;
          name?: string;
          starts_at?: string | null;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "marketing_campaigns_audience_id_fkey";
            columns: ["audience_id"];
            isOneToOne: false;
            referencedRelation: "marketing_audiences";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "marketing_campaigns_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "marketing_campaigns_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      marketing_touchpoints: {
        Row: {
          anonymous_session_id: string | null;
          brand_id: string;
          campaign_id: string | null;
          content: string | null;
          id: string;
          landing_page: string | null;
          master_person_id: string | null;
          medium: string | null;
          occurred_at: string;
          referrer: string | null;
          site_id: string | null;
          source: string;
        };
        ComputedFields: never;
        Insert: {
          anonymous_session_id?: string | null;
          brand_id: string;
          campaign_id?: string | null;
          content?: string | null;
          id?: string;
          landing_page?: string | null;
          master_person_id?: string | null;
          medium?: string | null;
          occurred_at?: string;
          referrer?: string | null;
          site_id?: string | null;
          source: string;
        };
        Update: {
          anonymous_session_id?: string | null;
          brand_id?: string;
          campaign_id?: string | null;
          content?: string | null;
          id?: string;
          landing_page?: string | null;
          master_person_id?: string | null;
          medium?: string | null;
          occurred_at?: string;
          referrer?: string | null;
          site_id?: string | null;
          source?: string;
        };
        Relationships: [
          {
            foreignKeyName: "marketing_touchpoints_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "marketing_touchpoints_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "marketing_touchpoints_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "brand_sites";
            referencedColumns: ["id"];
          },
        ];
      };
      master_people: {
        Row: {
          country_code: string | null;
          created_at: string;
          display_name: string | null;
          first_name: string | null;
          id: string;
          last_name: string | null;
          last_seen_at: string | null;
          preferred_language: string | null;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          country_code?: string | null;
          created_at?: string;
          display_name?: string | null;
          first_name?: string | null;
          id?: string;
          last_name?: string | null;
          last_seen_at?: string | null;
          preferred_language?: string | null;
          status?: string;
          updated_at?: string;
        };
        Update: {
          country_code?: string | null;
          created_at?: string;
          display_name?: string | null;
          first_name?: string | null;
          id?: string;
          last_name?: string | null;
          last_seen_at?: string | null;
          preferred_language?: string | null;
          status?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      media_assets: {
        Row: {
          alt_text: string | null;
          brand_id: string;
          caption: string | null;
          category: string;
          copyright: string | null;
          created_at: string;
          credit: string | null;
          height: number | null;
          id: string;
          orientation: string | null;
          storage_path: string;
          updated_at: string;
          width: number | null;
        };
        ComputedFields: never;
        Insert: {
          alt_text?: string | null;
          brand_id: string;
          caption?: string | null;
          category: string;
          copyright?: string | null;
          created_at?: string;
          credit?: string | null;
          height?: number | null;
          id?: string;
          orientation?: string | null;
          storage_path: string;
          updated_at?: string;
          width?: number | null;
        };
        Update: {
          alt_text?: string | null;
          brand_id?: string;
          caption?: string | null;
          category?: string;
          copyright?: string | null;
          created_at?: string;
          credit?: string | null;
          height?: number | null;
          id?: string;
          orientation?: string | null;
          storage_path?: string;
          updated_at?: string;
          width?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "media_assets_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
        ];
      };
      newsletter_subscriptions: {
        Row: {
          brand_id: string;
          created_at: string;
          email_normalized: string;
          id: string;
          master_person_id: string | null;
          source: string | null;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          created_at?: string;
          email_normalized: string;
          id?: string;
          master_person_id?: string | null;
          source?: string | null;
          status?: string;
          updated_at?: string;
        };
        Update: {
          brand_id?: string;
          created_at?: string;
          email_normalized?: string;
          id?: string;
          master_person_id?: string | null;
          source?: string | null;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "newsletter_subscriptions_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "newsletter_subscriptions_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
        ];
      };
      person_contact_points: {
        Row: {
          created_at: string;
          id: string;
          is_primary: boolean;
          is_verified: boolean;
          master_person_id: string;
          type: string;
          updated_at: string;
          value_display: string;
          value_normalized: string;
          verification_source: string | null;
          verified_at: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          is_primary?: boolean;
          is_verified?: boolean;
          master_person_id: string;
          type: string;
          updated_at?: string;
          value_display: string;
          value_normalized: string;
          verification_source?: string | null;
          verified_at?: string | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          is_primary?: boolean;
          is_verified?: boolean;
          master_person_id?: string;
          type?: string;
          updated_at?: string;
          value_display?: string;
          value_normalized?: string;
          verification_source?: string | null;
          verified_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "person_contact_points_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
        ];
      };
      platform_users: {
        Row: {
          auth_user_id: string;
          created_at: string;
          id: string;
          last_login_at: string | null;
          master_person_id: string;
          preferred_language: string | null;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          auth_user_id: string;
          created_at?: string;
          id?: string;
          last_login_at?: string | null;
          master_person_id: string;
          preferred_language?: string | null;
          status?: string;
          updated_at?: string;
        };
        Update: {
          auth_user_id?: string;
          created_at?: string;
          id?: string;
          last_login_at?: string | null;
          master_person_id?: string;
          preferred_language?: string | null;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "platform_users_master_person_id_fkey";
            columns: ["master_person_id"];
            isOneToOne: false;
            referencedRelation: "master_people";
            referencedColumns: ["id"];
          },
        ];
      };
      press_assets: {
        Row: {
          asset_type: string;
          body_en: string | null;
          body_es: string | null;
          body_fr: string | null;
          brand_id: string;
          created_at: string;
          file_url: string | null;
          id: string;
          media_id: string | null;
          published_at: string | null;
          status: string;
          title: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          asset_type: string;
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id: string;
          created_at?: string;
          file_url?: string | null;
          id?: string;
          media_id?: string | null;
          published_at?: string | null;
          status?: string;
          title?: string | null;
          updated_at?: string;
        };
        Update: {
          asset_type?: string;
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id?: string;
          created_at?: string;
          file_url?: string | null;
          id?: string;
          media_id?: string | null;
          published_at?: string | null;
          status?: string;
          title?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "press_assets_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "press_assets_media_id_fkey";
            columns: ["media_id"];
            isOneToOne: false;
            referencedRelation: "media_assets";
            referencedColumns: ["id"];
          },
        ];
      };
      product_categories: {
        Row: {
          brand_id: string;
          created_at: string;
          id: string;
          name: string;
          name_es: string | null;
          name_fr: string | null;
          slug: string;
          sort_order: number;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          created_at?: string;
          id?: string;
          name: string;
          name_es?: string | null;
          name_fr?: string | null;
          slug: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Update: {
          brand_id?: string;
          created_at?: string;
          id?: string;
          name?: string;
          name_es?: string | null;
          name_fr?: string | null;
          slug?: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_categories_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
        ];
      };
      product_category_assignments: {
        Row: {
          category_id: string;
          product_id: string;
        };
        ComputedFields: never;
        Insert: {
          category_id: string;
          product_id: string;
        };
        Update: {
          category_id?: string;
          product_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_category_assignments_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "product_categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "product_category_assignments_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      product_images: {
        Row: {
          alt_text: string | null;
          id: string;
          image_url: string | null;
          media_id: string | null;
          product_id: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          alt_text?: string | null;
          id?: string;
          image_url?: string | null;
          media_id?: string | null;
          product_id: string;
          sort_order?: number;
        };
        Update: {
          alt_text?: string | null;
          id?: string;
          image_url?: string | null;
          media_id?: string | null;
          product_id?: string;
          sort_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: "product_images_media_id_fkey";
            columns: ["media_id"];
            isOneToOne: false;
            referencedRelation: "media_assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "product_images_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      product_variants: {
        Row: {
          color: string | null;
          compare_at_price: number | null;
          created_at: string;
          id: string;
          inventory_quantity: number;
          price: number | null;
          product_id: string;
          size: string | null;
          sku: string | null;
          sort_order: number;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          color?: string | null;
          compare_at_price?: number | null;
          created_at?: string;
          id?: string;
          inventory_quantity?: number;
          price?: number | null;
          product_id: string;
          size?: string | null;
          sku?: string | null;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Update: {
          color?: string | null;
          compare_at_price?: number | null;
          created_at?: string;
          id?: string;
          inventory_quantity?: number;
          price?: number | null;
          product_id?: string;
          size?: string | null;
          sku?: string | null;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      products: {
        Row: {
          base_price: number | null;
          brand_id: string;
          collection_id: string | null;
          created_at: string;
          currency: string;
          description_en: string | null;
          description_es: string | null;
          description_fr: string | null;
          id: string;
          materials_en: string | null;
          materials_es: string | null;
          materials_fr: string | null;
          name: string;
          published_at: string | null;
          returns_en: string | null;
          returns_es: string | null;
          returns_fr: string | null;
          shipping_en: string | null;
          shipping_es: string | null;
          shipping_fr: string | null;
          size_info_en: string | null;
          size_info_es: string | null;
          size_info_fr: string | null;
          slug: string;
          sort_order: number;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          base_price?: number | null;
          brand_id: string;
          collection_id?: string | null;
          created_at?: string;
          currency?: string;
          description_en?: string | null;
          description_es?: string | null;
          description_fr?: string | null;
          id?: string;
          materials_en?: string | null;
          materials_es?: string | null;
          materials_fr?: string | null;
          name: string;
          published_at?: string | null;
          returns_en?: string | null;
          returns_es?: string | null;
          returns_fr?: string | null;
          shipping_en?: string | null;
          shipping_es?: string | null;
          shipping_fr?: string | null;
          size_info_en?: string | null;
          size_info_es?: string | null;
          size_info_fr?: string | null;
          slug: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Update: {
          base_price?: number | null;
          brand_id?: string;
          collection_id?: string | null;
          created_at?: string;
          currency?: string;
          description_en?: string | null;
          description_es?: string | null;
          description_fr?: string | null;
          id?: string;
          materials_en?: string | null;
          materials_es?: string | null;
          materials_fr?: string | null;
          name?: string;
          published_at?: string | null;
          returns_en?: string | null;
          returns_es?: string | null;
          returns_fr?: string | null;
          shipping_en?: string | null;
          shipping_es?: string | null;
          shipping_fr?: string | null;
          size_info_en?: string | null;
          size_info_es?: string | null;
          size_info_fr?: string | null;
          slug?: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "products_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "products_collection_id_fkey";
            columns: ["collection_id"];
            isOneToOne: false;
            referencedRelation: "collections";
            referencedColumns: ["id"];
          },
        ];
      };
      release_artists: {
        Row: {
          artist_name: string;
          id: string;
          release_id: string;
          role: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          artist_name: string;
          id?: string;
          release_id: string;
          role?: string;
          sort_order?: number;
        };
        Update: {
          artist_name?: string;
          id?: string;
          release_id?: string;
          role?: string;
          sort_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: "release_artists_release_id_fkey";
            columns: ["release_id"];
            isOneToOne: false;
            referencedRelation: "releases";
            referencedColumns: ["id"];
          },
        ];
      };
      releases: {
        Row: {
          brand_id: string;
          cover_media_id: string | null;
          cover_url: string | null;
          created_at: string;
          description_en: string | null;
          description_es: string | null;
          description_fr: string | null;
          genre: string | null;
          id: string;
          is_featured: boolean;
          published_at: string | null;
          release_date: string | null;
          release_type: string;
          slug: string;
          sort_order: number;
          status: string;
          title: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          cover_media_id?: string | null;
          cover_url?: string | null;
          created_at?: string;
          description_en?: string | null;
          description_es?: string | null;
          description_fr?: string | null;
          genre?: string | null;
          id?: string;
          is_featured?: boolean;
          published_at?: string | null;
          release_date?: string | null;
          release_type?: string;
          slug: string;
          sort_order?: number;
          status?: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          brand_id?: string;
          cover_media_id?: string | null;
          cover_url?: string | null;
          created_at?: string;
          description_en?: string | null;
          description_es?: string | null;
          description_fr?: string | null;
          genre?: string | null;
          id?: string;
          is_featured?: boolean;
          published_at?: string | null;
          release_date?: string | null;
          release_type?: string;
          slug?: string;
          sort_order?: number;
          status?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "releases_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "releases_cover_media_id_fkey";
            columns: ["cover_media_id"];
            isOneToOne: false;
            referencedRelation: "media_assets";
            referencedColumns: ["id"];
          },
        ];
      };
      role_assignments: {
        Row: {
          created_at: string;
          created_by: string | null;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          scope_id: string | null;
          scope_type: Database["public"]["Enums"]["scope_type"];
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          scope_id?: string | null;
          scope_type?: Database["public"]["Enums"]["scope_type"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          scope_id?: string | null;
          scope_type?: Database["public"]["Enums"]["scope_type"];
          user_id?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          brand_id: string;
          created_at: string;
          id: string;
          is_public: boolean;
          key: string;
          updated_at: string;
          value: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          created_at?: string;
          id?: string;
          is_public?: boolean;
          key: string;
          updated_at?: string;
          value?: NonNullable<Json>;
        };
        Update: {
          brand_id?: string;
          created_at?: string;
          id?: string;
          is_public?: boolean;
          key?: string;
          updated_at?: string;
          value?: NonNullable<Json>;
        };
        Relationships: [
          {
            foreignKeyName: "site_settings_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
        ];
      };
      social_links: {
        Row: {
          brand_id: string;
          created_at: string;
          handle: string | null;
          id: string;
          platform: string;
          sort_order: number;
          status: string;
          updated_at: string;
          url: string;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          created_at?: string;
          handle?: string | null;
          id?: string;
          platform: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
          url: string;
        };
        Update: {
          brand_id?: string;
          created_at?: string;
          handle?: string | null;
          id?: string;
          platform?: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "social_links_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
        ];
      };
      story_chapters: {
        Row: {
          body_en: string | null;
          body_es: string | null;
          body_fr: string | null;
          brand_id: string;
          chapter_index: number;
          created_at: string;
          id: string;
          image_url: string | null;
          media_id: string | null;
          published_at: string | null;
          status: string;
          title_en: string | null;
          title_es: string | null;
          title_fr: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id: string;
          chapter_index: number;
          created_at?: string;
          id?: string;
          image_url?: string | null;
          media_id?: string | null;
          published_at?: string | null;
          status?: string;
          title_en?: string | null;
          title_es?: string | null;
          title_fr?: string | null;
          updated_at?: string;
        };
        Update: {
          body_en?: string | null;
          body_es?: string | null;
          body_fr?: string | null;
          brand_id?: string;
          chapter_index?: number;
          created_at?: string;
          id?: string;
          image_url?: string | null;
          media_id?: string | null;
          published_at?: string | null;
          status?: string;
          title_en?: string | null;
          title_es?: string | null;
          title_fr?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "story_chapters_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "story_chapters_media_id_fkey";
            columns: ["media_id"];
            isOneToOne: false;
            referencedRelation: "media_assets";
            referencedColumns: ["id"];
          },
        ];
      };
      streaming_links: {
        Row: {
          brand_id: string;
          country: string | null;
          created_at: string;
          id: string;
          is_active: boolean;
          platform: string;
          release_id: string | null;
          sort_order: number;
          updated_at: string;
          url: string;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          country?: string | null;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          platform: string;
          release_id?: string | null;
          sort_order?: number;
          updated_at?: string;
          url: string;
        };
        Update: {
          brand_id?: string;
          country?: string | null;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          platform?: string;
          release_id?: string | null;
          sort_order?: number;
          updated_at?: string;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "streaming_links_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "streaming_links_release_id_fkey";
            columns: ["release_id"];
            isOneToOne: false;
            referencedRelation: "releases";
            referencedColumns: ["id"];
          },
        ];
      };
      videos: {
        Row: {
          brand_id: string;
          created_at: string;
          id: string;
          published_at: string | null;
          release_id: string | null;
          slug: string;
          status: string;
          thumbnail_media_id: string | null;
          title: string;
          updated_at: string;
          video_url: string | null;
          youtube_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          brand_id: string;
          created_at?: string;
          id?: string;
          published_at?: string | null;
          release_id?: string | null;
          slug: string;
          status?: string;
          thumbnail_media_id?: string | null;
          title: string;
          updated_at?: string;
          video_url?: string | null;
          youtube_id?: string | null;
        };
        Update: {
          brand_id?: string;
          created_at?: string;
          id?: string;
          published_at?: string | null;
          release_id?: string | null;
          slug?: string;
          status?: string;
          thumbnail_media_id?: string | null;
          title?: string;
          updated_at?: string;
          video_url?: string | null;
          youtube_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "videos_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "videos_release_id_fkey";
            columns: ["release_id"];
            isOneToOne: false;
            referencedRelation: "releases";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "videos_thumbnail_media_id_fkey";
            columns: ["thumbnail_media_id"];
            isOneToOne: false;
            referencedRelation: "media_assets";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      bandido_signup_atomic: {
        Args: {
          p_request_id: string;
          p_email: string;
          p_lang: string;
          p_consent: boolean;
        };
        Returns: Json;
      };
      can_edit_brand_content: {
        Args: { _brand_id: string; _user_id: string };
        Returns: boolean;
      };
      current_master_person_id: {
        Args: Record<PropertyKey, never>;
        Returns: string;
      };
      has_any_brand_role: {
        Args: {
          _brand_id: string;
          _roles: Database["public"]["Enums"]["app_role"][];
          _user_id: string;
        };
        Returns: boolean;
      };
      has_any_platform_role: {
        Args: {
          _roles: Database["public"]["Enums"]["app_role"][];
          _user_id: string;
        };
        Returns: boolean;
      };
      has_brand_access: {
        Args: { _brand_id: string; _user_id: string };
        Returns: boolean;
      };
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _scope_id: string;
          _scope_type: Database["public"]["Enums"]["scope_type"];
          _user_id: string;
        };
        Returns: boolean;
      };
      is_platform_staff: { Args: { _user_id: string }; Returns: boolean };
    };
    Enums: {
      app_role:
        | "platform_super_admin"
        | "platform_admin"
        | "platform_marketing_admin"
        | "platform_crm_admin"
        | "platform_support"
        | "platform_auditor"
        | "brand_owner"
        | "brand_admin"
        | "brand_manager"
        | "content_editor"
        | "store_manager"
        | "tour_manager"
        | "marketing_manager"
        | "support_agent"
        | "ticket_scanner"
        | "customer";
      scope_type: "platform" | "company" | "brand" | "site";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "platform_super_admin",
        "platform_admin",
        "platform_marketing_admin",
        "platform_crm_admin",
        "platform_support",
        "platform_auditor",
        "brand_owner",
        "brand_admin",
        "brand_manager",
        "content_editor",
        "store_manager",
        "tour_manager",
        "marketing_manager",
        "support_agent",
        "ticket_scanner",
        "customer",
      ],
      scope_type: ["platform", "company", "brand", "site"],
    },
  },
} as const;
