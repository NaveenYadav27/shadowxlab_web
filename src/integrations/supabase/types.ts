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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_invitations: {
        Row: {
          accepted_at: string | null
          access_level: Database["public"]["Enums"]["access_level"]
          id: string
          invited_at: string
          invited_by: string
          status: Database["public"]["Enums"]["invitation_status"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          access_level?: Database["public"]["Enums"]["access_level"]
          id?: string
          invited_at?: string
          invited_by: string
          status?: Database["public"]["Enums"]["invitation_status"]
          user_id: string
        }
        Update: {
          accepted_at?: string | null
          access_level?: Database["public"]["Enums"]["access_level"]
          id?: string
          invited_at?: string
          invited_by?: string
          status?: Database["public"]["Enums"]["invitation_status"]
          user_id?: string
        }
        Relationships: []
      }
      ai_mentor_access: {
        Row: {
          created_at: string
          enabled_at: string | null
          enabled_by: string | null
          id: string
          is_enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled_at?: string | null
          enabled_by?: string | null
          id?: string
          is_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          enabled_at?: string | null
          enabled_by?: string | null
          id?: string
          is_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      analyst_role_assignments: {
        Row: {
          analyst_tier: Database["public"]["Enums"]["analyst_tier"]
          assigned_at: string
          assigned_by: string | null
          created_at: string
          id: string
          is_active: boolean
          notes: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analyst_tier?: Database["public"]["Enums"]["analyst_tier"]
          assigned_at?: string
          assigned_by?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          notes?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          analyst_tier?: Database["public"]["Enums"]["analyst_tier"]
          assigned_at?: string
          assigned_by?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          notes?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      astranova_visitors: {
        Row: {
          access_expires_at: string | null
          browser: string | null
          browser_version: string | null
          city: string | null
          country: string | null
          created_at: string
          device_type: string | null
          email: string
          email_otp: string | null
          email_verified: boolean
          first_visit_at: string
          full_name: string
          fully_verified: boolean
          id: string
          ip_address: string | null
          isp: string | null
          language: string | null
          last_visit_at: string
          latitude: number | null
          longitude: number | null
          mobile: string | null
          mobile_otp: string | null
          mobile_verified: boolean
          operating_system: string | null
          otp_created_at: string | null
          page_visited: string
          pages_viewed: string[]
          referrer: string | null
          region: string | null
          screen_resolution: string | null
          session_duration_seconds: number
          timezone: string | null
          total_visits: number
          updated_at: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          access_expires_at?: string | null
          browser?: string | null
          browser_version?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          email: string
          email_otp?: string | null
          email_verified?: boolean
          first_visit_at?: string
          full_name: string
          fully_verified?: boolean
          id?: string
          ip_address?: string | null
          isp?: string | null
          language?: string | null
          last_visit_at?: string
          latitude?: number | null
          longitude?: number | null
          mobile?: string | null
          mobile_otp?: string | null
          mobile_verified?: boolean
          operating_system?: string | null
          otp_created_at?: string | null
          page_visited?: string
          pages_viewed?: string[]
          referrer?: string | null
          region?: string | null
          screen_resolution?: string | null
          session_duration_seconds?: number
          timezone?: string | null
          total_visits?: number
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          access_expires_at?: string | null
          browser?: string | null
          browser_version?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          email?: string
          email_otp?: string | null
          email_verified?: boolean
          first_visit_at?: string
          full_name?: string
          fully_verified?: boolean
          id?: string
          ip_address?: string | null
          isp?: string | null
          language?: string | null
          last_visit_at?: string
          latitude?: number | null
          longitude?: number | null
          mobile?: string | null
          mobile_otp?: string | null
          mobile_verified?: boolean
          operating_system?: string | null
          otp_created_at?: string | null
          page_visited?: string
          pages_viewed?: string[]
          referrer?: string | null
          region?: string | null
          screen_resolution?: string | null
          session_duration_seconds?: number
          timezone?: string | null
          total_visits?: number
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          country: string | null
          created_at: string
          event_type: Database["public"]["Enums"]["audit_event_type"]
          id: string
          metadata: Json | null
          reason: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          event_type: Database["public"]["Enums"]["audit_event_type"]
          id?: string
          metadata?: Json | null
          reason?: string | null
          user_id?: string | null
        }
        Update: {
          country?: string | null
          created_at?: string
          event_type?: Database["public"]["Enums"]["audit_event_type"]
          id?: string
          metadata?: Json | null
          reason?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ccna_progress: {
        Row: {
          completed_at: string | null
          completed_labs: number
          created_at: string
          id: string
          module_id: number
          score: number | null
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_labs?: number
          created_at?: string
          id?: string
          module_id: number
          score?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          completed_labs?: number
          created_at?: string
          id?: string
          module_id?: number
          score?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      cohort_enrollments: {
        Row: {
          cohort_id: string
          created_at: string
          enrolled_at: string
          id: string
          is_active: boolean
          payment_status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cohort_id: string
          created_at?: string
          enrolled_at?: string
          id?: string
          is_active?: boolean
          payment_status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cohort_id?: string
          created_at?: string
          enrolled_at?: string
          id?: string
          is_active?: boolean
          payment_status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cohort_enrollments_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
        ]
      }
      cohorts: {
        Row: {
          created_at: string
          current_participants: number
          description: string | null
          end_date: string
          id: string
          is_active: boolean
          max_participants: number
          name: string
          start_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_participants?: number
          description?: string | null
          end_date: string
          id?: string
          is_active?: boolean
          max_participants?: number
          name: string
          start_date: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_participants?: number
          description?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          max_participants?: number
          name?: string
          start_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      course_enrollments: {
        Row: {
          course_code: Database["public"]["Enums"]["course_type"]
          created_at: string
          enrolled_at: string
          enrolled_by: string | null
          id: string
          is_active: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_code: Database["public"]["Enums"]["course_type"]
          created_at?: string
          enrolled_at?: string
          enrolled_by?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          course_code?: Database["public"]["Enums"]["course_type"]
          created_at?: string
          enrolled_at?: string
          enrolled_by?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      courses: {
        Row: {
          code: Database["public"]["Enums"]["course_type"]
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: Database["public"]["Enums"]["course_type"]
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          code?: Database["public"]["Enums"]["course_type"]
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      demo_access: {
        Row: {
          created_at: string
          demo_end_time: string | null
          demo_expired: boolean
          demo_lab_ids_accessed: string[]
          demo_start_time: string | null
          demo_time_used_seconds: number
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demo_end_time?: string | null
          demo_expired?: boolean
          demo_lab_ids_accessed?: string[]
          demo_start_time?: string | null
          demo_time_used_seconds?: number
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          demo_end_time?: string | null
          demo_expired?: boolean
          demo_lab_ids_accessed?: string[]
          demo_start_time?: string | null
          demo_time_used_seconds?: number
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      demo_resource_config: {
        Row: {
          course_code: Database["public"]["Enums"]["course_type"]
          created_at: string
          id: string
          is_active: boolean
          resource_id: string
          resource_type: string
        }
        ComputedFields: never
        Insert: {
          course_code?: Database["public"]["Enums"]["course_type"]
          created_at?: string
          id?: string
          is_active?: boolean
          resource_id: string
          resource_type: string
        }
        Update: {
          course_code?: Database["public"]["Enums"]["course_type"]
          created_at?: string
          id?: string
          is_active?: boolean
          resource_id?: string
          resource_type?: string
        }
        Relationships: []
      }
      lead_captures: {
        Row: {
          country: string
          created_at: string
          email: string
          experience_level: string | null
          full_name: string
          id: string
          lead_type: string
          preferred_cohort: string | null
          source_page: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          country?: string
          created_at?: string
          email: string
          experience_level?: string | null
          full_name: string
          id?: string
          lead_type?: string
          preferred_cohort?: string | null
          source_page?: string
          updated_at?: string
        }
        Update: {
          country?: string
          created_at?: string
          email?: string
          experience_level?: string | null
          full_name?: string
          id?: string
          lead_type?: string
          preferred_cohort?: string | null
          source_page?: string
          updated_at?: string
        }
        Relationships: []
      }
      learning_sessions: {
        Row: {
          course_code: string
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          id: string
          is_active: boolean
          lab_id: string | null
          module_id: number | null
          session_type: string
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_code: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          is_active?: boolean
          lab_id?: string | null
          module_id?: number | null
          session_type?: string
          started_at?: string
          user_id: string
        }
        Update: {
          course_code?: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          is_active?: boolean
          lab_id?: string | null
          module_id?: number | null
          session_type?: string
          started_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mentor_feedback: {
        Row: {
          decision_errors: string | null
          id: string
          recommendation: Database["public"]["Enums"]["mentor_recommendation"]
          struggle_areas: string | null
          submitted_at: string
          submitted_by: string
          suitability_assessment: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          decision_errors?: string | null
          id?: string
          recommendation: Database["public"]["Enums"]["mentor_recommendation"]
          struggle_areas?: string | null
          submitted_at?: string
          submitted_by: string
          suitability_assessment?: string | null
          user_id: string
        }
        Update: {
          decision_errors?: string | null
          id?: string
          recommendation?: Database["public"]["Enums"]["mentor_recommendation"]
          struggle_areas?: string | null
          submitted_at?: string
          submitted_by?: string
          suitability_assessment?: string | null
          user_id?: string
        }
        Relationships: []
      }
      page_access_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          created_at: string
          id: string
          is_active: boolean
          page_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          page_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          page_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      platform_traffic: {
        Row: {
          browser: string | null
          city: string | null
          country: string | null
          created_at: string
          device_type: string | null
          duration_seconds: number | null
          id: string
          ip_address: string | null
          is_authenticated: boolean | null
          language: string | null
          operating_system: string | null
          page_path: string
          page_title: string | null
          referrer: string | null
          screen_resolution: string | null
          session_id: string
          user_id: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          duration_seconds?: number | null
          id?: string
          ip_address?: string | null
          is_authenticated?: boolean | null
          language?: string | null
          operating_system?: string | null
          page_path: string
          page_title?: string | null
          referrer?: string | null
          screen_resolution?: string | null
          session_id: string
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          duration_seconds?: number | null
          id?: string
          ip_address?: string | null
          is_authenticated?: boolean | null
          language?: string | null
          operating_system?: string | null
          page_path?: string
          page_title?: string | null
          referrer?: string | null
          screen_resolution?: string | null
          session_id?: string
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: []
      }
      quiz_attempts: {
        Row: {
          attempted_at: string
          concept_id: string
          correct_answers: number
          created_at: string
          day_number: number
          id: string
          score: number
          time_spent_seconds: number
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          concept_id: string
          correct_answers?: number
          created_at?: string
          day_number: number
          id?: string
          score?: number
          time_spent_seconds?: number
          total_questions?: number
          user_id: string
        }
        Update: {
          attempted_at?: string
          concept_id?: string
          correct_answers?: number
          created_at?: string
          day_number?: number
          id?: string
          score?: number
          time_spent_seconds?: number
          total_questions?: number
          user_id?: string
        }
        Relationships: []
      }
      research_telemetry: {
        Row: {
          astranova_zone: string | null
          browser: string | null
          concept: string | null
          course_code: string
          created_at: string
          day_number: number | null
          department: string | null
          device_type: string | null
          event_type: string
          id: string
          metadata: Json | null
          roll_number: string | null
          student_id: string | null
          time_spent_seconds: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          astranova_zone?: string | null
          browser?: string | null
          concept?: string | null
          course_code: string
          created_at?: string
          day_number?: number | null
          department?: string | null
          device_type?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          roll_number?: string | null
          student_id?: string | null
          time_spent_seconds?: number | null
          user_id: string
        }
        Update: {
          astranova_zone?: string | null
          browser?: string | null
          concept?: string | null
          course_code?: string
          created_at?: string
          day_number?: number | null
          department?: string | null
          device_type?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          roll_number?: string | null
          student_id?: string | null
          time_spent_seconds?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "research_telemetry_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "student_research_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_results: {
        Row: {
          analyst_rating: string | null
          anomalies_detected: number
          completed_at: string
          created_at: string
          decision_score: number
          decisions_correct: number
          decisions_total: number
          detection_score: number
          grade: string
          id: string
          scenario_id: string
          scenario_title: string
          thoroughness_score: number
          time_elapsed: number
          timeliness_score: number
          total_score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analyst_rating?: string | null
          anomalies_detected?: number
          completed_at?: string
          created_at?: string
          decision_score?: number
          decisions_correct?: number
          decisions_total?: number
          detection_score?: number
          grade?: string
          id?: string
          scenario_id: string
          scenario_title: string
          thoroughness_score?: number
          time_elapsed?: number
          timeliness_score?: number
          total_score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          analyst_rating?: string | null
          anomalies_detected?: number
          completed_at?: string
          created_at?: string
          decision_score?: number
          decisions_correct?: number
          decisions_total?: number
          detection_score?: number
          grade?: string
          id?: string
          scenario_id?: string
          scenario_title?: string
          thoroughness_score?: number
          time_elapsed?: number
          timeliness_score?: number
          total_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      soc_curriculum_modules: {
        Row: {
          created_at: string
          id: string
          ip_status: string
          key_tools: string[]
          lab_file_name: string
          lab_name: string
          lab_tools: string[]
          last_updated: string
          module_id: number
          module_name: string
          ppt_file_name: string
          soc_domain: string
          target_roles: string[]
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_status?: string
          key_tools?: string[]
          lab_file_name: string
          lab_name: string
          lab_tools?: string[]
          last_updated?: string
          module_id: number
          module_name: string
          ppt_file_name: string
          soc_domain: string
          target_roles?: string[]
          version?: string
        }
        Update: {
          created_at?: string
          id?: string
          ip_status?: string
          key_tools?: string[]
          lab_file_name?: string
          lab_name?: string
          lab_tools?: string[]
          last_updated?: string
          module_id?: number
          module_name?: string
          ppt_file_name?: string
          soc_domain?: string
          target_roles?: string[]
          version?: string
        }
        Relationships: []
      }
      student_research_registrations: {
        Row: {
          alternate_email: string | null
          college_email: string
          college_name: string
          created_at: string
          department: string
          id: string
          mobile_number: string
          registered_at: string
          roll_number: string
          student_name: string
          updated_at: string
          user_id: string
          year_of_study: number
        }
        ComputedFields: never
        Insert: {
          alternate_email?: string | null
          college_email: string
          college_name: string
          created_at?: string
          department: string
          id?: string
          mobile_number: string
          registered_at?: string
          roll_number: string
          student_name: string
          updated_at?: string
          user_id: string
          year_of_study: number
        }
        Update: {
          alternate_email?: string | null
          college_email?: string
          college_name?: string
          created_at?: string
          department?: string
          id?: string
          mobile_number?: string
          registered_at?: string
          roll_number?: string
          student_name?: string
          updated_at?: string
          user_id?: string
          year_of_study?: number
        }
        Relationships: []
      }
      students: {
        Row: {
          created_at: string
          created_by: string | null
          email: string
          enrolled_at: string
          full_name: string | null
          id: string
          is_active: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          email: string
          enrolled_at?: string
          full_name?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string
          enrolled_at?: string
          full_name?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_ticket_notes: {
        Row: {
          author_id: string
          content: string
          created_at: string
          id: string
          is_internal: boolean | null
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          created_at?: string
          id?: string
          is_internal?: boolean | null
          ticket_id: string
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string
          id?: string
          is_internal?: boolean | null
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_notes_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          assigned_at: string | null
          assigned_to: string | null
          category: string
          created_at: string
          description: string
          first_response_at: string | null
          id: string
          incident_id: string | null
          last_cli_command: string | null
          priority_auto: boolean | null
          resolution_notes: string | null
          resolved_at: string | null
          screenshot_url: string | null
          selected_device: string | null
          severity: string
          simulator_type: string | null
          sla_breached: boolean | null
          sla_resolution_due: string | null
          sla_response_due: string | null
          status: string
          subject: string
          ticket_number: string
          updated_at: string
          user_email: string
          user_id: string
          user_name: string | null
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          assigned_to?: string | null
          category?: string
          created_at?: string
          description: string
          first_response_at?: string | null
          id?: string
          incident_id?: string | null
          last_cli_command?: string | null
          priority_auto?: boolean | null
          resolution_notes?: string | null
          resolved_at?: string | null
          screenshot_url?: string | null
          selected_device?: string | null
          severity?: string
          simulator_type?: string | null
          sla_breached?: boolean | null
          sla_resolution_due?: string | null
          sla_response_due?: string | null
          status?: string
          subject: string
          ticket_number: string
          updated_at?: string
          user_email: string
          user_id: string
          user_name?: string | null
          user_role?: string | null
        }
        Update: {
          assigned_at?: string | null
          assigned_to?: string | null
          category?: string
          created_at?: string
          description?: string
          first_response_at?: string | null
          id?: string
          incident_id?: string | null
          last_cli_command?: string | null
          priority_auto?: boolean | null
          resolution_notes?: string | null
          resolved_at?: string | null
          screenshot_url?: string | null
          selected_device?: string | null
          severity?: string
          simulator_type?: string | null
          sla_breached?: boolean | null
          sla_resolution_due?: string | null
          sla_response_due?: string | null
          status?: string
          subject?: string
          ticket_number?: string
          updated_at?: string
          user_email?: string
          user_id?: string
          user_name?: string | null
          user_role?: string | null
        }
        Relationships: []
      }
      university_assignments: {
        Row: {
          assigned_by: string
          assignment_type: string
          college_name: string | null
          created_at: string
          department: string | null
          end_date: string
          id: string
          is_active: boolean
          start_date: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_by: string
          assignment_type?: string
          college_name?: string | null
          created_at?: string
          department?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          start_date?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          assigned_by?: string
          assignment_type?: string
          college_name?: string | null
          created_at?: string
          department?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          start_date?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_module_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          course_code: Database["public"]["Enums"]["course_type"]
          created_at: string
          id: string
          is_active: boolean
          module_id: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          course_code: Database["public"]["Enums"]["course_type"]
          created_at?: string
          id?: string
          is_active?: boolean
          module_id: number
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          course_code?: Database["public"]["Enums"]["course_type"]
          created_at?: string
          id?: string
          is_active?: boolean
          module_id?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          blocked_at: string | null
          blocked_reason: string | null
          created_at: string
          default_course: string | null
          deleted_at: string | null
          deleted_by: string | null
          display_name: string | null
          email: string | null
          email_verified: boolean
          id: string
          is_blocked: boolean
          registration_country: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocked_at?: string | null
          blocked_reason?: string | null
          created_at?: string
          default_course?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          display_name?: string | null
          email?: string | null
          email_verified?: boolean
          id?: string
          is_blocked?: boolean
          registration_country?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          blocked_at?: string | null
          blocked_reason?: string | null
          created_at?: string
          default_course?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          display_name?: string | null
          email?: string | null
          email_verified?: boolean
          id?: string
          is_blocked?: boolean
          registration_country?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_progress: {
        Row: {
          completed_at: string | null
          completed_labs: number
          created_at: string
          id: string
          module_id: number
          score: number | null
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_labs?: number
          created_at?: string
          id?: string
          module_id: number
          score?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          completed_labs?: number
          created_at?: string
          id?: string
          module_id?: number
          score?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      visitor_feedback: {
        Row: {
          biggest_challenge: string
          commitment_level: Database["public"]["Enums"]["commitment_level"]
          experience_level: Database["public"]["Enums"]["experience_level"]
          id: string
          primary_goal: Database["public"]["Enums"]["primary_goal"]
          seriousness_score: number
          submitted_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          biggest_challenge: string
          commitment_level: Database["public"]["Enums"]["commitment_level"]
          experience_level: Database["public"]["Enums"]["experience_level"]
          id?: string
          primary_goal: Database["public"]["Enums"]["primary_goal"]
          seriousness_score?: number
          submitted_at?: string
          user_id: string
        }
        Update: {
          biggest_challenge?: string
          commitment_level?: Database["public"]["Enums"]["commitment_level"]
          experience_level?: Database["public"]["Enums"]["experience_level"]
          id?: string
          primary_goal?: Database["public"]["Enums"]["primary_goal"]
          seriousness_score?: number
          submitted_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_access_resource: {
        Args: { _resource_id: string; _resource_type: string; _user_id: string }
        Returns: boolean
      }
      has_full_access: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_submitted_feedback: { Args: { _user_id: string }; Returns: boolean }
      is_active_bootcamp_student: {
        Args: { _user_id: string }
        Returns: boolean
      }
      is_assigned_to_module: {
        Args: {
          _course_code: Database["public"]["Enums"]["course_type"]
          _module_id: number
          _user_id: string
        }
        Returns: boolean
      }
      is_demo_eligible: { Args: { _user_id: string }; Returns: boolean }
      is_demo_resource: {
        Args: { _resource_id: string; _resource_type: string }
        Returns: boolean
      }
      is_enrolled_in_course: {
        Args: {
          _course_code: Database["public"]["Enums"]["course_type"]
          _user_id: string
        }
        Returns: boolean
      }
      is_fully_verified: { Args: { _user_id: string }; Returns: boolean }
      is_user_blocked: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      access_level: "demo" | "full"
      analyst_tier:
        | "soc_l1"
        | "soc_l2"
        | "soc_l3"
        | "grc_analyst"
        | "threat_hunter"
        | "incident_commander"
      app_role:
        | "admin"
        | "student"
        | "demo_user"
        | "bootcamp_student"
        | "university_student"
      audit_event_type:
        | "USER_REGISTERED"
        | "EMAIL_VERIFIED"
        | "VISITOR_FEEDBACK_SUBMITTED"
        | "SERIOUSNESS_SCORE_CALCULATED"
        | "DEMO_STARTED"
        | "DEMO_TIME_EXCEEDED"
        | "MENTOR_FEEDBACK_SUBMITTED"
        | "ADMIN_INVITE_SENT"
        | "ADMIN_INVITE_ACCEPTED"
        | "FULL_ACCESS_GRANTED"
        | "ACCESS_DENIED"
        | "USER_BLOCKED"
      commitment_level: "exploring" | "serious" | "actively_preparing"
      course_type:
        | "soc"
        | "ccna"
        | "cissp"
        | "ceh"
        | "itsm"
        | "linux"
        | "cyberops"
        | "university"
        | "blockchain"
        | "enterprise_ops"
      experience_level: "student" | "fresher" | "professional" | "lead_manager"
      invitation_status: "pending" | "accepted" | "rejected"
      mentor_recommendation: "invite" | "reject" | "needs_review"
      primary_goal:
        | "job_ready"
        | "certification"
        | "career_switch"
        | "upskilling"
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
      access_level: ["demo", "full"],
      analyst_tier: [
        "soc_l1",
        "soc_l2",
        "soc_l3",
        "grc_analyst",
        "threat_hunter",
        "incident_commander",
      ],
      app_role: [
        "admin",
        "student",
        "demo_user",
        "bootcamp_student",
        "university_student",
      ],
      audit_event_type: [
        "USER_REGISTERED",
        "EMAIL_VERIFIED",
        "VISITOR_FEEDBACK_SUBMITTED",
        "SERIOUSNESS_SCORE_CALCULATED",
        "DEMO_STARTED",
        "DEMO_TIME_EXCEEDED",
        "MENTOR_FEEDBACK_SUBMITTED",
        "ADMIN_INVITE_SENT",
        "ADMIN_INVITE_ACCEPTED",
        "FULL_ACCESS_GRANTED",
        "ACCESS_DENIED",
        "USER_BLOCKED",
      ],
      commitment_level: ["exploring", "serious", "actively_preparing"],
      course_type: [
        "soc",
        "ccna",
        "cissp",
        "ceh",
        "itsm",
        "linux",
        "cyberops",
        "university",
        "blockchain",
        "enterprise_ops",
      ],
      experience_level: ["student", "fresher", "professional", "lead_manager"],
      invitation_status: ["pending", "accepted", "rejected"],
      mentor_recommendation: ["invite", "reject", "needs_review"],
      primary_goal: [
        "job_ready",
        "certification",
        "career_switch",
        "upskilling",
      ],
    },
  },
} as const
