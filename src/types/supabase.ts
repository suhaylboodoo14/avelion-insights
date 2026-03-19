export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          plan: string | null
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          plan?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          plan?: string | null
          created_at?: string
        }
      }
      data_sources: {
        Row: {
          id: string
          user_id: string
          name: string
          file_url: string | null
          schema_json: Json | null
          sector: string | null
          status: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          file_url?: string | null
          schema_json?: Json | null
          sector?: string | null
          status?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          file_url?: string | null
          schema_json?: Json | null
          sector?: string | null
          status?: string | null
          created_at?: string
        }
      }
      dashboards: {
        Row: {
          id: string
          user_id: string
          source_id: string | null
          chart_config: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          source_id?: string | null
          chart_config?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          source_id?: string | null
          chart_config?: Json | null
          created_at?: string
        }
      }
      narratives: {
        Row: {
          id: string
          dashboard_id: string
          content: string | null
          period: string | null
          created_at: string
        }
        Insert: {
          id?: string
          dashboard_id: string
          content?: string | null
          period?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          dashboard_id?: string
          content?: string | null
          period?: string | null
          created_at?: string
        }
      }
      upgrade_events: {
        Row: {
          id: string
          user_id: string
          trigger_type: string
          converted: boolean | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          trigger_type: string
          converted?: boolean | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          trigger_type?: string
          converted?: boolean | null
          created_at?: string
        }
      }
    }
  }
}
