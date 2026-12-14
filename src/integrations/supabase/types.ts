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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      _backup_partners_v1: {
        Row: {
          account_owner_id: string | null
          alert_notice_days: number | null
          assigned_manager_id: string | null
          company_name: string | null
          country: string | null
          created_at: string | null
          created_by: string | null
          health_score: number | null
          id: string | null
          is_active: boolean | null
          last_meeting_date: string | null
          legal_name: string | null
          meeting_cadence: string | null
          next_meeting_date: string | null
          notes: string | null
          number_of_clients: number | null
          onboarding_status: string | null
          partner_code: string | null
          partner_type: string | null
          partnership_level: string | null
          phone: string | null
          pipeline_value: number | null
          primary_contact_email: string | null
          primary_contact_name: string | null
          region: string | null
          relationship_status: string | null
          revenue_ytd: number | null
          start_date: string | null
          status: string | null
          tier_id: number | null
          total_revenue: number | null
          updated_at: string | null
          updated_by: string | null
          uses_manwinwin_database: boolean | null
          uses_own_database: boolean | null
          website: string | null
        }
        Insert: {
          account_owner_id?: string | null
          alert_notice_days?: number | null
          assigned_manager_id?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          health_score?: number | null
          id?: string | null
          is_active?: boolean | null
          last_meeting_date?: string | null
          legal_name?: string | null
          meeting_cadence?: string | null
          next_meeting_date?: string | null
          notes?: string | null
          number_of_clients?: number | null
          onboarding_status?: string | null
          partner_code?: string | null
          partner_type?: string | null
          partnership_level?: string | null
          phone?: string | null
          pipeline_value?: number | null
          primary_contact_email?: string | null
          primary_contact_name?: string | null
          region?: string | null
          relationship_status?: string | null
          revenue_ytd?: number | null
          start_date?: string | null
          status?: string | null
          tier_id?: number | null
          total_revenue?: number | null
          updated_at?: string | null
          updated_by?: string | null
          uses_manwinwin_database?: boolean | null
          uses_own_database?: boolean | null
          website?: string | null
        }
        Update: {
          account_owner_id?: string | null
          alert_notice_days?: number | null
          assigned_manager_id?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          health_score?: number | null
          id?: string | null
          is_active?: boolean | null
          last_meeting_date?: string | null
          legal_name?: string | null
          meeting_cadence?: string | null
          next_meeting_date?: string | null
          notes?: string | null
          number_of_clients?: number | null
          onboarding_status?: string | null
          partner_code?: string | null
          partner_type?: string | null
          partnership_level?: string | null
          phone?: string | null
          pipeline_value?: number | null
          primary_contact_email?: string | null
          primary_contact_name?: string | null
          region?: string | null
          relationship_status?: string | null
          revenue_ytd?: number | null
          start_date?: string | null
          status?: string | null
          tier_id?: number | null
          total_revenue?: number | null
          updated_at?: string | null
          updated_by?: string | null
          uses_manwinwin_database?: boolean | null
          uses_own_database?: boolean | null
          website?: string | null
        }
        Relationships: []
      }
      _backup_profiles_v1: {
        Row: {
          avatar_url: string | null
          certification_level: number | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string | null
          invitation_status: string | null
          is_active: boolean | null
          is_hq: boolean | null
          last_login_at: string | null
          onboarding_completion_pct: number | null
          partner_id: string | null
          phone: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          certification_level?: number | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string | null
          invitation_status?: string | null
          is_active?: boolean | null
          is_hq?: boolean | null
          last_login_at?: string | null
          onboarding_completion_pct?: number | null
          partner_id?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          certification_level?: number | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string | null
          invitation_status?: string | null
          is_active?: boolean | null
          is_hq?: boolean | null
          last_login_at?: string | null
          onboarding_completion_pct?: number | null
          partner_id?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      _backup_user_module_permissions_v1: {
        Row: {
          access_level: string | null
          created_at: string | null
          id: string | null
          module_key: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          access_level?: string | null
          created_at?: string | null
          id?: string | null
          module_key?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          access_level?: string | null
          created_at?: string | null
          id?: string | null
          module_key?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      _backup_user_roles_v1: {
        Row: {
          id: string | null
          role: Database["public"]["Enums"]["app_role"] | null
          user_id: string | null
        }
        Insert: {
          id?: string | null
          role?: Database["public"]["Enums"]["app_role"] | null
          user_id?: string | null
        }
        Update: {
          id?: string | null
          role?: Database["public"]["Enums"]["app_role"] | null
          user_id?: string | null
        }
        Relationships: []
      }
      academy_analytics_grants: {
        Row: {
          created_at: string
          granted_by: string | null
          id: string
          permission: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          granted_by?: string | null
          id?: string
          permission: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          id?: string
          permission?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      academy_asset_versions: {
        Row: {
          asset_id: string
          change_notes: string | null
          created_at: string
          created_by: string | null
          external_url: string | null
          file_path: string | null
          file_size: number | null
          id: string
          mime_type: string | null
          version: number
        }
        Insert: {
          asset_id: string
          change_notes?: string | null
          created_at?: string
          created_by?: string | null
          external_url?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          mime_type?: string | null
          version: number
        }
        Update: {
          asset_id?: string
          change_notes?: string | null
          created_at?: string
          created_by?: string | null
          external_url?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          mime_type?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "academy_asset_versions_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "academy_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_assets: {
        Row: {
          alt_text: string | null
          asset_key: string
          asset_type: string
          caption: string | null
          category: string
          created_at: string
          created_by: string | null
          current_version: number
          description: string | null
          external_url: string | null
          file_path: string | null
          file_size: number | null
          id: string
          mime_type: string | null
          settings: Json
          status: string
          tags: string[]
          title: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          alt_text?: string | null
          asset_key: string
          asset_type?: string
          caption?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          current_version?: number
          description?: string | null
          external_url?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          mime_type?: string | null
          settings?: Json
          status?: string
          tags?: string[]
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          alt_text?: string | null
          asset_key?: string
          asset_type?: string
          caption?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          current_version?: number
          description?: string | null
          external_url?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          mime_type?: string | null
          settings?: Json
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      academy_attempt_access_log: {
        Row: {
          attempt_id: string
          id: string
          included_correct_answers: boolean
          subject_user_id: string | null
          viewed_at: string
          viewer_id: string
        }
        Insert: {
          attempt_id: string
          id?: string
          included_correct_answers?: boolean
          subject_user_id?: string | null
          viewed_at?: string
          viewer_id: string
        }
        Update: {
          attempt_id?: string
          id?: string
          included_correct_answers?: boolean
          subject_user_id?: string | null
          viewed_at?: string
          viewer_id?: string
        }
        Relationships: []
      }
      academy_attempt_answers: {
        Row: {
          answered_at: string
          attempt_id: string
          awarded_score: number
          id: string
          is_correct: boolean | null
          question_id: string
          selected_answer_json: Json | null
        }
        Insert: {
          answered_at?: string
          attempt_id: string
          awarded_score?: number
          id?: string
          is_correct?: boolean | null
          question_id: string
          selected_answer_json?: Json | null
        }
        Update: {
          answered_at?: string
          attempt_id?: string
          awarded_score?: number
          id?: string
          is_correct?: boolean | null
          question_id?: string
          selected_answer_json?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "academy_attempt_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "academy_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_attempt_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "academy_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_attempt_snapshots: {
        Row: {
          attempt_id: string
          category: string
          correct_answer_json: Json
          created_at: string
          difficulty: string
          explanation: string | null
          mission_id: string | null
          mission_title: string | null
          module_id: string
          module_version: number
          options_json: Json
          position: number
          question_code: string
          question_id: string
          question_text: string
          question_type: string
          question_version: number
          scenario_text: string | null
          weight: number
        }
        Insert: {
          attempt_id: string
          category: string
          correct_answer_json?: Json
          created_at?: string
          difficulty: string
          explanation?: string | null
          mission_id?: string | null
          mission_title?: string | null
          module_id: string
          module_version?: number
          options_json?: Json
          position: number
          question_code: string
          question_id: string
          question_text: string
          question_type: string
          question_version?: number
          scenario_text?: string | null
          weight?: number
        }
        Update: {
          attempt_id?: string
          category?: string
          correct_answer_json?: Json
          created_at?: string
          difficulty?: string
          explanation?: string | null
          mission_id?: string | null
          mission_title?: string | null
          module_id?: string
          module_version?: number
          options_json?: Json
          position?: number
          question_code?: string
          question_id?: string
          question_text?: string
          question_type?: string
          question_version?: number
          scenario_text?: string | null
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "academy_attempt_snapshots_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "academy_attempts"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_attempts: {
        Row: {
          attempt_number: number
          category_scores_json: Json
          created_at: string
          expires_at: string
          generated_question_ids: string[]
          id: string
          module_id: string
          next_attempt_at: string | null
          passed: boolean
          raw_score: number
          scenario_score: number | null
          started_at: string
          status: string
          submitted_at: string | null
          updated_at: string
          user_id: string
          weighted_score: number
        }
        Insert: {
          attempt_number: number
          category_scores_json?: Json
          created_at?: string
          expires_at: string
          generated_question_ids?: string[]
          id?: string
          module_id: string
          next_attempt_at?: string | null
          passed?: boolean
          raw_score?: number
          scenario_score?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id: string
          weighted_score?: number
        }
        Update: {
          attempt_number?: number
          category_scores_json?: Json
          created_at?: string
          expires_at?: string
          generated_question_ids?: string[]
          id?: string
          module_id?: string
          next_attempt_at?: string | null
          passed?: boolean
          raw_score?: number
          scenario_score?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
          weighted_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "academy_attempts_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_certifications: {
        Row: {
          attempt_id: string | null
          certificate_reference: string
          created_at: string
          id: string
          issued_at: string
          module_id: string
          module_version: number
          scenario_score: number | null
          score: number
          status: string
          user_id: string
        }
        Insert: {
          attempt_id?: string | null
          certificate_reference: string
          created_at?: string
          id?: string
          issued_at?: string
          module_id: string
          module_version?: number
          scenario_score?: number | null
          score: number
          status?: string
          user_id: string
        }
        Update: {
          attempt_id?: string | null
          certificate_reference?: string
          created_at?: string
          id?: string
          issued_at?: string
          module_id?: string
          module_version?: number
          scenario_score?: number | null
          score?: number
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_certifications_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "academy_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_certifications_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_learning_events: {
        Row: {
          client_event_id: string
          created_at: string
          event_name: string
          id: string
          mission_id: string
          module_id: string
          occurred_at: string
          properties: Json
          session_id: string
          step_id: string | null
          user_id: string
        }
        Insert: {
          client_event_id: string
          created_at?: string
          event_name: string
          id?: string
          mission_id: string
          module_id: string
          occurred_at?: string
          properties?: Json
          session_id: string
          step_id?: string | null
          user_id?: string
        }
        Update: {
          client_event_id?: string
          created_at?: string
          event_name?: string
          id?: string
          mission_id?: string
          module_id?: string
          occurred_at?: string
          properties?: Json
          session_id?: string
          step_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_learning_events_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "academy_missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_learning_events_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_mission_progress: {
        Row: {
          checklist_state: Json
          completed_at: string | null
          created_at: string
          id: string
          is_completed: boolean
          mission_id: string
          module_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          checklist_state?: Json
          completed_at?: string | null
          created_at?: string
          id?: string
          is_completed?: boolean
          mission_id: string
          module_id: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          checklist_state?: Json
          completed_at?: string | null
          created_at?: string
          id?: string
          is_completed?: boolean
          mission_id?: string
          module_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_mission_progress_mission_module_fkey"
            columns: ["mission_id", "module_id"]
            isOneToOne: false
            referencedRelation: "academy_missions"
            referencedColumns: ["id", "module_id"]
          },
          {
            foreignKeyName: "academy_mission_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_missions: {
        Row: {
          content_json: Json | null
          content_markdown: string | null
          created_at: string
          estimated_duration_minutes: number
          id: string
          is_locked: boolean
          is_required: boolean
          item_kind: string
          mission_number: number
          module_id: string
          short_description: string | null
          slug: string
          sort_order: number
          status: string
          title: string
          updated_at: string
          version: number
        }
        Insert: {
          content_json?: Json | null
          content_markdown?: string | null
          created_at?: string
          estimated_duration_minutes?: number
          id?: string
          is_locked?: boolean
          is_required?: boolean
          item_kind?: string
          mission_number?: number
          module_id: string
          short_description?: string | null
          slug: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
          version?: number
        }
        Update: {
          content_json?: Json | null
          content_markdown?: string | null
          created_at?: string
          estimated_duration_minutes?: number
          id?: string
          is_locked?: boolean
          is_required?: boolean
          item_kind?: string
          mission_number?: number
          module_id?: string
          short_description?: string | null
          slug?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "academy_missions_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_module_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          module_id: string
          progress_pct: number
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          module_id: string
          progress_pct?: number
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          module_id?: string
          progress_pct?: number
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_module_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_modules: {
        Row: {
          certification_enabled: boolean
          certification_settings: Json
          created_at: string
          difficulty: string
          estimated_duration_minutes: number
          full_description: string | null
          id: string
          phase_id: string | null
          short_description: string | null
          slug: string
          sort_order: number
          status: string
          title: string
          updated_at: string
          version: number
        }
        Insert: {
          certification_enabled?: boolean
          certification_settings?: Json
          created_at?: string
          difficulty?: string
          estimated_duration_minutes?: number
          full_description?: string | null
          id?: string
          phase_id?: string | null
          short_description?: string | null
          slug: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
          version?: number
        }
        Update: {
          certification_enabled?: boolean
          certification_settings?: Json
          created_at?: string
          difficulty?: string
          estimated_duration_minutes?: number
          full_description?: string | null
          id?: string
          phase_id?: string | null
          short_description?: string | null
          slug?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "academy_modules_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "academy_phases"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_phases: {
        Row: {
          created_at: string
          description: string | null
          id: string
          sort_order: number
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      academy_questions: {
        Row: {
          category: string
          correct_answer_json: Json
          created_at: string
          difficulty: string
          explanation: string | null
          id: string
          is_mandatory: boolean
          mission_id: string | null
          module_id: string
          options_json: Json
          question_code: string
          question_text: string
          question_type: string
          scenario_group: string | null
          scenario_text: string | null
          status: string
          tags_json: Json
          updated_at: string
          version: number
          weight: number
        }
        Insert: {
          category: string
          correct_answer_json: Json
          created_at?: string
          difficulty: string
          explanation?: string | null
          id?: string
          is_mandatory?: boolean
          mission_id?: string | null
          module_id: string
          options_json?: Json
          question_code: string
          question_text: string
          question_type: string
          scenario_group?: string | null
          scenario_text?: string | null
          status?: string
          tags_json?: Json
          updated_at?: string
          version?: number
          weight?: number
        }
        Update: {
          category?: string
          correct_answer_json?: Json
          created_at?: string
          difficulty?: string
          explanation?: string | null
          id?: string
          is_mandatory?: boolean
          mission_id?: string | null
          module_id?: string
          options_json?: Json
          question_code?: string
          question_text?: string
          question_type?: string
          scenario_group?: string | null
          scenario_text?: string | null
          status?: string
          tags_json?: Json
          updated_at?: string
          version?: number
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "academy_questions_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "academy_missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_questions_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_resources: {
        Row: {
          content: string | null
          created_at: string
          description: string | null
          external_url: string | null
          file_path: string | null
          id: string
          is_downloadable: boolean
          mission_id: string | null
          module_id: string | null
          resource_type: string
          sort_order: number
          status: string
          title: string
          updated_at: string
          version: string | null
        }
        Insert: {
          content?: string | null
          created_at?: string
          description?: string | null
          external_url?: string | null
          file_path?: string | null
          id?: string
          is_downloadable?: boolean
          mission_id?: string | null
          module_id?: string | null
          resource_type?: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
          version?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          description?: string | null
          external_url?: string | null
          file_path?: string | null
          id?: string
          is_downloadable?: boolean
          mission_id?: string | null
          module_id?: string | null
          resource_type?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academy_resources_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "academy_missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_resources_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "academy_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      agreed_next_steps: {
        Row: {
          agreed_at: string | null
          agreed_with_customer: boolean
          completed_at: string | null
          created_at: string
          created_by: string | null
          customer_contact_email: string | null
          customer_contact_name: string | null
          deal_id: string | null
          due_at: string | null
          id: string
          internal_owner_user_id: string | null
          lead_id: string | null
          notes: string | null
          source_activity: string | null
          status: string
          step_type: string | null
          title: string
          updated_at: string
        }
        Insert: {
          agreed_at?: string | null
          agreed_with_customer?: boolean
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          customer_contact_email?: string | null
          customer_contact_name?: string | null
          deal_id?: string | null
          due_at?: string | null
          id?: string
          internal_owner_user_id?: string | null
          lead_id?: string | null
          notes?: string | null
          source_activity?: string | null
          status?: string
          step_type?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          agreed_at?: string | null
          agreed_with_customer?: boolean
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          customer_contact_email?: string | null
          customer_contact_name?: string | null
          deal_id?: string | null
          due_at?: string | null
          id?: string
          internal_owner_user_id?: string | null
          lead_id?: string | null
          notes?: string | null
          source_activity?: string | null
          status?: string
          step_type?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agreed_next_steps_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreed_next_steps_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreed_next_steps_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreed_next_steps_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
          {
            foreignKeyName: "agreed_next_steps_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "incoming_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      announcements: {
        Row: {
          archived_at: string | null
          audience_scope: string | null
          body: string | null
          category: string | null
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          partner_id: string | null
          pinned: boolean
          published_at: string | null
          published_by: string | null
          status: string
          summary: string | null
          target_audience: string
          target_country: string | null
          target_partnership_level: string | null
          title: string
          updated_at: string
        }
        Insert: {
          archived_at?: string | null
          audience_scope?: string | null
          body?: string | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          partner_id?: string | null
          pinned?: boolean
          published_at?: string | null
          published_by?: string | null
          status?: string
          summary?: string | null
          target_audience?: string
          target_country?: string | null
          target_partnership_level?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          audience_scope?: string | null
          body?: string | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          partner_id?: string | null
          pinned?: boolean
          published_at?: string | null
          published_by?: string | null
          status?: string
          summary?: string | null
          target_audience?: string
          target_country?: string | null
          target_partnership_level?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "announcements_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "announcements_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action_type: string
          entity_id: string | null
          entity_type: string
          id: string
          ip_address: string | null
          new_value: Json | null
          notes: string | null
          old_value: Json | null
          performed_at: string | null
          performed_by: string | null
        }
        Insert: {
          action_type: string
          entity_id?: string | null
          entity_type: string
          id?: string
          ip_address?: string | null
          new_value?: Json | null
          notes?: string | null
          old_value?: Json | null
          performed_at?: string | null
          performed_by?: string | null
        }
        Update: {
          action_type?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          ip_address?: string | null
          new_value?: Json | null
          notes?: string | null
          old_value?: Json | null
          performed_at?: string | null
          performed_by?: string | null
        }
        Relationships: []
      }
      client_audit_logs: {
        Row: {
          action: string
          changed_by: string | null
          client_id: string
          created_at: string
          field_name: string | null
          id: string
          new_value: string | null
          old_value: string | null
        }
        Insert: {
          action: string
          changed_by?: string | null
          client_id: string
          created_at?: string
          field_name?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Update: {
          action?: string
          changed_by?: string | null
          client_id?: string
          created_at?: string
          field_name?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_audit_logs_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_contacts: {
        Row: {
          client_id: string
          contact_name: string
          created_at: string
          email: string | null
          id: string
          is_primary: boolean
          mobile: string | null
          notes: string | null
          phone: string | null
          role_function: string | null
        }
        Insert: {
          client_id: string
          contact_name: string
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          mobile?: string | null
          notes?: string | null
          phone?: string | null
          role_function?: string | null
        }
        Update: {
          client_id?: string
          contact_name?: string
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          mobile?: string | null
          notes?: string | null
          phone?: string | null
          role_function?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_contacts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_credentials: {
        Row: {
          admin_notes: string | null
          client_id: string
          created_at: string
          environment_type: string | null
          id: string
          login: string | null
          password_secret: string | null
          system_url: string | null
          updated_at: string
          username: string | null
        }
        Insert: {
          admin_notes?: string | null
          client_id: string
          created_at?: string
          environment_type?: string | null
          id?: string
          login?: string | null
          password_secret?: string | null
          system_url?: string | null
          updated_at?: string
          username?: string | null
        }
        Update: {
          admin_notes?: string | null
          client_id?: string
          created_at?: string
          environment_type?: string | null
          id?: string
          login?: string | null
          password_secret?: string | null
          system_url?: string | null
          updated_at?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_credentials_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_notes: {
        Row: {
          client_id: string
          content: string
          created_at: string
          created_by: string | null
          id: string
          note_type: string | null
        }
        Insert: {
          client_id: string
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          note_type?: string | null
        }
        Update: {
          client_id?: string
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          note_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_notes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_revenue_history: {
        Row: {
          amount: number
          client_id: string
          contract_id: string | null
          created_at: string
          currency: string
          id: string
          notes: string | null
          partner_id: string | null
          proposal_id: string | null
          renewal_id: string | null
          revenue_date: string
          revenue_type: string
          source: string
          source_reference: string | null
          updated_at: string
        }
        Insert: {
          amount: number
          client_id: string
          contract_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          partner_id?: string | null
          proposal_id?: string | null
          renewal_id?: string | null
          revenue_date: string
          revenue_type: string
          source?: string
          source_reference?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          client_id?: string
          contract_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          partner_id?: string | null
          proposal_id?: string | null
          renewal_id?: string | null
          revenue_date?: string
          revenue_type?: string
          source?: string
          source_reference?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_revenue_history_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_revenue_history_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_revenue_history_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "client_revenue_history_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_revenue_history_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "client_revenue_history_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_revenue_history_renewal_id_fkey"
            columns: ["renewal_id"]
            isOneToOne: false
            referencedRelation: "renewals"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          account_manager: string | null
          account_manager_id: string | null
          address: string | null
          auto_update: boolean
          award_reference: string | null
          city: string | null
          client_code: string
          cloud_onpremise: string | null
          commercial_name: string
          country: string | null
          created_at: string
          current_version: string | null
          email: string | null
          fax: string | null
          first_installation_date: string | null
          first_installed_version: string | null
          has_custom_reports: boolean
          has_custom_routine: boolean
          id: string
          installation_location: string | null
          is_hq_direct: boolean
          is_inactive: boolean
          is_premium: boolean
          license_type: string | null
          manager_owner: string | null
          manager_owner_id: string | null
          observations: string | null
          partner_id: string | null
          partner_uuid: string | null
          phone: string | null
          postal_code: string | null
          product_type: string | null
          sector: string | null
          short_name: string | null
          source_deal_id: string | null
          source_proposal_id: string | null
          state_region: string | null
          status: string
          updated_at: string
          website: string | null
        }
        Insert: {
          account_manager?: string | null
          account_manager_id?: string | null
          address?: string | null
          auto_update?: boolean
          award_reference?: string | null
          city?: string | null
          client_code: string
          cloud_onpremise?: string | null
          commercial_name: string
          country?: string | null
          created_at?: string
          current_version?: string | null
          email?: string | null
          fax?: string | null
          first_installation_date?: string | null
          first_installed_version?: string | null
          has_custom_reports?: boolean
          has_custom_routine?: boolean
          id?: string
          installation_location?: string | null
          is_hq_direct?: boolean
          is_inactive?: boolean
          is_premium?: boolean
          license_type?: string | null
          manager_owner?: string | null
          manager_owner_id?: string | null
          observations?: string | null
          partner_id?: string | null
          partner_uuid?: string | null
          phone?: string | null
          postal_code?: string | null
          product_type?: string | null
          sector?: string | null
          short_name?: string | null
          source_deal_id?: string | null
          source_proposal_id?: string | null
          state_region?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          account_manager?: string | null
          account_manager_id?: string | null
          address?: string | null
          auto_update?: boolean
          award_reference?: string | null
          city?: string | null
          client_code?: string
          cloud_onpremise?: string | null
          commercial_name?: string
          country?: string | null
          created_at?: string
          current_version?: string | null
          email?: string | null
          fax?: string | null
          first_installation_date?: string | null
          first_installed_version?: string | null
          has_custom_reports?: boolean
          has_custom_routine?: boolean
          id?: string
          installation_location?: string | null
          is_hq_direct?: boolean
          is_inactive?: boolean
          is_premium?: boolean
          license_type?: string | null
          manager_owner?: string | null
          manager_owner_id?: string | null
          observations?: string | null
          partner_id?: string | null
          partner_uuid?: string | null
          phone?: string | null
          postal_code?: string | null
          product_type?: string | null
          sector?: string | null
          short_name?: string | null
          source_deal_id?: string | null
          source_proposal_id?: string | null
          state_region?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clients_account_manager_id_fkey"
            columns: ["account_manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clients_account_manager_id_fkey"
            columns: ["account_manager_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "clients_account_manager_id_fkey"
            columns: ["account_manager_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "clients_manager_owner_id_fkey"
            columns: ["manager_owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clients_manager_owner_id_fkey"
            columns: ["manager_owner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "clients_manager_owner_id_fkey"
            columns: ["manager_owner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "clients_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "clients_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clients_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "clients_source_proposal_id_fkey"
            columns: ["source_proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      commercial_addition_fulfillments: {
        Row: {
          accepted_at: string
          accepted_by: string
          activated_at: string | null
          activated_by: string | null
          activation_snapshot: Json | null
          annual_after: number
          annual_before: number
          annual_increase: number
          awarded_snapshot: Json
          client_id: string
          contract_id: string
          license_id: string
          payment_reference: string | null
          proposal_id: string
          requires_license_activation: boolean
          source_snapshot: Json
        }
        Insert: {
          accepted_at?: string
          accepted_by: string
          activated_at?: string | null
          activated_by?: string | null
          activation_snapshot?: Json | null
          annual_after: number
          annual_before: number
          annual_increase: number
          awarded_snapshot: Json
          client_id: string
          contract_id: string
          license_id: string
          payment_reference?: string | null
          proposal_id: string
          requires_license_activation?: boolean
          source_snapshot: Json
        }
        Update: {
          accepted_at?: string
          accepted_by?: string
          activated_at?: string | null
          activated_by?: string | null
          activation_snapshot?: Json | null
          annual_after?: number
          annual_before?: number
          annual_increase?: number
          awarded_snapshot?: Json
          client_id?: string
          contract_id?: string
          license_id?: string
          payment_reference?: string | null
          proposal_id?: string
          requires_license_activation?: boolean
          source_snapshot?: Json
        }
        Relationships: [
          {
            foreignKeyName: "commercial_addition_fulfillments_accepted_by_fkey"
            columns: ["accepted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_addition_fulfillments_accepted_by_fkey"
            columns: ["accepted_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "commercial_addition_fulfillments_accepted_by_fkey"
            columns: ["accepted_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "commercial_addition_fulfillments_activated_by_fkey"
            columns: ["activated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_addition_fulfillments_activated_by_fkey"
            columns: ["activated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "commercial_addition_fulfillments_activated_by_fkey"
            columns: ["activated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "commercial_addition_fulfillments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_addition_fulfillments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_addition_fulfillments_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_addition_fulfillments_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: true
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      commercial_addition_terms_approvals: {
        Row: {
          authorized_at: string
          authorized_by: string
          fingerprint: string
          proposal_id: string
        }
        Insert: {
          authorized_at?: string
          authorized_by: string
          fingerprint: string
          proposal_id: string
        }
        Update: {
          authorized_at?: string
          authorized_by?: string
          fingerprint?: string
          proposal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commercial_addition_terms_approvals_authorized_by_fkey"
            columns: ["authorized_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_addition_terms_approvals_authorized_by_fkey"
            columns: ["authorized_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "commercial_addition_terms_approvals_authorized_by_fkey"
            columns: ["authorized_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "commercial_addition_terms_approvals_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: true
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      commissions: {
        Row: {
          approved_at: string | null
          commission_type: string
          commission_value: number | null
          created_at: string
          deal_id: string | null
          id: string
          notes: string | null
          paid_at: string | null
          partner_id: string
          partner_margin_pct: number | null
          payment_status: string
          services_revenue: number | null
          software_revenue: number | null
        }
        Insert: {
          approved_at?: string | null
          commission_type?: string
          commission_value?: number | null
          created_at?: string
          deal_id?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          partner_id: string
          partner_margin_pct?: number | null
          payment_status?: string
          services_revenue?: number | null
          software_revenue?: number | null
        }
        Update: {
          approved_at?: string | null
          commission_type?: string
          commission_value?: number | null
          created_at?: string
          deal_id?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          partner_id?: string
          partner_margin_pct?: number | null
          payment_status?: string
          services_revenue?: number | null
          software_revenue?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "commissions_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
        ]
      }
      community_comments: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          is_official_hq_reply: boolean
          post_id: string
          updated_at: string
        }
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_official_hq_reply?: boolean
          post_id: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_official_hq_reply?: boolean
          post_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          answered_at: string | null
          body: string | null
          category: string
          closed_at: string | null
          created_at: string
          created_by: string | null
          id: string
          partner_id: string | null
          pinned: boolean
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          answered_at?: string | null
          body?: string | null
          category?: string
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          partner_id?: string | null
          pinned?: boolean
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          answered_at?: string | null
          body?: string | null
          category?: string
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          partner_id?: string | null
          pinned?: boolean
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contract_lines: {
        Row: {
          amount: number
          billing_frequency: string | null
          client_id: string
          contract_id: string
          created_at: string
          currency: string
          description: string
          end_date: string | null
          id: string
          line_type: string
          notes: string | null
          pricing_snapshot: Json | null
          related_license_id: string | null
          related_module_id: string | null
          related_plugin_id: string | null
          renewal_amount: number | null
          source: string
          source_item_id: string | null
          start_date: string | null
          updated_at: string
        }
        Insert: {
          amount?: number
          billing_frequency?: string | null
          client_id: string
          contract_id: string
          created_at?: string
          currency?: string
          description: string
          end_date?: string | null
          id?: string
          line_type: string
          notes?: string | null
          pricing_snapshot?: Json | null
          related_license_id?: string | null
          related_module_id?: string | null
          related_plugin_id?: string | null
          renewal_amount?: number | null
          source?: string
          source_item_id?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          billing_frequency?: string | null
          client_id?: string
          contract_id?: string
          created_at?: string
          currency?: string
          description?: string
          end_date?: string | null
          id?: string
          line_type?: string
          notes?: string | null
          pricing_snapshot?: Json | null
          related_license_id?: string | null
          related_module_id?: string | null
          related_plugin_id?: string | null
          renewal_amount?: number | null
          source?: string
          source_item_id?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_lines_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_lines_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_lines_related_license_id_fkey"
            columns: ["related_license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_lines_related_module_id_fkey"
            columns: ["related_module_id"]
            isOneToOne: false
            referencedRelation: "modules_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_lines_related_plugin_id_fkey"
            columns: ["related_plugin_id"]
            isOneToOne: false
            referencedRelation: "plugins_catalog"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          billing_notes: string | null
          calculated_total: number | null
          client_id: string
          contract_end_date: string | null
          contract_mode: string | null
          contract_start_date: string | null
          contract_value: number | null
          created_at: string
          currency: string | null
          hosting_value: number | null
          id: string
          invoiced_value: number | null
          is_imported: boolean
          manual_adjustment_amount: number
          mww_web_value: number | null
          notice_period_days: number | null
          num_installments: number | null
          observations: string | null
          partner_revenue_split: number | null
          price_table_reference: string | null
          renewal_freeze_notes: string | null
          renewal_increase_pct: number | null
          sat_value: number | null
          source_proposal_id: string | null
          total_value: number | null
          updated_at: string
        }
        Insert: {
          billing_notes?: string | null
          calculated_total?: number | null
          client_id: string
          contract_end_date?: string | null
          contract_mode?: string | null
          contract_start_date?: string | null
          contract_value?: number | null
          created_at?: string
          currency?: string | null
          hosting_value?: number | null
          id?: string
          invoiced_value?: number | null
          is_imported?: boolean
          manual_adjustment_amount?: number
          mww_web_value?: number | null
          notice_period_days?: number | null
          num_installments?: number | null
          observations?: string | null
          partner_revenue_split?: number | null
          price_table_reference?: string | null
          renewal_freeze_notes?: string | null
          renewal_increase_pct?: number | null
          sat_value?: number | null
          source_proposal_id?: string | null
          total_value?: number | null
          updated_at?: string
        }
        Update: {
          billing_notes?: string | null
          calculated_total?: number | null
          client_id?: string
          contract_end_date?: string | null
          contract_mode?: string | null
          contract_start_date?: string | null
          contract_value?: number | null
          created_at?: string
          currency?: string | null
          hosting_value?: number | null
          id?: string
          invoiced_value?: number | null
          is_imported?: boolean
          manual_adjustment_amount?: number
          mww_web_value?: number | null
          notice_period_days?: number | null
          num_installments?: number | null
          observations?: string | null
          partner_revenue_split?: number | null
          price_table_reference?: string | null
          renewal_freeze_notes?: string | null
          renewal_increase_pct?: number | null
          sat_value?: number | null
          source_proposal_id?: string | null
          total_value?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_source_proposal_id_fkey"
            columns: ["source_proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_explorer_audit: {
        Row: {
          action: string
          actor: string | null
          after_data: Json | null
          before_data: Json | null
          id: number
          occurred_at: string
          record_id: string
          source_table: string
        }
        Insert: {
          action: string
          actor?: string | null
          after_data?: Json | null
          before_data?: Json | null
          id?: never
          occurred_at?: string
          record_id: string
          source_table: string
        }
        Update: {
          action?: string
          actor?: string | null
          after_data?: Json | null
          before_data?: Json | null
          id?: never
          occurred_at?: string
          record_id?: string
          source_table?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_explorer_audit_actor_fkey"
            columns: ["actor"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_explorer_audit_actor_fkey"
            columns: ["actor"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "customer_explorer_audit_actor_fkey"
            columns: ["actor"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      customer_explorer_directory: {
        Row: {
          active: boolean | null
          client_id: string
          client_key: string
          contact_email: string | null
          contact_name: string
          country: string | null
          evidence_note: string | null
          evidence_status: string
          id: string
          name: string
          partner: string
          sector: string | null
          source_id: string
          source_kind: string
          synced_at: string
          validated_at: string | null
          validated_by: string | null
          visible: boolean
        }
        Insert: {
          active?: boolean | null
          client_id: string
          client_key: string
          contact_email?: string | null
          contact_name: string
          country?: string | null
          evidence_note?: string | null
          evidence_status: string
          id: string
          name: string
          partner: string
          sector?: string | null
          source_id: string
          source_kind: string
          synced_at?: string
          validated_at?: string | null
          validated_by?: string | null
          visible: boolean
        }
        Update: {
          active?: boolean | null
          client_id?: string
          client_key?: string
          contact_email?: string | null
          contact_name?: string
          country?: string | null
          evidence_note?: string | null
          evidence_status?: string
          id?: string
          name?: string
          partner?: string
          sector?: string | null
          source_id?: string
          source_kind?: string
          synced_at?: string
          validated_at?: string | null
          validated_by?: string | null
          visible?: boolean
        }
        Relationships: []
      }
      customer_explorer_hq: {
        Row: {
          active: boolean | null
          client_id: string
          client_key: string | null
          country: string
          evidence_note: string | null
          evidence_status: string
          id: string
          name: string
          sector: string | null
          updated_at: string
          validated_at: string | null
          validated_by: string | null
          visible: boolean
        }
        Insert: {
          active?: boolean | null
          client_id: string
          client_key?: string | null
          country: string
          evidence_note?: string | null
          evidence_status?: string
          id?: string
          name: string
          sector?: string | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          visible?: boolean
        }
        Update: {
          active?: boolean | null
          client_id?: string
          client_key?: string | null
          country?: string
          evidence_note?: string | null
          evidence_status?: string
          id?: string
          name?: string
          sector?: string | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          visible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "customer_explorer_hq_validated_by_fkey"
            columns: ["validated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_explorer_hq_validated_by_fkey"
            columns: ["validated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "customer_explorer_hq_validated_by_fkey"
            columns: ["validated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      customer_explorer_media: {
        Row: {
          case_study: Json | null
          client_key: string
          logo_dark: boolean
          logo_path: string | null
          updated_at: string
          updated_by: string | null
          website_reviewed_at: string | null
          website_source: string | null
          website_url: string | null
        }
        Insert: {
          case_study?: Json | null
          client_key: string
          logo_dark?: boolean
          logo_path?: string | null
          updated_at?: string
          updated_by?: string | null
          website_reviewed_at?: string | null
          website_source?: string | null
          website_url?: string | null
        }
        Update: {
          case_study?: Json | null
          client_key?: string
          logo_dark?: boolean
          logo_path?: string | null
          updated_at?: string
          updated_by?: string | null
          website_reviewed_at?: string | null
          website_source?: string | null
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_explorer_media_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_explorer_media_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "customer_explorer_media_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      customer_explorer_overrides: {
        Row: {
          client_id: string
          evidence_note: string | null
          evidence_status: string
          sector: string | null
          updated_at: string
          validated_at: string | null
          validated_by: string | null
          visible: boolean
        }
        Insert: {
          client_id: string
          evidence_note?: string | null
          evidence_status?: string
          sector?: string | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          visible?: boolean
        }
        Update: {
          client_id?: string
          evidence_note?: string | null
          evidence_status?: string
          sector?: string | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          visible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "customer_explorer_overrides_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_explorer_overrides_validated_by_fkey"
            columns: ["validated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_explorer_overrides_validated_by_fkey"
            columns: ["validated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "customer_explorer_overrides_validated_by_fkey"
            columns: ["validated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      deal_activities: {
        Row: {
          activity_date: string | null
          activity_type: string
          created_at: string
          deal_id: string
          description: string | null
          external_note_id: string | null
          id: string
          linked_proposal_id: string | null
          linked_task_id: string | null
          participants: string[] | null
          performed_by: string | null
          performed_by_user_id: string | null
          source_created_at: string | null
          source_system: string | null
          source_updated_at: string | null
          subject: string | null
          sync_read_only: boolean
          tags: string[] | null
        }
        Insert: {
          activity_date?: string | null
          activity_type?: string
          created_at?: string
          deal_id: string
          description?: string | null
          external_note_id?: string | null
          id?: string
          linked_proposal_id?: string | null
          linked_task_id?: string | null
          participants?: string[] | null
          performed_by?: string | null
          performed_by_user_id?: string | null
          source_created_at?: string | null
          source_system?: string | null
          source_updated_at?: string | null
          subject?: string | null
          sync_read_only?: boolean
          tags?: string[] | null
        }
        Update: {
          activity_date?: string | null
          activity_type?: string
          created_at?: string
          deal_id?: string
          description?: string | null
          external_note_id?: string | null
          id?: string
          linked_proposal_id?: string | null
          linked_task_id?: string | null
          participants?: string[] | null
          performed_by?: string | null
          performed_by_user_id?: string | null
          source_created_at?: string | null
          source_system?: string | null
          source_updated_at?: string | null
          subject?: string | null
          sync_read_only?: boolean
          tags?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "deal_activities_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_activities_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_activities_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_activities_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
          {
            foreignKeyName: "deal_activities_performed_by_user_id_fkey"
            columns: ["performed_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_activities_performed_by_user_id_fkey"
            columns: ["performed_by_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "deal_activities_performed_by_user_id_fkey"
            columns: ["performed_by_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      deal_contacts: {
        Row: {
          contact_name: string
          created_at: string
          deal_id: string
          email: string | null
          external_contact_id: string | null
          id: string
          is_decision_maker: boolean | null
          notes: string | null
          phone: string | null
          role: string | null
          source_system: string | null
          source_updated_at: string | null
          sync_read_only: boolean
        }
        Insert: {
          contact_name: string
          created_at?: string
          deal_id: string
          email?: string | null
          external_contact_id?: string | null
          id?: string
          is_decision_maker?: boolean | null
          notes?: string | null
          phone?: string | null
          role?: string | null
          source_system?: string | null
          source_updated_at?: string | null
          sync_read_only?: boolean
        }
        Update: {
          contact_name?: string
          created_at?: string
          deal_id?: string
          email?: string | null
          external_contact_id?: string | null
          id?: string
          is_decision_maker?: boolean | null
          notes?: string | null
          phone?: string | null
          role?: string | null
          source_system?: string | null
          source_updated_at?: string | null
          sync_read_only?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "deal_contacts_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_contacts_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_contacts_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_contacts_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
        ]
      }
      deal_registrations: {
        Row: {
          conflict_deal_id: string | null
          deal_id: string
          id: string
          notes: string | null
          partner_id: string
          registration_status: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          submitted_at: string
        }
        Insert: {
          conflict_deal_id?: string | null
          deal_id: string
          id?: string
          notes?: string | null
          partner_id: string
          registration_status?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          submitted_at?: string
        }
        Update: {
          conflict_deal_id?: string | null
          deal_id?: string
          id?: string
          notes?: string | null
          partner_id?: string
          registration_status?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_registrations_conflict_deal_id_fkey"
            columns: ["conflict_deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_registrations_conflict_deal_id_fkey"
            columns: ["conflict_deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_registrations_conflict_deal_id_fkey"
            columns: ["conflict_deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_registrations_conflict_deal_id_fkey"
            columns: ["conflict_deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
          {
            foreignKeyName: "deal_registrations_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_registrations_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_registrations_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_registrations_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
        ]
      }
      deal_tasks: {
        Row: {
          assigned_to: string | null
          assigned_user_id: string | null
          category: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          deal_id: string
          description: string | null
          due_date: string | null
          id: string
          is_completed: boolean | null
          priority: string
          status: string
          title: string
        }
        Insert: {
          assigned_to?: string | null
          assigned_user_id?: string | null
          category?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          deal_id: string
          description?: string | null
          due_date?: string | null
          id?: string
          is_completed?: boolean | null
          priority?: string
          status?: string
          title: string
        }
        Update: {
          assigned_to?: string | null
          assigned_user_id?: string | null
          category?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          deal_id?: string
          description?: string | null
          due_date?: string | null
          id?: string
          is_completed?: boolean | null
          priority?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_tasks_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_tasks_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_tasks_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_tasks_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
        ]
      }
      deals: {
        Row: {
          aging_days: number | null
          asset_range: string | null
          assigned_salesperson: string | null
          assigned_user_id: string | null
          client_id: string | null
          company_name: string
          contact_email: string | null
          contact_person_name: string | null
          contact_phone: string | null
          country: string | null
          created_at: string
          description: string | null
          expected_close_date: string | null
          expected_value: number | null
          external_opportunity_id: string | null
          external_stage_id: string | null
          external_stage_name: string | null
          id: string
          industry: string | null
          job_role: string | null
          last_activity_at: string | null
          lead_source: string | null
          lost_at: string | null
          maintenance_team_size: string | null
          notes: string | null
          num_assets: number | null
          num_maintenance_team: number | null
          partner_id: string | null
          partner_uuid: string | null
          probability: number | null
          register_date: string | null
          sales_engine: string | null
          sector: string | null
          source_owner_id: string | null
          source_synced_at: string | null
          source_system: string | null
          source_updated_at: string | null
          stage: string
          stage_entered_at: string | null
          status: string
          status_changed_at: string | null
          sync_read_only: boolean
          total_value: number | null
          updated_at: string
          won_at: string | null
        }
        Insert: {
          aging_days?: number | null
          asset_range?: string | null
          assigned_salesperson?: string | null
          assigned_user_id?: string | null
          client_id?: string | null
          company_name: string
          contact_email?: string | null
          contact_person_name?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          expected_close_date?: string | null
          expected_value?: number | null
          external_opportunity_id?: string | null
          external_stage_id?: string | null
          external_stage_name?: string | null
          id?: string
          industry?: string | null
          job_role?: string | null
          last_activity_at?: string | null
          lead_source?: string | null
          lost_at?: string | null
          maintenance_team_size?: string | null
          notes?: string | null
          num_assets?: number | null
          num_maintenance_team?: number | null
          partner_id?: string | null
          partner_uuid?: string | null
          probability?: number | null
          register_date?: string | null
          sales_engine?: string | null
          sector?: string | null
          source_owner_id?: string | null
          source_synced_at?: string | null
          source_system?: string | null
          source_updated_at?: string | null
          stage?: string
          stage_entered_at?: string | null
          status?: string
          status_changed_at?: string | null
          sync_read_only?: boolean
          total_value?: number | null
          updated_at?: string
          won_at?: string | null
        }
        Update: {
          aging_days?: number | null
          asset_range?: string | null
          assigned_salesperson?: string | null
          assigned_user_id?: string | null
          client_id?: string | null
          company_name?: string
          contact_email?: string | null
          contact_person_name?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          expected_close_date?: string | null
          expected_value?: number | null
          external_opportunity_id?: string | null
          external_stage_id?: string | null
          external_stage_name?: string | null
          id?: string
          industry?: string | null
          job_role?: string | null
          last_activity_at?: string | null
          lead_source?: string | null
          lost_at?: string | null
          maintenance_team_size?: string | null
          notes?: string | null
          num_assets?: number | null
          num_maintenance_team?: number | null
          partner_id?: string | null
          partner_uuid?: string | null
          probability?: number | null
          register_date?: string | null
          sales_engine?: string | null
          sector?: string | null
          source_owner_id?: string | null
          source_synced_at?: string | null
          source_system?: string | null
          source_updated_at?: string | null
          stage?: string
          stage_entered_at?: string | null
          status?: string
          status_changed_at?: string | null
          sync_read_only?: boolean
          total_value?: number | null
          updated_at?: string
          won_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "deals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "deals_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "deals_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
        ]
      }
      discovery_records: {
        Row: {
          align_open_questions: string | null
          align_shared_summary: string | null
          align_stakeholder_alignment: string | null
          align_validated_at: string | null
          align_validation_status: string
          cost_of_inaction: string | null
          created_at: string
          created_by: string | null
          current_hypotheses: string | null
          current_known_facts: string | null
          current_people: string | null
          current_process: string | null
          current_tools: string | null
          current_unknowns: string | null
          current_workflow: string | null
          deal_id: string | null
          future_constraints: string | null
          future_desired_outcomes: string | null
          future_priorities: string | null
          future_success_criteria: string | null
          future_target_state: string | null
          id: string
          impact_customer: string | null
          impact_evidence_level: string | null
          impact_financial: string | null
          impact_operational: string | null
          impact_people: string | null
          impact_risk: string | null
          lead_id: string | null
          problem_affected: string | null
          problem_evidence: string | null
          problem_frequency: string | null
          problem_scope: string | null
          problem_statement: string | null
          root_cause_confidence: string | null
          updated_at: string
        }
        Insert: {
          align_open_questions?: string | null
          align_shared_summary?: string | null
          align_stakeholder_alignment?: string | null
          align_validated_at?: string | null
          align_validation_status?: string
          cost_of_inaction?: string | null
          created_at?: string
          created_by?: string | null
          current_hypotheses?: string | null
          current_known_facts?: string | null
          current_people?: string | null
          current_process?: string | null
          current_tools?: string | null
          current_unknowns?: string | null
          current_workflow?: string | null
          deal_id?: string | null
          future_constraints?: string | null
          future_desired_outcomes?: string | null
          future_priorities?: string | null
          future_success_criteria?: string | null
          future_target_state?: string | null
          id?: string
          impact_customer?: string | null
          impact_evidence_level?: string | null
          impact_financial?: string | null
          impact_operational?: string | null
          impact_people?: string | null
          impact_risk?: string | null
          lead_id?: string | null
          problem_affected?: string | null
          problem_evidence?: string | null
          problem_frequency?: string | null
          problem_scope?: string | null
          problem_statement?: string | null
          root_cause_confidence?: string | null
          updated_at?: string
        }
        Update: {
          align_open_questions?: string | null
          align_shared_summary?: string | null
          align_stakeholder_alignment?: string | null
          align_validated_at?: string | null
          align_validation_status?: string
          cost_of_inaction?: string | null
          created_at?: string
          created_by?: string | null
          current_hypotheses?: string | null
          current_known_facts?: string | null
          current_people?: string | null
          current_process?: string | null
          current_tools?: string | null
          current_unknowns?: string | null
          current_workflow?: string | null
          deal_id?: string | null
          future_constraints?: string | null
          future_desired_outcomes?: string | null
          future_priorities?: string | null
          future_success_criteria?: string | null
          future_target_state?: string | null
          id?: string
          impact_customer?: string | null
          impact_evidence_level?: string | null
          impact_financial?: string | null
          impact_operational?: string | null
          impact_people?: string | null
          impact_risk?: string | null
          lead_id?: string | null
          problem_affected?: string | null
          problem_evidence?: string | null
          problem_frequency?: string | null
          problem_scope?: string | null
          problem_statement?: string | null
          root_cause_confidence?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "discovery_records_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discovery_records_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discovery_records_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discovery_records_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
          {
            foreignKeyName: "discovery_records_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "incoming_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      discovery_stakeholders: {
        Row: {
          attitude: string | null
          buying_role: string | null
          concerns: string | null
          created_at: string
          created_by: string | null
          discovery_id: string
          email: string | null
          full_name: string
          id: string
          influence: string | null
          job_title: string | null
          phone: string | null
          required_action: string | null
          source_deal_contact_id: string | null
          updated_at: string
        }
        Insert: {
          attitude?: string | null
          buying_role?: string | null
          concerns?: string | null
          created_at?: string
          created_by?: string | null
          discovery_id: string
          email?: string | null
          full_name: string
          id?: string
          influence?: string | null
          job_title?: string | null
          phone?: string | null
          required_action?: string | null
          source_deal_contact_id?: string | null
          updated_at?: string
        }
        Update: {
          attitude?: string | null
          buying_role?: string | null
          concerns?: string | null
          created_at?: string
          created_by?: string | null
          discovery_id?: string
          email?: string | null
          full_name?: string
          id?: string
          influence?: string | null
          job_title?: string | null
          phone?: string | null
          required_action?: string | null
          source_deal_contact_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "discovery_stakeholders_discovery_id_fkey"
            columns: ["discovery_id"]
            isOneToOne: false
            referencedRelation: "discovery_records"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discovery_stakeholders_source_deal_contact_id_fkey"
            columns: ["source_deal_contact_id"]
            isOneToOne: false
            referencedRelation: "deal_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      document_categories: {
        Row: {
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
          parent_category_id: string | null
          sort_order: number | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          parent_category_id?: string | null
          sort_order?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          parent_category_id?: string | null
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "document_categories_parent_category_id_fkey"
            columns: ["parent_category_id"]
            isOneToOne: false
            referencedRelation: "document_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          category_id: string | null
          content_review: Json
          created_at: string | null
          description: string | null
          file_name: string | null
          file_size_bytes: number | null
          file_type: string | null
          file_url: string | null
          id: string
          is_active: boolean | null
          partner_id: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          uploaded_by: string | null
          version_number: number | null
          visibility_scope: string | null
        }
        Insert: {
          category_id?: string | null
          content_review?: Json
          created_at?: string | null
          description?: string | null
          file_name?: string | null
          file_size_bytes?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean | null
          partner_id?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          uploaded_by?: string | null
          version_number?: number | null
          visibility_scope?: string | null
        }
        Update: {
          category_id?: string | null
          content_review?: Json
          created_at?: string | null
          description?: string | null
          file_name?: string | null
          file_size_bytes?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean | null
          partner_id?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          uploaded_by?: string | null
          version_number?: number | null
          visibility_scope?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "document_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "documents_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      incoming_leads: {
        Row: {
          asset_range: string | null
          assigned_at: string | null
          assigned_user_id: string | null
          budget_notes: string | null
          budget_status: string | null
          company_name: string | null
          contact_name: string | null
          converted_to_deal_id: string | null
          country: string | null
          created_at: string
          current_process: string | null
          data_visibility: string | null
          decision_notes: string | null
          decision_status: string | null
          disqualified_reason: string | null
          email: string | null
          engagement_status: string | null
          existing_system: string | null
          fit_current_process_identified: boolean
          fit_decision_maker_identified: boolean
          fit_operational_maturity: boolean
          fit_pain_identified: boolean
          fit_system_dissatisfaction: boolean
          fit_urgency_identified: boolean
          id: string
          interest_notes: string | null
          interest_status: string | null
          job_role: string | null
          last_contact_at: string | null
          last_outcome: string | null
          lead_owner_type: string | null
          lead_source: string | null
          linked_partner_id: string | null
          linked_partner_name: string | null
          main_challenge: string | null
          maintenance_team_size: string | null
          notes: string | null
          nurture_reason: string | null
          nurture_until: string | null
          phone: string | null
          qualification_stage: string
          routing_reason: string | null
          sector: string | null
          sharpspring_id: string | null
          source_target_account_id: string | null
          status: string
          timing_notes: string | null
          timing_status: string | null
        }
        Insert: {
          asset_range?: string | null
          assigned_at?: string | null
          assigned_user_id?: string | null
          budget_notes?: string | null
          budget_status?: string | null
          company_name?: string | null
          contact_name?: string | null
          converted_to_deal_id?: string | null
          country?: string | null
          created_at?: string
          current_process?: string | null
          data_visibility?: string | null
          decision_notes?: string | null
          decision_status?: string | null
          disqualified_reason?: string | null
          email?: string | null
          engagement_status?: string | null
          existing_system?: string | null
          fit_current_process_identified?: boolean
          fit_decision_maker_identified?: boolean
          fit_operational_maturity?: boolean
          fit_pain_identified?: boolean
          fit_system_dissatisfaction?: boolean
          fit_urgency_identified?: boolean
          id?: string
          interest_notes?: string | null
          interest_status?: string | null
          job_role?: string | null
          last_contact_at?: string | null
          last_outcome?: string | null
          lead_owner_type?: string | null
          lead_source?: string | null
          linked_partner_id?: string | null
          linked_partner_name?: string | null
          main_challenge?: string | null
          maintenance_team_size?: string | null
          notes?: string | null
          nurture_reason?: string | null
          nurture_until?: string | null
          phone?: string | null
          qualification_stage?: string
          routing_reason?: string | null
          sector?: string | null
          sharpspring_id?: string | null
          source_target_account_id?: string | null
          status?: string
          timing_notes?: string | null
          timing_status?: string | null
        }
        Update: {
          asset_range?: string | null
          assigned_at?: string | null
          assigned_user_id?: string | null
          budget_notes?: string | null
          budget_status?: string | null
          company_name?: string | null
          contact_name?: string | null
          converted_to_deal_id?: string | null
          country?: string | null
          created_at?: string
          current_process?: string | null
          data_visibility?: string | null
          decision_notes?: string | null
          decision_status?: string | null
          disqualified_reason?: string | null
          email?: string | null
          engagement_status?: string | null
          existing_system?: string | null
          fit_current_process_identified?: boolean
          fit_decision_maker_identified?: boolean
          fit_operational_maturity?: boolean
          fit_pain_identified?: boolean
          fit_system_dissatisfaction?: boolean
          fit_urgency_identified?: boolean
          id?: string
          interest_notes?: string | null
          interest_status?: string | null
          job_role?: string | null
          last_contact_at?: string | null
          last_outcome?: string | null
          lead_owner_type?: string | null
          lead_source?: string | null
          linked_partner_id?: string | null
          linked_partner_name?: string | null
          main_challenge?: string | null
          maintenance_team_size?: string | null
          notes?: string | null
          nurture_reason?: string | null
          nurture_until?: string | null
          phone?: string | null
          qualification_stage?: string
          routing_reason?: string | null
          sector?: string | null
          sharpspring_id?: string | null
          source_target_account_id?: string | null
          status?: string
          timing_notes?: string | null
          timing_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "incoming_leads_converted_to_deal_id_fkey"
            columns: ["converted_to_deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incoming_leads_converted_to_deal_id_fkey"
            columns: ["converted_to_deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incoming_leads_converted_to_deal_id_fkey"
            columns: ["converted_to_deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incoming_leads_converted_to_deal_id_fkey"
            columns: ["converted_to_deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
          {
            foreignKeyName: "incoming_leads_linked_partner_id_fkey"
            columns: ["linked_partner_id"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "incoming_leads_linked_partner_id_fkey"
            columns: ["linked_partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incoming_leads_linked_partner_id_fkey"
            columns: ["linked_partner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "incoming_leads_source_target_account_id_fkey"
            columns: ["source_target_account_id"]
            isOneToOne: false
            referencedRelation: "target_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_contact_attempts: {
        Row: {
          channel: string
          created_at: string
          id: string
          lead_id: string
          notes: string | null
          outcome: string
          performed_at: string
          performed_by: string | null
        }
        Insert: {
          channel: string
          created_at?: string
          id?: string
          lead_id: string
          notes?: string | null
          outcome: string
          performed_at?: string
          performed_by?: string | null
        }
        Update: {
          channel?: string
          created_at?: string
          id?: string
          lead_id?: string
          notes?: string | null
          outcome?: string
          performed_at?: string
          performed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_contact_attempts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "incoming_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_tasks: {
        Row: {
          assigned_user_id: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          id: string
          lead_id: string
          priority: string
          status: string
          title: string
        }
        Insert: {
          assigned_user_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          lead_id: string
          priority?: string
          status?: string
          title: string
        }
        Update: {
          assigned_user_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          lead_id?: string
          priority?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_tasks_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "incoming_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      licensed_modules: {
        Row: {
          created_at: string
          enabled: boolean
          end_date: string | null
          id: string
          included_in_base: boolean
          item_type: string | null
          license_id: string
          license_type: string | null
          module_id: string | null
          module_name: string
          notes: string | null
          periodicity: string | null
          plugin_id: string | null
          quantity: number
          start_date: string | null
          unit_price: number | null
        }
        Insert: {
          created_at?: string
          enabled?: boolean
          end_date?: string | null
          id?: string
          included_in_base?: boolean
          item_type?: string | null
          license_id: string
          license_type?: string | null
          module_id?: string | null
          module_name: string
          notes?: string | null
          periodicity?: string | null
          plugin_id?: string | null
          quantity?: number
          start_date?: string | null
          unit_price?: number | null
        }
        Update: {
          created_at?: string
          enabled?: boolean
          end_date?: string | null
          id?: string
          included_in_base?: boolean
          item_type?: string | null
          license_id?: string
          license_type?: string | null
          module_id?: string | null
          module_name?: string
          notes?: string | null
          periodicity?: string | null
          plugin_id?: string | null
          quantity?: number
          start_date?: string | null
          unit_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "licensed_modules_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licensed_modules_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licensed_modules_plugin_id_fkey"
            columns: ["plugin_id"]
            isOneToOne: false
            referencedRelation: "plugins_catalog"
            referencedColumns: ["id"]
          },
        ]
      }
      licenses: {
        Row: {
          api_access: boolean
          backoffice_employee_users: number | null
          backoffice_users: number | null
          billable_backoffice_users: number | null
          billable_web_accesses: number | null
          billing_frequency: string | null
          client_id: string
          contract_id: string | null
          contract_value: number | null
          created_at: string
          currency: string
          database_type: string | null
          deal_id: string | null
          deployment_type: string | null
          edition: string | null
          entitlement_provenance: Json | null
          environment: string | null
          id: string
          included_backoffice_users: number | null
          included_web_accesses: number | null
          initial_contract_value: number | null
          is_draft: boolean
          lic_code: string | null
          lic_serial: string | null
          license_end_date: string | null
          license_model: string | null
          license_start_date: string | null
          license_status: string
          mobile_users: number | null
          notes: string | null
          num_users: number | null
          periodicity: string | null
          previous_license_id: string | null
          product: string | null
          proposal_id: string | null
          recurring_contract_value: number | null
          replaced_by_license_id: string | null
          sat_active: boolean
          sat_end_date: string | null
          sat_start_date: string | null
          source_proposal_id: string | null
          updated_at: string
          version: string | null
          web_accesses: number | null
        }
        Insert: {
          api_access?: boolean
          backoffice_employee_users?: number | null
          backoffice_users?: number | null
          billable_backoffice_users?: number | null
          billable_web_accesses?: number | null
          billing_frequency?: string | null
          client_id: string
          contract_id?: string | null
          contract_value?: number | null
          created_at?: string
          currency?: string
          database_type?: string | null
          deal_id?: string | null
          deployment_type?: string | null
          edition?: string | null
          entitlement_provenance?: Json | null
          environment?: string | null
          id?: string
          included_backoffice_users?: number | null
          included_web_accesses?: number | null
          initial_contract_value?: number | null
          is_draft?: boolean
          lic_code?: string | null
          lic_serial?: string | null
          license_end_date?: string | null
          license_model?: string | null
          license_start_date?: string | null
          license_status?: string
          mobile_users?: number | null
          notes?: string | null
          num_users?: number | null
          periodicity?: string | null
          previous_license_id?: string | null
          product?: string | null
          proposal_id?: string | null
          recurring_contract_value?: number | null
          replaced_by_license_id?: string | null
          sat_active?: boolean
          sat_end_date?: string | null
          sat_start_date?: string | null
          source_proposal_id?: string | null
          updated_at?: string
          version?: string | null
          web_accesses?: number | null
        }
        Update: {
          api_access?: boolean
          backoffice_employee_users?: number | null
          backoffice_users?: number | null
          billable_backoffice_users?: number | null
          billable_web_accesses?: number | null
          billing_frequency?: string | null
          client_id?: string
          contract_id?: string | null
          contract_value?: number | null
          created_at?: string
          currency?: string
          database_type?: string | null
          deal_id?: string | null
          deployment_type?: string | null
          edition?: string | null
          entitlement_provenance?: Json | null
          environment?: string | null
          id?: string
          included_backoffice_users?: number | null
          included_web_accesses?: number | null
          initial_contract_value?: number | null
          is_draft?: boolean
          lic_code?: string | null
          lic_serial?: string | null
          license_end_date?: string | null
          license_model?: string | null
          license_start_date?: string | null
          license_status?: string
          mobile_users?: number | null
          notes?: string | null
          num_users?: number | null
          periodicity?: string | null
          previous_license_id?: string | null
          product?: string | null
          proposal_id?: string | null
          recurring_contract_value?: number | null
          replaced_by_license_id?: string | null
          sat_active?: boolean
          sat_end_date?: string | null
          sat_start_date?: string | null
          source_proposal_id?: string | null
          updated_at?: string
          version?: string | null
          web_accesses?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "licenses_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licenses_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licenses_previous_license_id_fkey"
            columns: ["previous_license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licenses_replaced_by_license_id_fkey"
            columns: ["replaced_by_license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
        ]
      }
      lifecycle_events: {
        Row: {
          actor_id: string | null
          actor_name: string | null
          client_id: string | null
          created_at: string
          event_description: string | null
          event_title: string
          event_type: string
          id: string
          metadata: Json
          occurred_at: string
          source_contract_id: string | null
          source_license_id: string | null
          source_proposal_id: string | null
          source_proposal_number: string | null
          source_renewal_id: string | null
        }
        Insert: {
          actor_id?: string | null
          actor_name?: string | null
          client_id?: string | null
          created_at?: string
          event_description?: string | null
          event_title: string
          event_type: string
          id?: string
          metadata?: Json
          occurred_at?: string
          source_contract_id?: string | null
          source_license_id?: string | null
          source_proposal_id?: string | null
          source_proposal_number?: string | null
          source_renewal_id?: string | null
        }
        Update: {
          actor_id?: string | null
          actor_name?: string | null
          client_id?: string | null
          created_at?: string
          event_description?: string | null
          event_title?: string
          event_type?: string
          id?: string
          metadata?: Json
          occurred_at?: string
          source_contract_id?: string | null
          source_license_id?: string | null
          source_proposal_id?: string | null
          source_proposal_number?: string | null
          source_renewal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lifecycle_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lifecycle_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "lifecycle_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "lifecycle_events_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lifecycle_events_source_contract_id_fkey"
            columns: ["source_contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lifecycle_events_source_license_id_fkey"
            columns: ["source_license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lifecycle_events_source_proposal_id_fkey"
            columns: ["source_proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lifecycle_events_source_renewal_id_fkey"
            columns: ["source_renewal_id"]
            isOneToOne: false
            referencedRelation: "renewals"
            referencedColumns: ["id"]
          },
        ]
      }
      manual_tasks: {
        Row: {
          automation_key: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          id: string
          owner_user_id: string | null
          priority: string
          related_company: string | null
          related_entity_id: string | null
          related_route: string | null
          related_source: string | null
          related_type: string
          status: string
          task_status: string
          task_type: string
          title: string
          updated_at: string
        }
        Insert: {
          automation_key?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          owner_user_id?: string | null
          priority?: string
          related_company?: string | null
          related_entity_id?: string | null
          related_route?: string | null
          related_source?: string | null
          related_type?: string
          status?: string
          task_status?: string
          task_type?: string
          title: string
          updated_at?: string
        }
        Update: {
          automation_key?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          owner_user_id?: string | null
          priority?: string
          related_company?: string | null
          related_entity_id?: string | null
          related_route?: string | null
          related_source?: string | null
          related_type?: string
          status?: string
          task_status?: string
          task_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "manual_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "manual_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "manual_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "manual_tasks_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "manual_tasks_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "manual_tasks_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      modules_catalog: {
        Row: {
          category: string | null
          code: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
        }
        Insert: {
          category?: string | null
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          category?: string | null
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_url: string | null
          category: string | null
          client_id: string | null
          created_at: string
          dedupe_key: string | null
          email_message_id: string | null
          email_status: string | null
          entity_id: string | null
          entity_type: string | null
          event_type: string | null
          id: string
          is_read: boolean
          message: string
          partner_id: string | null
          priority: string | null
          read_at: string | null
          renewal_id: string | null
          target_role: string | null
          target_user_id: string | null
          title: string
          type: string
        }
        Insert: {
          action_url?: string | null
          category?: string | null
          client_id?: string | null
          created_at?: string
          dedupe_key?: string | null
          email_message_id?: string | null
          email_status?: string | null
          entity_id?: string | null
          entity_type?: string | null
          event_type?: string | null
          id?: string
          is_read?: boolean
          message: string
          partner_id?: string | null
          priority?: string | null
          read_at?: string | null
          renewal_id?: string | null
          target_role?: string | null
          target_user_id?: string | null
          title: string
          type?: string
        }
        Update: {
          action_url?: string | null
          category?: string | null
          client_id?: string | null
          created_at?: string
          dedupe_key?: string | null
          email_message_id?: string | null
          email_status?: string | null
          entity_id?: string | null
          entity_type?: string | null
          event_type?: string | null
          id?: string
          is_read?: boolean
          message?: string
          partner_id?: string | null
          priority?: string | null
          read_at?: string | null
          renewal_id?: string | null
          target_role?: string | null
          target_user_id?: string | null
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_renewal_id_fkey"
            columns: ["renewal_id"]
            isOneToOne: false
            referencedRelation: "renewals"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_checklist: {
        Row: {
          category: string
          completed_at: string | null
          completed_by: string | null
          created_at: string
          id: string
          is_completed: boolean
          onboarding_id: string
          sort_order: number
          task_name: string
        }
        Insert: {
          category?: string
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          is_completed?: boolean
          onboarding_id: string
          sort_order?: number
          task_name: string
        }
        Update: {
          category?: string
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          is_completed?: boolean
          onboarding_id?: string
          sort_order?: number
          task_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_checklist_onboarding_id_fkey"
            columns: ["onboarding_id"]
            isOneToOne: false
            referencedRelation: "partner_onboarding"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_loss_details: {
        Row: {
          competitor_name: string | null
          competitor_other: string | null
          created_at: string
          deal_id: string
          id: string
          loss_category: string
          lost_at: string
          lost_by: string | null
          notes: string | null
          updated_at: string
        }
        Insert: {
          competitor_name?: string | null
          competitor_other?: string | null
          created_at?: string
          deal_id: string
          id?: string
          loss_category: string
          lost_at?: string
          lost_by?: string | null
          notes?: string | null
          updated_at?: string
        }
        Update: {
          competitor_name?: string | null
          competitor_other?: string | null
          created_at?: string
          deal_id?: string
          id?: string
          loss_category?: string
          lost_at?: string
          lost_by?: string | null
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      opportunity_loss_reasons: {
        Row: {
          created_at: string
          id: string
          loss_detail_id: string
          reason: string
        }
        Insert: {
          created_at?: string
          id?: string
          loss_detail_id: string
          reason: string
        }
        Update: {
          created_at?: string
          id?: string
          loss_detail_id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_loss_reasons_loss_detail_id_fkey"
            columns: ["loss_detail_id"]
            isOneToOne: false
            referencedRelation: "opportunity_loss_details"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_badges: {
        Row: {
          awarded_at: string
          badge_description: string | null
          badge_icon: string | null
          badge_name: string
          id: string
          partner_id: string
        }
        Insert: {
          awarded_at?: string
          badge_description?: string | null
          badge_icon?: string | null
          badge_name: string
          id?: string
          partner_id: string
        }
        Update: {
          awarded_at?: string
          badge_description?: string | null
          badge_icon?: string | null
          badge_name?: string
          id?: string
          partner_id?: string
        }
        Relationships: []
      }
      partner_certifications: {
        Row: {
          awarded_at: string | null
          certification_level: number
          certification_name: string
          certification_type: string | null
          created_at: string
          expires_at: string | null
          expiry_date: string | null
          file_url: string | null
          id: string
          issue_date: string | null
          partner_id: string
          score: number | null
          status: string
          user_email: string | null
          user_name: string
        }
        Insert: {
          awarded_at?: string | null
          certification_level?: number
          certification_name: string
          certification_type?: string | null
          created_at?: string
          expires_at?: string | null
          expiry_date?: string | null
          file_url?: string | null
          id?: string
          issue_date?: string | null
          partner_id: string
          score?: number | null
          status?: string
          user_email?: string | null
          user_name: string
        }
        Update: {
          awarded_at?: string | null
          certification_level?: number
          certification_name?: string
          certification_type?: string | null
          created_at?: string
          expires_at?: string | null
          expiry_date?: string | null
          file_url?: string | null
          id?: string
          issue_date?: string | null
          partner_id?: string
          score?: number | null
          status?: string
          user_email?: string | null
          user_name?: string
        }
        Relationships: []
      }
      partner_growth_invitations: {
        Row: {
          contact_id: string
          email: string
          failed_at: string | null
          failure_reason_code: string | null
          full_name: string
          id: string
          invited_role: Database["public"]["Enums"]["app_role"]
          invited_user_id: string | null
          partner_id: string
          prospect_id: string
          requested_at: string
          requested_by: string
          reservation_token: string
          sent_at: string | null
          status: string
        }
        Insert: {
          contact_id: string
          email: string
          failed_at?: string | null
          failure_reason_code?: string | null
          full_name: string
          id?: string
          invited_role: Database["public"]["Enums"]["app_role"]
          invited_user_id?: string | null
          partner_id: string
          prospect_id: string
          requested_at?: string
          requested_by: string
          reservation_token?: string
          sent_at?: string | null
          status?: string
        }
        Update: {
          contact_id?: string
          email?: string
          failed_at?: string | null
          failure_reason_code?: string | null
          full_name?: string
          id?: string
          invited_role?: Database["public"]["Enums"]["app_role"]
          invited_user_id?: string | null
          partner_id?: string
          prospect_id?: string
          requested_at?: string
          requested_by?: string
          reservation_token?: string
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_growth_invitations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "partner_prospect_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_growth_invitations_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_growth_invitations_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_growth_invitations_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_growth_invitations_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "partner_prospects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_growth_invitations_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_growth_invitations_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_growth_invitations_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      partner_health_scores: {
        Row: {
          activity_score: number | null
          calculated_at: string
          certification_score: number | null
          conversion_score: number | null
          id: string
          overall_score: number
          partner_id: string
          pipeline_score: number | null
          renewal_score: number | null
          revenue_score: number | null
          risk_level: string | null
          trend: string | null
        }
        Insert: {
          activity_score?: number | null
          calculated_at?: string
          certification_score?: number | null
          conversion_score?: number | null
          id?: string
          overall_score?: number
          partner_id: string
          pipeline_score?: number | null
          renewal_score?: number | null
          revenue_score?: number | null
          risk_level?: string | null
          trend?: string | null
        }
        Update: {
          activity_score?: number | null
          calculated_at?: string
          certification_score?: number | null
          conversion_score?: number | null
          id?: string
          overall_score?: number
          partner_id?: string
          pipeline_score?: number | null
          renewal_score?: number | null
          revenue_score?: number | null
          risk_level?: string | null
          trend?: string | null
        }
        Relationships: []
      }
      partner_missions: {
        Row: {
          completed_at: string | null
          created_at: string
          current_value: number
          ends_at: string | null
          id: string
          mission_description: string | null
          mission_name: string
          mission_type: string | null
          partner_id: string
          starts_at: string | null
          status: string
          target_value: number
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_value?: number
          ends_at?: string | null
          id?: string
          mission_description?: string | null
          mission_name: string
          mission_type?: string | null
          partner_id: string
          starts_at?: string | null
          status?: string
          target_value?: number
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_value?: number
          ends_at?: string | null
          id?: string
          mission_description?: string | null
          mission_name?: string
          mission_type?: string | null
          partner_id?: string
          starts_at?: string | null
          status?: string
          target_value?: number
        }
        Relationships: []
      }
      partner_notes: {
        Row: {
          action_items: Json
          author_id: string | null
          author_name: string | null
          content: string
          created_at: string
          decisions: Json
          extra: Json
          id: string
          interaction_date: string
          interaction_type: string
          next_actions: string | null
          note_type: string
          participants: Json
          partner_id: string
          risks: Json
          topics: Json
        }
        Insert: {
          action_items?: Json
          author_id?: string | null
          author_name?: string | null
          content: string
          created_at?: string
          decisions?: Json
          extra?: Json
          id?: string
          interaction_date?: string
          interaction_type?: string
          next_actions?: string | null
          note_type?: string
          participants?: Json
          partner_id: string
          risks?: Json
          topics?: Json
        }
        Update: {
          action_items?: Json
          author_id?: string | null
          author_name?: string | null
          content?: string
          created_at?: string
          decisions?: Json
          extra?: Json
          id?: string
          interaction_date?: string
          interaction_type?: string
          next_actions?: string | null
          note_type?: string
          participants?: Json
          partner_id?: string
          risks?: Json
          topics?: Json
        }
        Relationships: [
          {
            foreignKeyName: "partner_notes_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_notes_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_notes_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
        ]
      }
      partner_onboarding: {
        Row: {
          assigned_manager: string | null
          completed_at: string | null
          created_at: string
          id: string
          notes: string | null
          partner_id: string
          progress_pct: number
          stage: string
          started_at: string | null
          updated_at: string
        }
        Insert: {
          assigned_manager?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          partner_id: string
          progress_pct?: number
          stage?: string
          started_at?: string | null
          updated_at?: string
        }
        Update: {
          assigned_manager?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          partner_id?: string
          progress_pct?: number
          stage?: string
          started_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      partner_prospect_activation_plans: {
        Row: {
          commercial_handoff_notes: string
          created_at: string
          created_by: string
          enablement_plan: string
          first_value_milestone: string
          handoff_approved_at: string | null
          handoff_approved_by: string | null
          hq_activation_owner: string | null
          kickoff_objective: string
          legal_review_reference: string | null
          legal_review_status: string
          legal_reviewed_at: string | null
          legal_reviewed_by: string | null
          prospect_id: string
          readiness_status: string
          target_model: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          commercial_handoff_notes?: string
          created_at?: string
          created_by?: string
          enablement_plan?: string
          first_value_milestone?: string
          handoff_approved_at?: string | null
          handoff_approved_by?: string | null
          hq_activation_owner?: string | null
          kickoff_objective?: string
          legal_review_reference?: string | null
          legal_review_status?: string
          legal_reviewed_at?: string | null
          legal_reviewed_by?: string | null
          prospect_id: string
          readiness_status?: string
          target_model?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          commercial_handoff_notes?: string
          created_at?: string
          created_by?: string
          enablement_plan?: string
          first_value_milestone?: string
          handoff_approved_at?: string | null
          handoff_approved_by?: string | null
          hq_activation_owner?: string | null
          kickoff_objective?: string
          legal_review_reference?: string | null
          legal_review_status?: string
          legal_reviewed_at?: string | null
          legal_reviewed_by?: string | null
          prospect_id?: string
          readiness_status?: string
          target_model?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_prospect_activation_plans_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_handoff_approved_by_fkey"
            columns: ["handoff_approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_handoff_approved_by_fkey"
            columns: ["handoff_approved_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_handoff_approved_by_fkey"
            columns: ["handoff_approved_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_hq_activation_owner_fkey"
            columns: ["hq_activation_owner"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_hq_activation_owner_fkey"
            columns: ["hq_activation_owner"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_hq_activation_owner_fkey"
            columns: ["hq_activation_owner"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_legal_reviewed_by_fkey"
            columns: ["legal_reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_legal_reviewed_by_fkey"
            columns: ["legal_reviewed_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_legal_reviewed_by_fkey"
            columns: ["legal_reviewed_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: true
            referencedRelation: "partner_prospects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activation_plans_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      partner_prospect_activities: {
        Row: {
          content: string
          created_at: string
          created_by: string
          id: string
          kind: string
          occurred_at: string
          prospect_id: string
        }
        Insert: {
          content: string
          created_at?: string
          created_by?: string
          id?: string
          kind: string
          occurred_at?: string
          prospect_id: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          kind?: string
          occurred_at?: string
          prospect_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_prospect_activities_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_activities_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activities_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_activities_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "partner_prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_prospect_capability_plans: {
        Row: {
          pathway: string
          preparation_status: string
          prospect_id: string
          readiness_notes: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          pathway: string
          preparation_status?: string
          prospect_id: string
          readiness_notes?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          pathway?: string
          preparation_status?: string
          prospect_id?: string
          readiness_notes?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_prospect_capability_plans_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "partner_prospects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_capability_plans_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_capability_plans_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_capability_plans_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      partner_prospect_contacts: {
        Row: {
          created_at: string
          email: string | null
          id: string
          is_primary: boolean
          job_title: string | null
          name: string
          phone: string | null
          prospect_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          job_title?: string | null
          name: string
          phone?: string | null
          prospect_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          job_title?: string | null
          name?: string
          phone?: string | null
          prospect_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_prospect_contacts_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "partner_prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_prospect_conversion_receipts: {
        Row: {
          agreement_reference: string
          agreement_signed_on: string
          company_name: string
          converted_at: string
          converted_by: string
          country: string
          hq_activation_owner: string
          legal_name: string
          legal_review_reference: string
          partner_id: string
          partnership_model: string
          primary_contact_email: string | null
          primary_contact_name: string
          prospect_id: string
          registered_address: string
          registration_number: string
          signatory_name: string
        }
        Insert: {
          agreement_reference: string
          agreement_signed_on: string
          company_name: string
          converted_at?: string
          converted_by: string
          country: string
          hq_activation_owner: string
          legal_name: string
          legal_review_reference: string
          partner_id: string
          partnership_model: string
          primary_contact_email?: string | null
          primary_contact_name: string
          prospect_id: string
          registered_address: string
          registration_number: string
          signatory_name: string
        }
        Update: {
          agreement_reference?: string
          agreement_signed_on?: string
          company_name?: string
          converted_at?: string
          converted_by?: string
          country?: string
          hq_activation_owner?: string
          legal_name?: string
          legal_review_reference?: string
          partner_id?: string
          partnership_model?: string
          primary_contact_email?: string | null
          primary_contact_name?: string
          prospect_id?: string
          registered_address?: string
          registration_number?: string
          signatory_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_prospect_conversion_receipts_converted_by_fkey"
            columns: ["converted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_conversion_receipts_converted_by_fkey"
            columns: ["converted_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_conversion_receipts_converted_by_fkey"
            columns: ["converted_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_conversion_receipts_hq_activation_owner_fkey"
            columns: ["hq_activation_owner"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_conversion_receipts_hq_activation_owner_fkey"
            columns: ["hq_activation_owner"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_conversion_receipts_hq_activation_owner_fkey"
            columns: ["hq_activation_owner"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_conversion_receipts_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: true
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_prospect_conversion_receipts_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: true
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_conversion_receipts_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: true
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_prospect_conversion_receipts_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: true
            referencedRelation: "partner_prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_prospect_documents: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          content_snapshot: Json
          created_at: string
          created_by: string
          document_group_id: string
          document_type: string
          id: string
          language: string
          prospect_id: string
          status: string
          title: string
          version: number
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          content_snapshot: Json
          created_at?: string
          created_by?: string
          document_group_id?: string
          document_type?: string
          id?: string
          language?: string
          prospect_id: string
          status?: string
          title: string
          version?: number
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          content_snapshot?: Json
          created_at?: string
          created_by?: string
          document_group_id?: string
          document_type?: string
          id?: string
          language?: string
          prospect_id?: string
          status?: string
          title?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "partner_prospect_documents_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_documents_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_documents_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_documents_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_documents_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_documents_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_documents_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "partner_prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_prospect_qualifications: {
        Row: {
          business_viability: string
          can_implement: string
          can_introduce: string
          can_sell: string
          commercial_reach: string
          commitment: string
          complementary_value: string
          discovery_notes: string
          last_reviewed_at: string | null
          last_reviewed_by: string | null
          market_fit: string
          prospect_id: string
          recommended_next_action: string
          research_summary: string
          risks_and_gaps: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          business_viability?: string
          can_implement?: string
          can_introduce?: string
          can_sell?: string
          commercial_reach?: string
          commitment?: string
          complementary_value?: string
          discovery_notes?: string
          last_reviewed_at?: string | null
          last_reviewed_by?: string | null
          market_fit?: string
          prospect_id: string
          recommended_next_action?: string
          research_summary?: string
          risks_and_gaps?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          business_viability?: string
          can_implement?: string
          can_introduce?: string
          can_sell?: string
          commercial_reach?: string
          commitment?: string
          complementary_value?: string
          discovery_notes?: string
          last_reviewed_at?: string | null
          last_reviewed_by?: string | null
          market_fit?: string
          prospect_id?: string
          recommended_next_action?: string
          research_summary?: string
          risks_and_gaps?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_prospect_qualifications_last_reviewed_by_fkey"
            columns: ["last_reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_qualifications_last_reviewed_by_fkey"
            columns: ["last_reviewed_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_qualifications_last_reviewed_by_fkey"
            columns: ["last_reviewed_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_qualifications_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: true
            referencedRelation: "partner_prospects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_qualifications_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_qualifications_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_qualifications_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      partner_prospect_research_sources: {
        Row: {
          created_at: string
          created_by: string
          evidence_state: string
          finding: string
          id: string
          prospect_id: string
          source_kind: string
          source_url: string | null
          title: string
          updated_at: string
          verified_at: string | null
          verified_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string
          evidence_state?: string
          finding: string
          id?: string
          prospect_id: string
          source_kind?: string
          source_url?: string | null
          title: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          evidence_state?: string
          finding?: string
          id?: string
          prospect_id?: string
          source_kind?: string
          source_url?: string | null
          title?: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_prospect_research_sources_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_research_sources_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_research_sources_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_research_sources_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "partner_prospects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_research_sources_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospect_research_sources_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospect_research_sources_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      partner_prospects: {
        Row: {
          agreement_reference: string | null
          agreement_signed_on: string | null
          archived_at: string | null
          company_name: string
          converted_at: string | null
          converted_partner_id: string | null
          country: string
          created_at: string
          created_by: string
          description: string | null
          fit_summary: string | null
          hq_owner_user_id: string | null
          id: string
          interest_evidence: string | null
          outcome_reason: string | null
          proposed_partner_type: string | null
          qualification_decision: string | null
          qualified_at: string | null
          qualified_by: string | null
          recruitment_stage: string
          signed_verified_at: string | null
          signed_verified_by: string | null
          source: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          agreement_reference?: string | null
          agreement_signed_on?: string | null
          archived_at?: string | null
          company_name: string
          converted_at?: string | null
          converted_partner_id?: string | null
          country: string
          created_at?: string
          created_by?: string
          description?: string | null
          fit_summary?: string | null
          hq_owner_user_id?: string | null
          id?: string
          interest_evidence?: string | null
          outcome_reason?: string | null
          proposed_partner_type?: string | null
          qualification_decision?: string | null
          qualified_at?: string | null
          qualified_by?: string | null
          recruitment_stage?: string
          signed_verified_at?: string | null
          signed_verified_by?: string | null
          source?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          agreement_reference?: string | null
          agreement_signed_on?: string | null
          archived_at?: string | null
          company_name?: string
          converted_at?: string | null
          converted_partner_id?: string | null
          country?: string
          created_at?: string
          created_by?: string
          description?: string | null
          fit_summary?: string | null
          hq_owner_user_id?: string | null
          id?: string
          interest_evidence?: string | null
          outcome_reason?: string | null
          proposed_partner_type?: string | null
          qualification_decision?: string | null
          qualified_at?: string | null
          qualified_by?: string | null
          recruitment_stage?: string
          signed_verified_at?: string | null
          signed_verified_by?: string | null
          source?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_prospects_converted_partner_id_fkey"
            columns: ["converted_partner_id"]
            isOneToOne: true
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_prospects_converted_partner_id_fkey"
            columns: ["converted_partner_id"]
            isOneToOne: true
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospects_converted_partner_id_fkey"
            columns: ["converted_partner_id"]
            isOneToOne: true
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_prospects_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospects_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospects_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospects_hq_owner_user_id_fkey"
            columns: ["hq_owner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospects_hq_owner_user_id_fkey"
            columns: ["hq_owner_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospects_hq_owner_user_id_fkey"
            columns: ["hq_owner_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospects_qualified_by_fkey"
            columns: ["qualified_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospects_qualified_by_fkey"
            columns: ["qualified_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospects_qualified_by_fkey"
            columns: ["qualified_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospects_signed_verified_by_fkey"
            columns: ["signed_verified_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_prospects_signed_verified_by_fkey"
            columns: ["signed_verified_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "partner_prospects_signed_verified_by_fkey"
            columns: ["signed_verified_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      partner_renewal_settings: {
        Row: {
          created_at: string
          green_days: number
          id: string
          orange_days: number
          partner_id: string
          updated_at: string
          yellow_days: number
        }
        Insert: {
          created_at?: string
          green_days?: number
          id?: string
          orange_days?: number
          partner_id: string
          updated_at?: string
          yellow_days?: number
        }
        Update: {
          created_at?: string
          green_days?: number
          id?: string
          orange_days?: number
          partner_id?: string
          updated_at?: string
          yellow_days?: number
        }
        Relationships: []
      }
      partner_tiers: {
        Row: {
          annual_revenue: number | null
          auto_suggested_tier: number | null
          certified_users: number | null
          created_at: string
          current_tier: number
          downgraded_at: string | null
          hq_validated: boolean | null
          id: string
          partner_id: string
          previous_tier: number | null
          tier_name: string
          total_deals: number | null
          updated_at: string
          upgraded_at: string | null
          win_rate: number | null
        }
        Insert: {
          annual_revenue?: number | null
          auto_suggested_tier?: number | null
          certified_users?: number | null
          created_at?: string
          current_tier?: number
          downgraded_at?: string | null
          hq_validated?: boolean | null
          id?: string
          partner_id: string
          previous_tier?: number | null
          tier_name?: string
          total_deals?: number | null
          updated_at?: string
          upgraded_at?: string | null
          win_rate?: number | null
        }
        Update: {
          annual_revenue?: number | null
          auto_suggested_tier?: number | null
          certified_users?: number | null
          created_at?: string
          current_tier?: number
          downgraded_at?: string | null
          hq_validated?: boolean | null
          id?: string
          partner_id?: string
          previous_tier?: number | null
          tier_name?: string
          total_deals?: number | null
          updated_at?: string
          upgraded_at?: string | null
          win_rate?: number | null
        }
        Relationships: []
      }
      partners: {
        Row: {
          account_owner_id: string | null
          activation_phase: string
          alert_notice_days: number | null
          assigned_manager_id: string | null
          company_name: string
          country: string | null
          created_at: string | null
          created_by: string | null
          health_score: number | null
          id: string
          is_active: boolean | null
          last_meeting_date: string | null
          legal_name: string | null
          meeting_cadence: string | null
          next_meeting_date: string | null
          notes: string | null
          number_of_clients: number | null
          onboarding_status: string | null
          partner_code: string
          partner_type: string | null
          partnership_level: string | null
          phone: string | null
          pipeline_value: number | null
          primary_contact_email: string | null
          primary_contact_name: string | null
          region: string | null
          relationship_status: string | null
          revenue_ytd: number | null
          start_date: string | null
          status: string | null
          tier_id: number | null
          total_revenue: number | null
          updated_at: string | null
          updated_by: string | null
          uses_manwinwin_database: boolean | null
          uses_own_database: boolean | null
          website: string | null
        }
        Insert: {
          account_owner_id?: string | null
          activation_phase?: string
          alert_notice_days?: number | null
          assigned_manager_id?: string | null
          company_name: string
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          health_score?: number | null
          id?: string
          is_active?: boolean | null
          last_meeting_date?: string | null
          legal_name?: string | null
          meeting_cadence?: string | null
          next_meeting_date?: string | null
          notes?: string | null
          number_of_clients?: number | null
          onboarding_status?: string | null
          partner_code: string
          partner_type?: string | null
          partnership_level?: string | null
          phone?: string | null
          pipeline_value?: number | null
          primary_contact_email?: string | null
          primary_contact_name?: string | null
          region?: string | null
          relationship_status?: string | null
          revenue_ytd?: number | null
          start_date?: string | null
          status?: string | null
          tier_id?: number | null
          total_revenue?: number | null
          updated_at?: string | null
          updated_by?: string | null
          uses_manwinwin_database?: boolean | null
          uses_own_database?: boolean | null
          website?: string | null
        }
        Update: {
          account_owner_id?: string | null
          activation_phase?: string
          alert_notice_days?: number | null
          assigned_manager_id?: string | null
          company_name?: string
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          health_score?: number | null
          id?: string
          is_active?: boolean | null
          last_meeting_date?: string | null
          legal_name?: string | null
          meeting_cadence?: string | null
          next_meeting_date?: string | null
          notes?: string | null
          number_of_clients?: number | null
          onboarding_status?: string | null
          partner_code?: string
          partner_type?: string | null
          partnership_level?: string | null
          phone?: string | null
          pipeline_value?: number | null
          primary_contact_email?: string | null
          primary_contact_name?: string | null
          region?: string | null
          relationship_status?: string | null
          revenue_ytd?: number | null
          start_date?: string | null
          status?: string | null
          tier_id?: number | null
          total_revenue?: number | null
          updated_at?: string | null
          updated_by?: string | null
          uses_manwinwin_database?: boolean | null
          uses_own_database?: boolean | null
          website?: string | null
        }
        Relationships: []
      }
      partnership_levels: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount_due: number | null
          amount_paid: number | null
          billing_notes: string | null
          client_id: string
          contract_id: string | null
          created_at: string
          due_date: string | null
          id: string
          invoice_date: string | null
          invoice_number: string | null
          last_payment_date: string | null
          outstanding_balance: number | null
          payment_status: string
        }
        Insert: {
          amount_due?: number | null
          amount_paid?: number | null
          billing_notes?: string | null
          client_id: string
          contract_id?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          last_payment_date?: string | null
          outstanding_balance?: number | null
          payment_status?: string
        }
        Update: {
          amount_due?: number | null
          amount_paid?: number | null
          billing_notes?: string | null
          client_id?: string
          contract_id?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          last_payment_date?: string | null
          outstanding_balance?: number | null
          payment_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_transition_rules: {
        Row: {
          active: boolean
          code: string
          created_at: string
          currency: string
          hourly_rate: number | null
          hours: number | null
          id: string
          implementation_kind: string
          incremental_gross: number | null
          label: string
          notes: string | null
          pricing_mode: string
          source_family: string | null
          source_plan: number | null
          target_family: string | null
          target_plan: number | null
          updated_at: string
        }
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          currency?: string
          hourly_rate?: number | null
          hours?: number | null
          id?: string
          implementation_kind?: string
          incremental_gross?: number | null
          label: string
          notes?: string | null
          pricing_mode?: string
          source_family?: string | null
          source_plan?: number | null
          target_family?: string | null
          target_plan?: number | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          currency?: string
          hourly_rate?: number | null
          hours?: number | null
          id?: string
          implementation_kind?: string
          incremental_gross?: number | null
          label?: string
          notes?: string | null
          pricing_mode?: string
          source_family?: string | null
          source_plan?: number | null
          target_family?: string | null
          target_plan?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      plugins_catalog: {
        Row: {
          category: string | null
          code: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
        }
        Insert: {
          category?: string | null
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          category?: string | null
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: []
      }
      pricing_rules: {
        Row: {
          active: boolean
          applicable_plan: string | null
          applies_to_license_total: boolean
          backoffice_hours: number | null
          billing_frequency: string | null
          can_override: boolean
          category: string
          code: string
          consultancy_hours: number | null
          created_at: string
          currency: string
          description: string | null
          id: string
          included_by_default: boolean
          label: string
          license_model: string | null
          notes: string | null
          optional: boolean
          product_family: string
          region: string
          sort_order: number
          support_calculation_type: string | null
          support_percentage: number | null
          unit_price: number
          unit_type: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          applicable_plan?: string | null
          applies_to_license_total?: boolean
          backoffice_hours?: number | null
          billing_frequency?: string | null
          can_override?: boolean
          category?: string
          code: string
          consultancy_hours?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          included_by_default?: boolean
          label: string
          license_model?: string | null
          notes?: string | null
          optional?: boolean
          product_family?: string
          region?: string
          sort_order?: number
          support_calculation_type?: string | null
          support_percentage?: number | null
          unit_price?: number
          unit_type?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          applicable_plan?: string | null
          applies_to_license_total?: boolean
          backoffice_hours?: number | null
          billing_frequency?: string | null
          can_override?: boolean
          category?: string
          code?: string
          consultancy_hours?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          included_by_default?: boolean
          label?: string
          license_model?: string | null
          notes?: string | null
          optional?: boolean
          product_family?: string
          region?: string
          sort_order?: number
          support_calculation_type?: string | null
          support_percentage?: number | null
          unit_price?: number
          unit_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          certification_level: number | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          invitation_accepted_at: string | null
          invitation_sent_at: string | null
          invitation_status: string | null
          is_active: boolean | null
          is_hq: boolean | null
          last_login_at: string | null
          onboarding_completion_pct: number | null
          partner_id: string | null
          phone: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          certification_level?: number | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          invitation_accepted_at?: string | null
          invitation_sent_at?: string | null
          invitation_status?: string | null
          is_active?: boolean | null
          is_hq?: boolean | null
          last_login_at?: string | null
          onboarding_completion_pct?: number | null
          partner_id?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          certification_level?: number | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          invitation_accepted_at?: string | null
          invitation_sent_at?: string | null
          invitation_status?: string | null
          is_active?: boolean | null
          is_hq?: boolean | null
          last_login_at?: string | null
          onboarding_completion_pct?: number | null
          partner_id?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "profiles_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
        ]
      }
      proposal_items: {
        Row: {
          access_type: string | null
          apply_discount_to_renewal: boolean
          backoffice_hours: number | null
          billable_qty: number | null
          category: string
          change_kind: string | null
          consultancy_hours: number | null
          created_at: string
          description: string | null
          discount_amount: number
          discount_type: string
          discount_value: number
          frequency: string
          gross_delta: number | null
          gross_total: number
          id: string
          implementation_hourly_rate: number | null
          implementation_hours: number | null
          implementation_source: string | null
          included_qty: number | null
          is_override: boolean
          is_recurring: boolean
          item_code: string | null
          item_name: string
          justification: string | null
          line_type: string | null
          net_total: number
          pricing_rule_code: string | null
          pricing_rule_id: string | null
          proposal_id: string
          qty: number
          sort_order: number
          source_plan: number | null
          target_plan: number | null
          total: number
          total_licensed_qty: number | null
          transition_rule_code: string | null
          unit_price: number
        }
        Insert: {
          access_type?: string | null
          apply_discount_to_renewal?: boolean
          backoffice_hours?: number | null
          billable_qty?: number | null
          category?: string
          change_kind?: string | null
          consultancy_hours?: number | null
          created_at?: string
          description?: string | null
          discount_amount?: number
          discount_type?: string
          discount_value?: number
          frequency?: string
          gross_delta?: number | null
          gross_total?: number
          id?: string
          implementation_hourly_rate?: number | null
          implementation_hours?: number | null
          implementation_source?: string | null
          included_qty?: number | null
          is_override?: boolean
          is_recurring?: boolean
          item_code?: string | null
          item_name: string
          justification?: string | null
          line_type?: string | null
          net_total?: number
          pricing_rule_code?: string | null
          pricing_rule_id?: string | null
          proposal_id: string
          qty?: number
          sort_order?: number
          source_plan?: number | null
          target_plan?: number | null
          total?: number
          total_licensed_qty?: number | null
          transition_rule_code?: string | null
          unit_price?: number
        }
        Update: {
          access_type?: string | null
          apply_discount_to_renewal?: boolean
          backoffice_hours?: number | null
          billable_qty?: number | null
          category?: string
          change_kind?: string | null
          consultancy_hours?: number | null
          created_at?: string
          description?: string | null
          discount_amount?: number
          discount_type?: string
          discount_value?: number
          frequency?: string
          gross_delta?: number | null
          gross_total?: number
          id?: string
          implementation_hourly_rate?: number | null
          implementation_hours?: number | null
          implementation_source?: string | null
          included_qty?: number | null
          is_override?: boolean
          is_recurring?: boolean
          item_code?: string | null
          item_name?: string
          justification?: string | null
          line_type?: string | null
          net_total?: number
          pricing_rule_code?: string | null
          pricing_rule_id?: string | null
          proposal_id?: string
          qty?: number
          sort_order?: number
          source_plan?: number | null
          target_plan?: number | null
          total?: number
          total_licensed_qty?: number | null
          transition_rule_code?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "proposal_items_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      proposal_preparations: {
        Row: {
          body: Json
          client_id: string
          contract_id: string
          created_at: string
          created_by: string
          id: string
          kind: string
          license_id: string
          partner_uuid: string | null
          proposal_id: string | null
          proposal_updated_at: string | null
          updated_at: string
        }
        Insert: {
          body: Json
          client_id: string
          contract_id: string
          created_at?: string
          created_by: string
          id?: string
          kind: string
          license_id: string
          partner_uuid?: string | null
          proposal_id?: string | null
          proposal_updated_at?: string | null
          updated_at?: string
        }
        Update: {
          body?: Json
          client_id?: string
          contract_id?: string
          created_at?: string
          created_by?: string
          id?: string
          kind?: string
          license_id?: string
          partner_uuid?: string | null
          proposal_id?: string | null
          proposal_updated_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_preparations_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_preparations_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_preparations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_preparations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "proposal_preparations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "proposal_preparations_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_preparations_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      proposal_status_events: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: Json
          from_status: string | null
          id: string
          proposal_id: string
          to_status: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: Json
          from_status?: string | null
          id?: string
          proposal_id: string
          to_status: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: Json
          from_status?: string | null
          id?: string
          proposal_id?: string
          to_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_status_events_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      proposal_templates: {
        Row: {
          active: boolean
          created_at: string
          id: string
          language: string
          notes_template: string | null
          payment_terms: string | null
          template_file: string | null
          type: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          language?: string
          notes_template?: string | null
          payment_terms?: string | null
          template_file?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          language?: string
          notes_template?: string | null
          payment_terms?: string | null
          template_file?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      proposals: {
        Row: {
          acceptance_date: string | null
          acceptance_evidence_type: string | null
          acceptance_file_path: string | null
          acceptance_notes: string | null
          acceptance_reference: string | null
          accepted_at: string | null
          accepted_by: string | null
          backoffice_work_hours: number | null
          business_config: Json | null
          client_id: string | null
          client_name: string
          commercial_fingerprint: string | null
          commercial_reference: string
          commercial_revision: number
          commercial_root_id: string
          contract_id: string | null
          country: string | null
          created_at: string
          created_by: string | null
          deal_id: string | null
          deployment: string | null
          difference_category: string | null
          difference_note: string | null
          discount_amount: number | null
          discount_pct: number | null
          discount_scope: string
          docx_url: string | null
          entitlements: Json | null
          generated_at: string | null
          hosting: string
          id: string
          implementation_confirmed_at: string | null
          implementation_confirmed_by: string | null
          implementation_discount_amount: number | null
          implementation_gross: number | null
          implementation_hourly_rate: number | null
          implementation_hours: number | null
          implementation_justification: string | null
          implementation_net: number | null
          implementation_source: string | null
          implementation_transition_rule_code: string | null
          implementation_transition_rule_id: string | null
          implementation_type: string | null
          include_requests_module: boolean
          language: string
          lead_id: string | null
          legacy_reference: string | null
          license_id: string | null
          license_model: string | null
          notes: string | null
          parent_proposal_id: string | null
          partner_uuid: string | null
          payment_terms: string | null
          pdf_url: string | null
          per_diem: number | null
          plan: number | null
          product_family: string
          project_name: string | null
          proposal_date: string
          proposal_mode: string | null
          renewal_change_mode: string
          renewal_id: string | null
          sent_at: string | null
          sent_by: string | null
          sent_method: string | null
          service_days: number | null
          service_hours: number | null
          services_discount_pct: number
          services_subtotal: number | null
          software_discount_pct: number
          software_subtotal: number | null
          source_plan: number | null
          source_type: string
          status: string
          target_plan: number | null
          target_product_family: string | null
          total_recurring: number | null
          total_year_1: number | null
          updated_at: string
          validated_at: string | null
          validated_by: string | null
          validity_days: number
          version: number
          web_users: number
        }
        Insert: {
          acceptance_date?: string | null
          acceptance_evidence_type?: string | null
          acceptance_file_path?: string | null
          acceptance_notes?: string | null
          acceptance_reference?: string | null
          accepted_at?: string | null
          accepted_by?: string | null
          backoffice_work_hours?: number | null
          business_config?: Json | null
          client_id?: string | null
          client_name: string
          commercial_fingerprint?: string | null
          commercial_reference: string
          commercial_revision: number
          commercial_root_id: string
          contract_id?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          deal_id?: string | null
          deployment?: string | null
          difference_category?: string | null
          difference_note?: string | null
          discount_amount?: number | null
          discount_pct?: number | null
          discount_scope?: string
          docx_url?: string | null
          entitlements?: Json | null
          generated_at?: string | null
          hosting?: string
          id?: string
          implementation_confirmed_at?: string | null
          implementation_confirmed_by?: string | null
          implementation_discount_amount?: number | null
          implementation_gross?: number | null
          implementation_hourly_rate?: number | null
          implementation_hours?: number | null
          implementation_justification?: string | null
          implementation_net?: number | null
          implementation_source?: string | null
          implementation_transition_rule_code?: string | null
          implementation_transition_rule_id?: string | null
          implementation_type?: string | null
          include_requests_module?: boolean
          language?: string
          lead_id?: string | null
          legacy_reference?: string | null
          license_id?: string | null
          license_model?: string | null
          notes?: string | null
          parent_proposal_id?: string | null
          partner_uuid?: string | null
          payment_terms?: string | null
          pdf_url?: string | null
          per_diem?: number | null
          plan?: number | null
          product_family?: string
          project_name?: string | null
          proposal_date?: string
          proposal_mode?: string | null
          renewal_change_mode?: string
          renewal_id?: string | null
          sent_at?: string | null
          sent_by?: string | null
          sent_method?: string | null
          service_days?: number | null
          service_hours?: number | null
          services_discount_pct?: number
          services_subtotal?: number | null
          software_discount_pct?: number
          software_subtotal?: number | null
          source_plan?: number | null
          source_type?: string
          status?: string
          target_plan?: number | null
          target_product_family?: string | null
          total_recurring?: number | null
          total_year_1?: number | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          validity_days?: number
          version?: number
          web_users?: number
        }
        Update: {
          acceptance_date?: string | null
          acceptance_evidence_type?: string | null
          acceptance_file_path?: string | null
          acceptance_notes?: string | null
          acceptance_reference?: string | null
          accepted_at?: string | null
          accepted_by?: string | null
          backoffice_work_hours?: number | null
          business_config?: Json | null
          client_id?: string | null
          client_name?: string
          commercial_fingerprint?: string | null
          commercial_reference?: string
          commercial_revision?: number
          commercial_root_id?: string
          contract_id?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          deal_id?: string | null
          deployment?: string | null
          difference_category?: string | null
          difference_note?: string | null
          discount_amount?: number | null
          discount_pct?: number | null
          discount_scope?: string
          docx_url?: string | null
          entitlements?: Json | null
          generated_at?: string | null
          hosting?: string
          id?: string
          implementation_confirmed_at?: string | null
          implementation_confirmed_by?: string | null
          implementation_discount_amount?: number | null
          implementation_gross?: number | null
          implementation_hourly_rate?: number | null
          implementation_hours?: number | null
          implementation_justification?: string | null
          implementation_net?: number | null
          implementation_source?: string | null
          implementation_transition_rule_code?: string | null
          implementation_transition_rule_id?: string | null
          implementation_type?: string | null
          include_requests_module?: boolean
          language?: string
          lead_id?: string | null
          legacy_reference?: string | null
          license_id?: string | null
          license_model?: string | null
          notes?: string | null
          parent_proposal_id?: string | null
          partner_uuid?: string | null
          payment_terms?: string | null
          pdf_url?: string | null
          per_diem?: number | null
          plan?: number | null
          product_family?: string
          project_name?: string | null
          proposal_date?: string
          proposal_mode?: string | null
          renewal_change_mode?: string
          renewal_id?: string | null
          sent_at?: string | null
          sent_by?: string | null
          sent_method?: string | null
          service_days?: number | null
          service_hours?: number | null
          services_discount_pct?: number
          services_subtotal?: number | null
          software_discount_pct?: number
          software_subtotal?: number | null
          source_plan?: number | null
          source_type?: string
          status?: string
          target_plan?: number | null
          target_product_family?: string | null
          total_recurring?: number | null
          total_year_1?: number | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          validity_days?: number
          version?: number
          web_users?: number
        }
        Relationships: [
          {
            foreignKeyName: "proposals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
          {
            foreignKeyName: "proposals_implementation_transition_rule_id_fkey"
            columns: ["implementation_transition_rule_id"]
            isOneToOne: false
            referencedRelation: "plan_transition_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_parent_proposal_id_fkey"
            columns: ["parent_proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "proposals_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "proposals_renewal_id_fkey"
            columns: ["renewal_id"]
            isOneToOne: false
            referencedRelation: "renewals"
            referencedColumns: ["id"]
          },
        ]
      }
      renewal_activities: {
        Row: {
          action: string
          created_at: string
          from_status: string | null
          id: string
          notes: string | null
          performed_by: string | null
          renewal_id: string
          to_status: string | null
        }
        Insert: {
          action: string
          created_at?: string
          from_status?: string | null
          id?: string
          notes?: string | null
          performed_by?: string | null
          renewal_id: string
          to_status?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          from_status?: string | null
          id?: string
          notes?: string | null
          performed_by?: string | null
          renewal_id?: string
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "renewal_activities_renewal_id_fkey"
            columns: ["renewal_id"]
            isOneToOne: false
            referencedRelation: "renewals"
            referencedColumns: ["id"]
          },
        ]
      }
      renewals: {
        Row: {
          alert_window_days: number | null
          assigned_owner: string | null
          assigned_user_id: string | null
          automation_source: string | null
          billing_frequency: string | null
          client_id: string
          closed_at: string | null
          closed_by: string | null
          closed_proposal_id: string | null
          closing_notes: string | null
          closure_snapshot: Json | null
          contract_id: string | null
          covered_by_contract_id: string | null
          created_at: string
          estimated_value: number | null
          final_value: number | null
          id: string
          is_covered_by_contract: boolean
          last_interaction: string | null
          license_id: string | null
          loss_reason: string | null
          next_renewal_id: string | null
          notes: string | null
          notice_period_days: number | null
          one_time_value: number | null
          outcome: string | null
          partner_id: string | null
          partner_uuid: string | null
          previous_recurring_value: number | null
          previous_renewal_id: string | null
          priority: string | null
          renewal_date: string | null
          renewal_effective_date: string | null
          renewal_type: string
          renewed_recurring_value: number | null
          source_proposal_id: string | null
          status: string
          target_id: string | null
          target_type: string | null
          updated_at: string
        }
        Insert: {
          alert_window_days?: number | null
          assigned_owner?: string | null
          assigned_user_id?: string | null
          automation_source?: string | null
          billing_frequency?: string | null
          client_id: string
          closed_at?: string | null
          closed_by?: string | null
          closed_proposal_id?: string | null
          closing_notes?: string | null
          closure_snapshot?: Json | null
          contract_id?: string | null
          covered_by_contract_id?: string | null
          created_at?: string
          estimated_value?: number | null
          final_value?: number | null
          id?: string
          is_covered_by_contract?: boolean
          last_interaction?: string | null
          license_id?: string | null
          loss_reason?: string | null
          next_renewal_id?: string | null
          notes?: string | null
          notice_period_days?: number | null
          one_time_value?: number | null
          outcome?: string | null
          partner_id?: string | null
          partner_uuid?: string | null
          previous_recurring_value?: number | null
          previous_renewal_id?: string | null
          priority?: string | null
          renewal_date?: string | null
          renewal_effective_date?: string | null
          renewal_type?: string
          renewed_recurring_value?: number | null
          source_proposal_id?: string | null
          status?: string
          target_id?: string | null
          target_type?: string | null
          updated_at?: string
        }
        Update: {
          alert_window_days?: number | null
          assigned_owner?: string | null
          assigned_user_id?: string | null
          automation_source?: string | null
          billing_frequency?: string | null
          client_id?: string
          closed_at?: string | null
          closed_by?: string | null
          closed_proposal_id?: string | null
          closing_notes?: string | null
          closure_snapshot?: Json | null
          contract_id?: string | null
          covered_by_contract_id?: string | null
          created_at?: string
          estimated_value?: number | null
          final_value?: number | null
          id?: string
          is_covered_by_contract?: boolean
          last_interaction?: string | null
          license_id?: string | null
          loss_reason?: string | null
          next_renewal_id?: string | null
          notes?: string | null
          notice_period_days?: number | null
          one_time_value?: number | null
          outcome?: string | null
          partner_id?: string | null
          partner_uuid?: string | null
          previous_recurring_value?: number | null
          previous_renewal_id?: string | null
          priority?: string | null
          renewal_date?: string | null
          renewal_effective_date?: string | null
          renewal_type?: string
          renewed_recurring_value?: number | null
          source_proposal_id?: string | null
          status?: string
          target_id?: string | null
          target_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "renewals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "renewals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "renewals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_covered_by_contract_id_fkey"
            columns: ["covered_by_contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "renewals_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
        ]
      }
      role_permission_templates: {
        Row: {
          access_level: string
          id: string
          module_key: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        Insert: {
          access_level?: string
          id?: string
          module_key: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          access_level?: string
          id?: string
          module_key?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      stage_gate_overrides: {
        Row: {
          created_at: string
          deal_id: string | null
          entity_type: string
          from_stage: string | null
          id: string
          lead_id: string | null
          missing_evidence: Json
          performed_by: string | null
          reason: string
          to_stage: string
        }
        Insert: {
          created_at?: string
          deal_id?: string | null
          entity_type: string
          from_stage?: string | null
          id?: string
          lead_id?: string | null
          missing_evidence?: Json
          performed_by?: string | null
          reason: string
          to_stage: string
        }
        Update: {
          created_at?: string
          deal_id?: string | null
          entity_type?: string
          from_stage?: string | null
          id?: string
          lead_id?: string | null
          missing_evidence?: Json
          performed_by?: string | null
          reason?: string
          to_stage?: string
        }
        Relationships: [
          {
            foreignKeyName: "stage_gate_overrides_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stage_gate_overrides_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_deal_reconciliation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stage_gate_overrides_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stage_gate_overrides_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "v_deal_ownership_status"
            referencedColumns: ["deal_id"]
          },
          {
            foreignKeyName: "stage_gate_overrides_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "incoming_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      target_account_activities: {
        Row: {
          channel: string | null
          created_at: string
          id: string
          notes: string | null
          outcome: string | null
          performed_at: string
          performed_by: string | null
          person_id: string | null
          target_account_id: string
        }
        Insert: {
          channel?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          outcome?: string | null
          performed_at?: string
          performed_by?: string | null
          person_id?: string | null
          target_account_id: string
        }
        Update: {
          channel?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          outcome?: string | null
          performed_at?: string
          performed_by?: string | null
          person_id?: string | null
          target_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "target_account_activities_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "target_account_people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "target_account_activities_target_account_id_fkey"
            columns: ["target_account_id"]
            isOneToOne: false
            referencedRelation: "target_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      target_account_evidence: {
        Row: {
          created_at: string
          created_by: string | null
          evidence_date: string | null
          fact: string
          id: string
          link: string | null
          source: string | null
          target_account_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          evidence_date?: string | null
          fact: string
          id?: string
          link?: string | null
          source?: string | null
          target_account_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          evidence_date?: string | null
          fact?: string
          id?: string
          link?: string | null
          source?: string | null
          target_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "target_account_evidence_target_account_id_fkey"
            columns: ["target_account_id"]
            isOneToOne: false
            referencedRelation: "target_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      target_account_people: {
        Row: {
          conversation_role: string
          created_at: string
          created_by: string | null
          email: string | null
          full_name: string
          id: string
          is_primary_contact: boolean
          job_title: string | null
          linkedin_url: string | null
          notes: string | null
          phone: string | null
          target_account_id: string
        }
        Insert: {
          conversation_role?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          full_name: string
          id?: string
          is_primary_contact?: boolean
          job_title?: string | null
          linkedin_url?: string | null
          notes?: string | null
          phone?: string | null
          target_account_id: string
        }
        Update: {
          conversation_role?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          full_name?: string
          id?: string
          is_primary_contact?: boolean
          job_title?: string | null
          linkedin_url?: string | null
          notes?: string | null
          phone?: string | null
          target_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "target_account_people_target_account_id_fkey"
            columns: ["target_account_id"]
            isOneToOne: false
            referencedRelation: "target_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      target_account_signals: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          signal_date: string | null
          signal_type: string
          source: string | null
          target_account_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          signal_date?: string | null
          signal_type: string
          source?: string | null
          target_account_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          signal_date?: string | null
          signal_type?: string
          source?: string | null
          target_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "target_account_signals_target_account_id_fkey"
            columns: ["target_account_id"]
            isOneToOne: false
            referencedRelation: "target_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      target_accounts: {
        Row: {
          access_score: number
          company_name: string
          complexity_score: number
          confidence: string
          converted_lead_id: string | null
          country: string
          created_at: string
          created_by: string | null
          deprioritised_reason: string | null
          fit_indicators: Json
          fit_score: number
          id: string
          industry: string | null
          key_research_gap: string | null
          maintenance_environment: string | null
          maintenance_hypothesis: string | null
          owner_user_id: string | null
          partner_uuid: string | null
          priority_total: number | null
          signal_score: number
          size_context: string | null
          status: string
          unknowns: Json
          updated_at: string
          website: string | null
          website_domain: string | null
        }
        Insert: {
          access_score?: number
          company_name: string
          complexity_score?: number
          confidence?: string
          converted_lead_id?: string | null
          country: string
          created_at?: string
          created_by?: string | null
          deprioritised_reason?: string | null
          fit_indicators?: Json
          fit_score?: number
          id?: string
          industry?: string | null
          key_research_gap?: string | null
          maintenance_environment?: string | null
          maintenance_hypothesis?: string | null
          owner_user_id?: string | null
          partner_uuid?: string | null
          priority_total?: number | null
          signal_score?: number
          size_context?: string | null
          status?: string
          unknowns?: Json
          updated_at?: string
          website?: string | null
          website_domain?: string | null
        }
        Update: {
          access_score?: number
          company_name?: string
          complexity_score?: number
          confidence?: string
          converted_lead_id?: string | null
          country?: string
          created_at?: string
          created_by?: string | null
          deprioritised_reason?: string | null
          fit_indicators?: Json
          fit_score?: number
          id?: string
          industry?: string | null
          key_research_gap?: string | null
          maintenance_environment?: string | null
          maintenance_hypothesis?: string | null
          owner_user_id?: string | null
          partner_uuid?: string | null
          priority_total?: number | null
          signal_score?: number
          size_context?: string | null
          status?: string
          unknowns?: Json
          updated_at?: string
          website?: string | null
          website_domain?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "target_accounts_converted_lead_id_fkey"
            columns: ["converted_lead_id"]
            isOneToOne: false
            referencedRelation: "incoming_leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "target_accounts_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "target_accounts_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "target_accounts_partner_uuid_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
        ]
      }
      training_courses: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          estimated_duration_minutes: number | null
          id: string
          is_active: boolean | null
          required_for_tier: number | null
          sort_order: number | null
          thumbnail_url: string | null
          title: string
          updated_at: string | null
          visibility_scope: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          estimated_duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          required_for_tier?: number | null
          sort_order?: number | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string | null
          visibility_scope?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          estimated_duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          required_for_tier?: number | null
          sort_order?: number | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string | null
          visibility_scope?: string | null
        }
        Relationships: []
      }
      training_modules: {
        Row: {
          content_type: string | null
          content_url: string | null
          course_id: string
          created_at: string | null
          description: string | null
          duration_minutes: number | null
          id: string
          order_index: number | null
          quiz_required: boolean | null
          title: string
        }
        Insert: {
          content_type?: string | null
          content_url?: string | null
          course_id: string
          created_at?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          order_index?: number | null
          quiz_required?: boolean | null
          title: string
        }
        Update: {
          content_type?: string | null
          content_url?: string | null
          course_id?: string
          created_at?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          order_index?: number | null
          quiz_required?: boolean | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "training_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      training_progress: {
        Row: {
          completed_at: string | null
          course_id: string
          created_at: string | null
          id: string
          is_completed: boolean | null
          module_id: string | null
          progress_pct: number | null
          score: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          course_id: string
          created_at?: string | null
          id?: string
          is_completed?: boolean | null
          module_id?: string | null
          progress_pct?: number | null
          score?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          course_id?: string
          created_at?: string | null
          id?: string
          is_completed?: boolean | null
          module_id?: string | null
          progress_pct?: number | null
          score?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "training_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "training_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      user_module_permissions: {
        Row: {
          access_level: string
          created_at: string
          id: string
          is_override: boolean
          module_key: string
          updated_at: string
          user_id: string
        }
        Insert: {
          access_level?: string
          created_at?: string
          id?: string
          is_override?: boolean
          module_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_level?: string
          created_at?: string
          id?: string
          is_override?: boolean
          module_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      client_commercial_intelligence: {
        Row: {
          active_contract_count: number | null
          active_license_count: number | null
          active_modules: Json | null
          active_plugins: Json | null
          active_renewal_count: number | null
          api_access: boolean | null
          backoffice_users: number | null
          client_id: string | null
          client_name: string | null
          commercial_score: number | null
          confidence: string | null
          country: string | null
          days_to_renewal: number | null
          deployment_type: string | null
          expansion_potential: number | null
          has_active_renewal: boolean | null
          has_contract: boolean | null
          has_license: boolean | null
          high_confidence_potential: number | null
          license_family: string | null
          license_variant: string | null
          low_confidence_potential: number | null
          medium_confidence_potential: number | null
          missing_modules: Json | null
          missing_plugins: Json | null
          next_renewal_date: string | null
          next_renewal_value: number | null
          not_renewed_items: Json | null
          one_time_items: Json | null
          one_time_value: number | null
          partner_id: string | null
          partner_name: string | null
          proposed_not_purchased: Json | null
          recommended_actions: Json | null
          recurring_arr: number | null
          recurring_items: Json | null
          renewal_risk: string | null
          risk_signals: Json | null
          sat_active: boolean | null
          sector: string | null
          updated_at: string | null
          upsell_opportunities: Json | null
          web_users: number | null
          year1_value: number | null
        }
        Relationships: []
      }
      partner_metrics: {
        Row: {
          clients: number | null
          engagement_score: number | null
          factors: Json | null
          health_score: number | null
          maturity: string | null
          momentum_score: number | null
          negative_factors: string[] | null
          partner_id: string | null
          pipeline: number | null
          positive_factors: string[] | null
          relationship_score: number | null
          revenue: number | null
        }
        Relationships: []
      }
      unified_tasks: {
        Row: {
          company_name: string | null
          completed_at: string | null
          created_at: string | null
          description: string | null
          due_date: string | null
          id: string | null
          is_auto: boolean | null
          owner_email: string | null
          owner_name: string | null
          owner_user_id: string | null
          priority: string | null
          priority_score: number | null
          related_entity_id: string | null
          related_route: string | null
          related_type: string | null
          revenue_impact: number | null
          source: string | null
          source_id: string | null
          status: string | null
          task_type: string | null
          title: string | null
        }
        Relationships: []
      }
      v_analytics_deal_reconciliation: {
        Row: {
          assigned_user_id: string | null
          authoritative_value: number | null
          company_name: string | null
          country_normalized: string | null
          country_raw: string | null
          created_at: string | null
          deal_probability: number | null
          expected_value: number | null
          id: string | null
          in_pipeline: boolean | null
          in_revenue: boolean | null
          lost_at: string | null
          owner_display_name: string | null
          ownership_status: string | null
          partner_id: string | null
          resolved_probability: number | null
          salesperson: string | null
          stage: string | null
          status: string | null
          status_changed_at: string | null
          total_value: number | null
          updated_at: string | null
          weighted_value: number | null
          won_at: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "deals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      v_analytics_outcomes: {
        Row: {
          closed_at: string | null
          id: string | null
          partner_id: string | null
          status: string | null
          value: number | null
        }
        Insert: {
          closed_at?: never
          id?: string | null
          partner_id?: string | null
          status?: string | null
          value?: never
        }
        Update: {
          closed_at?: never
          id?: string | null
          partner_id?: string | null
          status?: string | null
          value?: never
        }
        Relationships: []
      }
      v_analytics_partner_summary: {
        Row: {
          active_client_count: number | null
          billed_revenue_lifetime: number | null
          billed_revenue_ytd: number | null
          client_count: number | null
          company_name: string | null
          country: string | null
          open_deal_count: number | null
          open_pipeline: number | null
          partner_id: string | null
          pipeline: number | null
          won_deal_count: number | null
          won_new_business_count: number | null
          won_new_business_value: number | null
        }
        Relationships: []
      }
      v_analytics_pipeline_monthly: {
        Row: {
          month_key: string | null
          month_label: string | null
          open_deal_count: number | null
          pipeline_value: number | null
        }
        Relationships: []
      }
      v_analytics_pipeline_stage: {
        Row: {
          deal_count: number | null
          stage: string | null
          total_value: number | null
          weighted_value: number | null
        }
        Relationships: []
      }
      v_analytics_pipeline_summary: {
        Row: {
          avg_deal_size: number | null
          open_deals: number | null
          pipeline_value: number | null
          weighted_pipeline: number | null
          win_rate: number | null
        }
        Relationships: []
      }
      v_analytics_renewals_summary: {
        Row: {
          lost: number | null
          overdue: number | null
          success_rate: number | null
          total: number | null
          upcoming: number | null
          won: number | null
          won_value: number | null
        }
        Relationships: []
      }
      v_analytics_revenue_by_country: {
        Row: {
          country: string | null
          revenue: number | null
          won_deal_count: number | null
        }
        Relationships: []
      }
      v_analytics_revenue_monthly: {
        Row: {
          month_key: string | null
          month_label: string | null
          revenue: number | null
          won_deal_count: number | null
        }
        Relationships: []
      }
      v_analytics_sales_by_user: {
        Row: {
          is_active: boolean | null
          lost_count: number | null
          open_count: number | null
          partner_id: string | null
          pipeline_value: number | null
          user_email: string | null
          user_full_name: string | null
          user_id: string | null
          weighted_pipeline: number | null
          won_count: number | null
          won_revenue: number | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "profiles_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
        ]
      }
      v_analytics_sales_performance: {
        Row: {
          is_unlinked: boolean | null
          lost_count: number | null
          open_count: number | null
          pipeline_value: number | null
          sales_key: string | null
          sales_name: string | null
          user_id: string | null
          weighted_pipeline: number | null
          won_count: number | null
          won_revenue: number | null
        }
        Relationships: []
      }
      v_client_revenue_summary: {
        Row: {
          clients_with_revenue: number | null
          lifetime_revenue: number | null
          revenue_entry_count: number | null
          revenue_ytd: number | null
        }
        Relationships: []
      }
      v_deal_ownership_status: {
        Row: {
          assigned_user_id: string | null
          deal_id: string | null
          owner_display_name: string | null
          ownership_status: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_by_user"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "deals_assigned_user_id_fkey"
            columns: ["assigned_user_id"]
            isOneToOne: false
            referencedRelation: "v_analytics_sales_performance"
            referencedColumns: ["user_id"]
          },
        ]
      }
      v_revenue_history_enriched: {
        Row: {
          amount: number | null
          client_id: string | null
          country: string | null
          currency: string | null
          id: string | null
          partner_name: string | null
          partner_uuid: string | null
          revenue_date: string | null
          revenue_type: string | null
          source: string | null
          source_reference: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_revenue_history_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_revenue_history_partner_id_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partner_metrics"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "client_revenue_history_partner_id_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_revenue_history_partner_id_fkey"
            columns: ["partner_uuid"]
            isOneToOne: false
            referencedRelation: "v_analytics_partner_summary"
            referencedColumns: ["partner_id"]
          },
        ]
      }
    }
    Functions: {
      academy_analytics_attempt: {
        Args: { _attempt_id: string }
        Returns: Json
      }
      academy_analytics_learners: { Args: { _filters?: Json }; Returns: Json }
      academy_analytics_overview: { Args: { _filters?: Json }; Returns: Json }
      academy_analytics_partners: { Args: { _filters?: Json }; Returns: Json }
      academy_analytics_questions: {
        Args: { _module_id?: string }
        Returns: Json
      }
      academy_analytics_user: { Args: { _user_id: string }; Returns: Json }
      academy_answer_is_correct:
        | {
            Args: { _correct: Json; _given: Json; _type: string }
            Returns: boolean
          }
        | {
            Args: {
              _correct: Json
              _given: Json
              _options: Json
              _type: string
            }
            Returns: boolean
          }
      academy_attempt_audit: { Args: { _attempt_id: string }; Returns: Json }
      academy_cert_answer: {
        Args: { _answer: Json; _attempt_id: string; _question_id: string }
        Returns: undefined
      }
      academy_cert_blueprint_ok:
        | { Args: { _ids: string[] }; Returns: boolean }
        | { Args: { _ids: string[]; _settings: Json }; Returns: boolean }
      academy_cert_default_settings: { Args: never; Returns: Json }
      academy_cert_effective_settings: { Args: { _raw: Json }; Returns: Json }
      academy_cert_eligibility: { Args: { _module_id: string }; Returns: Json }
      academy_cert_result: { Args: { _attempt_id: string }; Returns: Json }
      academy_cert_select_questions: {
        Args: { _module_id: string; _prev: string[] }
        Returns: string[]
      }
      academy_cert_settings: { Args: { _module_id: string }; Returns: Json }
      academy_cert_settings_error: { Args: { _s: Json }; Returns: string }
      academy_cert_start: { Args: { _module_id: string }; Returns: string }
      academy_cert_state: { Args: { _attempt_id: string }; Returns: Json }
      academy_cert_submit: { Args: { _attempt_id: string }; Returns: Json }
      academy_complete_mission: {
        Args: { _completed: boolean; _mission_id: string }
        Returns: {
          out_is_completed: boolean
          out_module_id: string
          out_progress_pct: number
          out_status: string
        }[]
      }
      academy_import_records: {
        Args: {
          _entity: string
          _mode?: string
          _module_id: string
          _rows: Json
        }
        Returns: Json
      }
      academy_item_access: { Args: { _module_id: string }; Returns: Json }
      academy_learning_events_safe_token: {
        Args: { _value: string }
        Returns: boolean
      }
      academy_managed_certificates: {
        Args: { _partner_id?: string }
        Returns: Json
      }
      academy_module_progress_pct: {
        Args: { _module_id: string; _user_id: string }
        Returns: number
      }
      academy_my_analytics_perms: { Args: never; Returns: Json }
      academy_my_certificates: { Args: never; Returns: Json }
      academy_resolve_option: {
        Args: { _options: Json; _value: Json }
        Returns: string
      }
      academy_set_checklist_state: {
        Args: { _mission_id: string; _state: Json }
        Returns: undefined
      }
      academy_snapshot_attempt: {
        Args: { _attempt_id: string }
        Returns: undefined
      }
      academy_swap_sort_order: {
        Args: { _a: string; _b: string; _entity: string }
        Returns: undefined
      }
      academy_update_record: {
        Args: {
          _entity: string
          _expected_updated_at: string
          _id: string
          _patch: Json
        }
        Returns: string
      }
      academy_verify_certificate: {
        Args: { _reference: string }
        Returns: Json
      }
      academy_visible_learners: {
        Args: never
        Returns: {
          country: string
          email: string
          full_name: string
          is_active: boolean
          is_hq: boolean
          partner_id: string
          partner_name: string
          user_id: string
        }[]
      }
      access_level_rank: { Args: { _lvl: string }; Returns: number }
      active_hq_admin_count: { Args: never; Returns: number }
      announcement_recipients: {
        Args: { _announcement_id: string }
        Returns: {
          user_id: string
        }[]
      }
      apply_role_template_to_user: {
        Args: { _overwrite_overrides?: boolean; _user_id: string }
        Returns: undefined
      }
      award_deal_proposal: {
        Args: {
          _contract_lines: Json
          _deal_id: string
          _existing_client_id: string
          _license: Json
          _notice_days?: number
          _proposal_id: string
          _start_date?: string
        }
        Returns: Json
      }
      can_access_academy: { Args: never; Returns: boolean }
      can_access_client_proposal: {
        Args: { _client_id: string; _partner_uuid: string }
        Returns: boolean
      }
      can_access_renewal_proposal: {
        Args: { _client_id: string; _partner_uuid: string; _renewal_id: string }
        Returns: boolean
      }
      can_admin_module: {
        Args: { _module_key: string; _user_id: string }
        Returns: boolean
      }
      can_edit_module: {
        Args: { _module_key: string; _user_id: string }
        Returns: boolean
      }
      can_manage_client: { Args: { _client_id: string }; Returns: boolean }
      can_manage_client_additions: {
        Args: { _client_id: string }
        Returns: boolean
      }
      can_manage_deal: { Args: { _deal_id: string }; Returns: boolean }
      can_manage_lead: { Args: { _lead_id: string }; Returns: boolean }
      can_manage_partner: { Args: { _partner_id: string }; Returns: boolean }
      can_manage_proposal_document: {
        Args: { _proposal_id: string }
        Returns: boolean
      }
      can_manage_proposal_source: {
        Args: {
          _client_id: string
          _deal_id: string
          _partner_uuid: string
          _renewal_id: string
          _source_type: string
        }
        Returns: boolean
      }
      can_manage_target_account: {
        Args: { _account_id: string }
        Returns: boolean
      }
      can_view_client: { Args: { _client_id: string }; Returns: boolean }
      can_view_deal: { Args: { _deal_id: string }; Returns: boolean }
      can_view_lead: { Args: { _lead_id: string }; Returns: boolean }
      can_view_module: {
        Args: { _module_key: string; _user_id: string }
        Returns: boolean
      }
      can_view_partner: { Args: { _partner_id: string }; Returns: boolean }
      can_view_proposal_document: {
        Args: { _proposal_id: string }
        Returns: boolean
      }
      can_view_proposal_source: {
        Args: {
          _client_id: string
          _deal_id: string
          _partner_uuid: string
          _renewal_id: string
          _source_type: string
        }
        Returns: boolean
      }
      can_view_target_account: {
        Args: { _account_id: string }
        Returns: boolean
      }
      close_renewal: {
        Args: {
          _closing_notes?: string
          _effective_date?: string
          _loss_reason?: string
          _next_renewal_date?: string
          _outcome: string
          _proposal_id?: string
          _renewal_id: string
        }
        Returns: Json
      }
      close_renewal_core: {
        Args: {
          _closing_notes?: string
          _effective_date?: string
          _loss_reason?: string
          _next_renewal_date?: string
          _outcome: string
          _proposal_id?: string
          _renewal_id: string
        }
        Returns: Json
      }
      commercial_addition_action: {
        Args: { _action: string; _details?: Json; _proposal_id: string }
        Returns: Json
      }
      complete_proposal_preparation: {
        Args: {
          _payload: Json
          _preparation_id: string
          _preparation_updated_at: string
        }
        Returns: string
      }
      convert_target_account_to_lead: {
        Args: { _account_id: string; _notes?: string }
        Returns: string
      }
      customer_explorer_access: { Args: never; Returns: Json }
      customer_explorer_configure: {
        Args: { new_mode: string; pilot_ids?: string[] }
        Returns: Json
      }
      customer_explorer_save_hq_batch: {
        Args: { items: Json }
        Returns: number
      }
      customer_explorer_settings: { Args: never; Returns: Json }
      deal_row_access: {
        Args: {
          _assigned: string
          _engine: string
          _mode: string
          _partner_id: string
          _uid: string
        }
        Returns: boolean
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: { Args: never; Returns: undefined }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      fin02_assert_business_award: {
        Args: { _contract_lines: Json; _license: Json; _proposal_id: string }
        Returns: undefined
      }
      generate_partner_code: {
        Args: { _company_name: string; _country_code: string }
        Returns: string
      }
      get_client_commercial_intelligence: {
        Args: { client_uuid: string }
        Returns: {
          active_contract_count: number
          active_license_count: number
          active_modules: Json
          active_plugins: Json
          active_renewal_count: number
          api_access: boolean
          backoffice_users: number
          client_id: string
          client_name: string
          commercial_score: number
          confidence: string
          country: string
          days_to_renewal: number
          deployment_type: string
          expansion_potential: number
          has_active_renewal: boolean
          has_contract: boolean
          has_license: boolean
          high_confidence_potential: number
          license_family: string
          license_variant: string
          low_confidence_potential: number
          medium_confidence_potential: number
          missing_modules: Json
          missing_plugins: Json
          next_renewal_date: string
          next_renewal_value: number
          not_renewed_items: Json
          one_time_items: Json
          one_time_value: number
          partner_id: string
          partner_name: string
          proposed_not_purchased: Json
          recommended_actions: Json
          recurring_arr: number
          recurring_items: Json
          renewal_risk: string
          risk_signals: Json
          sat_active: boolean
          sector: string
          updated_at: string
          upsell_opportunities: Json
          web_users: number
          year1_value: number
        }[]
      }
      get_effective_permissions: {
        Args: { _user_id: string }
        Returns: {
          access_level: string
          is_override: boolean
          module_key: string
          template_level: string
        }[]
      }
      get_my_effective_permissions: {
        Args: never
        Returns: {
          access_level: string
          is_override: boolean
          module_key: string
          template_level: string
        }[]
      }
      get_user_partner_id: { Args: { _user_id: string }; Returns: string }
      has_academy_analytics_perm: { Args: { _perm: string }; Returns: boolean }
      has_module_access: {
        Args: { _module_key: string; _required_level: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_academy_admin: { Args: never; Returns: boolean }
      is_direct_deal_ref: {
        Args: { _entity: string; _related_type: string }
        Returns: boolean
      }
      is_hq_user: { Args: { _user_id: string }; Returns: boolean }
      is_partner_manager_for_partner: {
        Args: { _partner_id: string; _user_id: string }
        Returns: boolean
      }
      license_expiry_kind: {
        Args: { l: Database["public"]["Tables"]["licenses"]["Row"] }
        Returns: string
      }
      license_expiry_recipient: {
        Args: { _client_id: string }
        Returns: Record<string, unknown>
      }
      link_renewal_proposal: {
        Args: {
          _action: string
          _notes?: string
          _performed_by?: string
          _proposal_id: string
          _renewal_id: string
        }
        Returns: string
      }
      list_direct_sales_owners: {
        Args: never
        Returns: {
          full_name: string
          id: string
        }[]
      }
      mark_proposal_sent: {
        Args: {
          _method?: string
          _note?: string
          _proposal_id: string
          _sent_date?: string
        }
        Returns: Json
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      my_sales_capability: { Args: never; Returns: string }
      normalize_country: { Args: { _input: string }; Returns: string }
      notifications_daily_run: { Args: { _dry_run?: boolean }; Returns: Json }
      notify: {
        Args: {
          _category?: string
          _client_id?: string
          _dedupe_key: string
          _email?: boolean
          _entity_id: string
          _entity_type: string
          _event: string
          _link: string
          _message: string
          _partner_id?: string
          _priority: string
          _recipient: string
          _renewal_id?: string
          _title: string
          _type?: string
        }
        Returns: boolean
      }
      notify_hq_admins: {
        Args: {
          _dedupe_base: string
          _email?: boolean
          _event: string
          _link: string
          _message: string
          _priority?: string
          _title: string
        }
        Returns: number
      }
      notify_license_expiry: { Args: { _dry_run?: boolean }; Returns: Json }
      notify_overdue_tasks: { Args: { _dry_run?: boolean }; Returns: Json }
      partner_growth_access: {
        Args: { required_level?: string }
        Returns: boolean
      }
      pg_complete_partner_invitation: {
        Args: { p_token: string; p_user_id: string }
        Returns: undefined
      }
      pg_convert_prospect: {
        Args: {
          p_confirmed?: boolean
          p_legal_name: string
          p_prospect_id: string
          p_registered_address: string
          p_registration_number: string
          p_signatory_name: string
        }
        Returns: string
      }
      pg_fail_partner_invitation: {
        Args: { p_reason_code: string; p_token: string }
        Returns: undefined
      }
      pg_is_probationary_partner: { Args: never; Returns: boolean }
      pg_reserve_partner_invitation: {
        Args: { p_contact_id: string; p_prospect_id: string }
        Returns: {
          contact_email: string
          contact_name: string
          partner_id: string
          reservation_token: string
          role_name: string
        }[]
      }
      pg_submit_partner_referral: {
        Args: {
          p_company_name: string
          p_contact_name: string
          p_country: string
          p_email: string
          p_notes?: string
        }
        Returns: string
      }
      pipeline_stage_probability: { Args: { _stage: string }; Returns: number }
      preview_sharpspring_opportunity_sync: {
        Args: {
          payload: Json
          target_partner_id?: string
          target_user_id?: string
        }
        Returns: Json
      }
      promote_lead_to_deal: {
        Args: { _deal: Json; _lead_id: string; _override?: Json }
        Returns: string
      }
      proposal_contract_recurring: {
        Args: { _proposal_id: string }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      reassign_renewal_owner: {
        Args: { _new_owner: string; _reason?: string; _renewal_id: string }
        Returns: Json
      }
      recalculate_contract_total: {
        Args: { _contract_id: string }
        Returns: number
      }
      record_proposal_acceptance: {
        Args: {
          _acceptance_date: string
          _evidence_type: string
          _file_path?: string
          _notes?: string
          _proposal_id: string
          _reference?: string
        }
        Returns: Json
      }
      recover_addition_preparation: {
        Args: { _expected_updated_at: string; _id: string }
        Returns: Json
      }
      refresh_partner_revenue_totals: {
        Args: { p_partner_id: string }
        Returns: undefined
      }
      renewal_automation_run:
        | { Args: { _batch_size?: number; _lead_days?: number }; Returns: Json }
        | {
            Args: {
              _batch_size?: number
              _client_ids?: string[]
              _lead_days?: number
            }
            Returns: Json
          }
      renewal_canonical_partner: {
        Args: { _renewal_id: string }
        Returns: string
      }
      renewal_close_readiness: {
        Args: { _outcome?: string; _proposal_id?: string; _renewal_id: string }
        Returns: Json
      }
      renewal_line_class: {
        Args: {
          _description: string
          _is_recurring?: boolean
          _line_type: string
        }
        Returns: string
      }
      renewal_line_type_for: {
        Args: { _category: string; _name: string; _recurring: boolean }
        Returns: string
      }
      renewal_notify: {
        Args: {
          _client_id: string
          _event: string
          _message: string
          _partner_id: string
          _recipient: string
          _renewal_id: string
          _title: string
          _type?: string
        }
        Returns: boolean
      }
      renewal_notify_hq: {
        Args: {
          _client_id: string
          _event: string
          _message: string
          _partner_id: string
          _renewal_id: string
          _title: string
          _type?: string
        }
        Returns: number
      }
      renewal_operational_state: {
        Args: {
          _closed_at: string
          _outcome: string
          _proposal_status: string
          _renewal_date: string
          _status: string
        }
        Returns: string
      }
      renewal_revenue_backfill: {
        Args: { _dry_run?: boolean; _renewal_id?: string }
        Returns: Json
      }
      report_integration_failure: {
        Args: { _error_class: string; _source: string }
        Returns: number
      }
      reset_user_to_role_template: {
        Args: { _user_id: string }
        Returns: undefined
      }
      resolve_renewal_owner: { Args: { _renewal_id: string }; Returns: string }
      resolve_user_by_name: { Args: { _name: string }; Returns: string }
      sales_capability: { Args: { _uid: string }; Returns: string }
      save_commercial_addition_draft: {
        Args: {
          _expected_updated_at: string
          _payload: Json
          _proposal_id: string
        }
        Returns: string
      }
      save_proposal_preparation: {
        Args: {
          _body: Json
          _client_id: string
          _contract_id: string
          _expected_updated_at: string
          _id: string
          _kind: string
          _license_id: string
          _proposal_id?: string
          _proposal_updated_at?: string
        }
        Returns: Json
      }
      save_renewal_proposal: {
        Args: {
          _items: Json
          _notes?: string
          _payload: Json
          _performed_by?: string
          _proposal_id: string
          _renewal_id: string
        }
        Returns: string
      }
      sync_role_template_to_users: {
        Args: {
          _overwrite_overrides?: boolean
          _role: Database["public"]["Enums"]["app_role"]
        }
        Returns: number
      }
      validate_proposal: {
        Args: {
          _difference_category?: string
          _difference_note?: string
          _proposal_id: string
        }
        Returns: Json
      }
    }
    Enums: {
      app_role:
        | "hq_admin"
        | "partner_manager"
        | "hq_standard"
        | "partner_admin"
        | "partner_sales"
        | "partner_restricted"
        | "partner_connector"
        | "partner_reseller_trainee"
        | "partner_implementer_trainee"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
        "hq_admin",
        "partner_manager",
        "hq_standard",
        "partner_admin",
        "partner_sales",
        "partner_restricted",
        "partner_connector",
        "partner_reseller_trainee",
        "partner_implementer_trainee",
      ],
    },
  },
} as const
