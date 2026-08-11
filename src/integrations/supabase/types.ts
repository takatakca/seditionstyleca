export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      audience_memberships: {
        Row: {
          added_at: string
          audience_id: string
          id: string
          master_person_id: string
          removed_at: string | null
          source: string | null
        }
        Insert: {
          added_at?: string
          audience_id: string
          id?: string
          master_person_id: string
          removed_at?: string | null
          source?: string | null
        }
        Update: {
          added_at?: string
          audience_id?: string
          id?: string
          master_person_id?: string
          removed_at?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audience_memberships_audience_id_fkey"
            columns: ["audience_id"]
            isOneToOne: false
            referencedRelation: "marketing_audiences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audience_memberships_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_events: {
        Row: {
          actor_user_id: string | null
          brand_id: string | null
          company_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          event_type: string
          id: string
          metadata: Json
        }
        Insert: {
          actor_user_id?: string | null
          brand_id?: string | null
          company_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type: string
          id?: string
          metadata?: Json
        }
        Update: {
          actor_user_id?: string | null
          brand_id?: string | null
          company_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type?: string
          id?: string
          metadata?: Json
        }
        Relationships: []
      }
      brand_customer_profiles: {
        Row: {
          brand_id: string
          brand_notes: string | null
          brand_tags: Json
          created_at: string
          customer_status: string
          id: string
          last_activity_at: string | null
          master_person_id: string
          preferred_name: string | null
          relationship_id: string
          updated_at: string
          vip_status: string | null
        }
        Insert: {
          brand_id: string
          brand_notes?: string | null
          brand_tags?: Json
          created_at?: string
          customer_status?: string
          id?: string
          last_activity_at?: string | null
          master_person_id: string
          preferred_name?: string | null
          relationship_id: string
          updated_at?: string
          vip_status?: string | null
        }
        Update: {
          brand_id?: string
          brand_notes?: string | null
          brand_tags?: Json
          created_at?: string
          customer_status?: string
          id?: string
          last_activity_at?: string | null
          master_person_id?: string
          preferred_name?: string | null
          relationship_id?: string
          updated_at?: string
          vip_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_customer_profiles_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_customer_profiles_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_customer_profiles_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: true
            referencedRelation: "customer_brand_relationships"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_sites: {
        Row: {
          brand_id: string
          created_at: string
          domain: string | null
          environment: string
          id: string
          name: string
          status: string
          updated_at: string
        }
        Insert: {
          brand_id: string
          created_at?: string
          domain?: string | null
          environment?: string
          id?: string
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          brand_id?: string
          created_at?: string
          domain?: string | null
          environment?: string
          id?: string
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_sites_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      brands: {
        Row: {
          company_id: string
          created_at: string
          id: string
          name: string
          ownership_type: string
          slug: string
          status: string
          updated_at: string
          vertical: string
        }
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          name: string
          ownership_type?: string
          slug: string
          status?: string
          updated_at?: string
          vertical: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          name?: string
          ownership_type?: string
          slug?: string
          status?: string
          updated_at?: string
          vertical?: string
        }
        Relationships: [
          {
            foreignKeyName: "brands_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_suppressions: {
        Row: {
          channel: string
          created_at: string
          expires_at: string | null
          id: string
          master_person_id: string
          reason: string
          scope_id: string | null
          scope_type: Database["public"]["Enums"]["scope_type"]
        }
        Insert: {
          channel: string
          created_at?: string
          expires_at?: string | null
          id?: string
          master_person_id: string
          reason: string
          scope_id?: string | null
          scope_type?: Database["public"]["Enums"]["scope_type"]
        }
        Update: {
          channel?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          master_person_id?: string
          reason?: string
          scope_id?: string | null
          scope_type?: Database["public"]["Enums"]["scope_type"]
        }
        Relationships: [
          {
            foreignKeyName: "communication_suppressions_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          created_at: string
          id: string
          legal_name: string | null
          name: string
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          legal_name?: string | null
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          legal_name?: string | null
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      consent_records: {
        Row: {
          brand_id: string | null
          captured_at: string
          channel: string
          company_id: string | null
          created_at: string
          id: string
          master_person_id: string
          policy_version: string | null
          purpose: string
          scope: string
          site_id: string | null
          source: string | null
          status: string
          withdrawn_at: string | null
        }
        Insert: {
          brand_id?: string | null
          captured_at?: string
          channel: string
          company_id?: string | null
          created_at?: string
          id?: string
          master_person_id: string
          policy_version?: string | null
          purpose: string
          scope: string
          site_id?: string | null
          source?: string | null
          status: string
          withdrawn_at?: string | null
        }
        Update: {
          brand_id?: string | null
          captured_at?: string
          channel?: string
          company_id?: string | null
          created_at?: string
          id?: string
          master_person_id?: string
          policy_version?: string | null
          purpose?: string
          scope?: string
          site_id?: string | null
          source?: string | null
          status?: string
          withdrawn_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consent_records_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consent_records_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consent_records_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consent_records_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "brand_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_activity_events: {
        Row: {
          anonymous_session_id: string | null
          brand_id: string
          campaign_id: string | null
          channel: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          event_type: string
          id: string
          master_person_id: string | null
          metadata: Json
          occurred_at: string
          site_id: string | null
          source: string | null
        }
        Insert: {
          anonymous_session_id?: string | null
          brand_id: string
          campaign_id?: string | null
          channel?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type: string
          id?: string
          master_person_id?: string | null
          metadata?: Json
          occurred_at?: string
          site_id?: string | null
          source?: string | null
        }
        Update: {
          anonymous_session_id?: string | null
          brand_id?: string
          campaign_id?: string | null
          channel?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type?: string
          id?: string
          master_person_id?: string | null
          metadata?: Json
          occurred_at?: string
          site_id?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_activity_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_activity_events_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_activity_events_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "brand_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_brand_relationships: {
        Row: {
          brand_customer_number: string | null
          brand_id: string
          created_at: string
          customer_since: string
          first_source: string | null
          id: string
          last_activity_at: string | null
          last_source: string | null
          master_person_id: string
          relationship_type: string
          status: string
          updated_at: string
        }
        Insert: {
          brand_customer_number?: string | null
          brand_id: string
          created_at?: string
          customer_since?: string
          first_source?: string | null
          id?: string
          last_activity_at?: string | null
          last_source?: string | null
          master_person_id: string
          relationship_type?: string
          status?: string
          updated_at?: string
        }
        Update: {
          brand_customer_number?: string | null
          brand_id?: string
          created_at?: string
          customer_since?: string
          first_source?: string | null
          id?: string
          last_activity_at?: string | null
          last_source?: string | null
          master_person_id?: string
          relationship_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_brand_relationships_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_brand_relationships_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
        ]
      }
      identity_keys: {
        Row: {
          created_at: string
          id: string
          identity_type: string
          master_person_id: string
          normalized_value: string
          source_system: string | null
          updated_at: string
          verification_status: string
        }
        Insert: {
          created_at?: string
          id?: string
          identity_type: string
          master_person_id: string
          normalized_value: string
          source_system?: string | null
          updated_at?: string
          verification_status?: string
        }
        Update: {
          created_at?: string
          id?: string
          identity_type?: string
          master_person_id?: string
          normalized_value?: string
          source_system?: string | null
          updated_at?: string
          verification_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "identity_keys_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
        ]
      }
      identity_merge_candidates: {
        Row: {
          confidence: number
          created_at: string
          id: string
          person_a_id: string
          person_b_id: string
          reason: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        Insert: {
          confidence?: number
          created_at?: string
          id?: string
          person_a_id: string
          person_b_id: string
          reason: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          confidence?: number
          created_at?: string
          id?: string
          person_a_id?: string
          person_b_id?: string
          reason?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "identity_merge_candidates_person_a_id_fkey"
            columns: ["person_a_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "identity_merge_candidates_person_b_id_fkey"
            columns: ["person_b_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
        ]
      }
      identity_merge_log: {
        Row: {
          actor_user_id: string | null
          created_at: string
          destination_person_id: string
          id: string
          reason: string | null
          source_person_id: string
        }
        Insert: {
          actor_user_id?: string | null
          created_at?: string
          destination_person_id: string
          id?: string
          reason?: string | null
          source_person_id: string
        }
        Update: {
          actor_user_id?: string | null
          created_at?: string
          destination_person_id?: string
          id?: string
          reason?: string | null
          source_person_id?: string
        }
        Relationships: []
      }
      integration_outbox_events: {
        Row: {
          attempt_count: number
          brand_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          event_type: string
          id: string
          idempotency_key: string | null
          last_attempt_at: string | null
          payload: Json
          processed_at: string | null
          site_id: string | null
          status: string
        }
        Insert: {
          attempt_count?: number
          brand_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type: string
          id?: string
          idempotency_key?: string | null
          last_attempt_at?: string | null
          payload?: Json
          processed_at?: string | null
          site_id?: string | null
          status?: string
        }
        Update: {
          attempt_count?: number
          brand_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type?: string
          id?: string
          idempotency_key?: string | null
          last_attempt_at?: string | null
          payload?: Json
          processed_at?: string | null
          site_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_outbox_events_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integration_outbox_events_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "brand_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_audiences: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          scope_id: string | null
          scope_type: Database["public"]["Enums"]["scope_type"]
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          scope_id?: string | null
          scope_type?: Database["public"]["Enums"]["scope_type"]
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          scope_id?: string | null
          scope_type?: Database["public"]["Enums"]["scope_type"]
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      marketing_campaigns: {
        Row: {
          audience_id: string | null
          brand_id: string | null
          campaign_type: string
          company_id: string
          created_at: string
          ends_at: string | null
          id: string
          name: string
          starts_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          audience_id?: string | null
          brand_id?: string | null
          campaign_type?: string
          company_id: string
          created_at?: string
          ends_at?: string | null
          id?: string
          name: string
          starts_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          audience_id?: string | null
          brand_id?: string | null
          campaign_type?: string
          company_id?: string
          created_at?: string
          ends_at?: string | null
          id?: string
          name?: string
          starts_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_campaigns_audience_id_fkey"
            columns: ["audience_id"]
            isOneToOne: false
            referencedRelation: "marketing_audiences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaigns_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaigns_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_touchpoints: {
        Row: {
          anonymous_session_id: string | null
          brand_id: string
          campaign_id: string | null
          content: string | null
          id: string
          landing_page: string | null
          master_person_id: string | null
          medium: string | null
          occurred_at: string
          referrer: string | null
          site_id: string | null
          source: string
        }
        Insert: {
          anonymous_session_id?: string | null
          brand_id: string
          campaign_id?: string | null
          content?: string | null
          id?: string
          landing_page?: string | null
          master_person_id?: string | null
          medium?: string | null
          occurred_at?: string
          referrer?: string | null
          site_id?: string | null
          source: string
        }
        Update: {
          anonymous_session_id?: string | null
          brand_id?: string
          campaign_id?: string | null
          content?: string | null
          id?: string
          landing_page?: string | null
          master_person_id?: string | null
          medium?: string | null
          occurred_at?: string
          referrer?: string | null
          site_id?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_touchpoints_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_touchpoints_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_touchpoints_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "brand_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      master_people: {
        Row: {
          country_code: string | null
          created_at: string
          display_name: string | null
          first_name: string | null
          id: string
          last_name: string | null
          last_seen_at: string | null
          preferred_language: string | null
          status: string
          updated_at: string
        }
        Insert: {
          country_code?: string | null
          created_at?: string
          display_name?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          last_seen_at?: string | null
          preferred_language?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          country_code?: string | null
          created_at?: string
          display_name?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          last_seen_at?: string | null
          preferred_language?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      person_contact_points: {
        Row: {
          created_at: string
          id: string
          is_primary: boolean
          is_verified: boolean
          master_person_id: string
          type: string
          updated_at: string
          value_display: string
          value_normalized: string
          verification_source: string | null
          verified_at: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          is_primary?: boolean
          is_verified?: boolean
          master_person_id: string
          type: string
          updated_at?: string
          value_display: string
          value_normalized: string
          verification_source?: string | null
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_primary?: boolean
          is_verified?: boolean
          master_person_id?: string
          type?: string
          updated_at?: string
          value_display?: string
          value_normalized?: string
          verification_source?: string | null
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "person_contact_points_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_users: {
        Row: {
          auth_user_id: string
          created_at: string
          id: string
          last_login_at: string | null
          master_person_id: string
          preferred_language: string | null
          status: string
          updated_at: string
        }
        Insert: {
          auth_user_id: string
          created_at?: string
          id?: string
          last_login_at?: string | null
          master_person_id: string
          preferred_language?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          auth_user_id?: string
          created_at?: string
          id?: string
          last_login_at?: string | null
          master_person_id?: string
          preferred_language?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "platform_users_master_person_id_fkey"
            columns: ["master_person_id"]
            isOneToOne: false
            referencedRelation: "master_people"
            referencedColumns: ["id"]
          },
        ]
      }
      role_assignments: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          scope_id: string | null
          scope_type: Database["public"]["Enums"]["scope_type"]
          user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          scope_id?: string | null
          scope_type?: Database["public"]["Enums"]["scope_type"]
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          scope_id?: string | null
          scope_type?: Database["public"]["Enums"]["scope_type"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      current_master_person_id: { Args: never; Returns: string }
      has_any_brand_role: {
        Args: {
          _brand_id: string
          _roles: Database["public"]["Enums"]["app_role"][]
          _user_id: string
        }
        Returns: boolean
      }
      has_any_platform_role: {
        Args: {
          _roles: Database["public"]["Enums"]["app_role"][]
          _user_id: string
        }
        Returns: boolean
      }
      has_brand_access: {
        Args: { _brand_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _scope_id: string
          _scope_type: Database["public"]["Enums"]["scope_type"]
          _user_id: string
        }
        Returns: boolean
      }
      is_platform_staff: { Args: { _user_id: string }; Returns: boolean }
    }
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
        | "customer"
      scope_type: "platform" | "company" | "brand" | "site"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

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
} as const
