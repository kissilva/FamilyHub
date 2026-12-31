import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { FamilyState } from "@/types/family";

export interface NucleoFamiliarDatabase {
  nucleo_familiar: {
    Tables: {
      families: {
        Row: {
          id: string;
          name: string;
          invite_code: string;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          invite_code: string;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      family_members: {
        Row: {
          id: string;
          family_id: string;
          user_id: string;
          role: string;
          display_name: string;
          joined_at: string;
        };
        Insert: {
          id?: string;
          family_id: string;
          user_id: string;
          role?: string;
          display_name?: string;
          joined_at?: string;
        };
        Update: {
          role?: string;
          display_name?: string;
        };
        Relationships: [];
      };
      family_sync_state: {
        Row: {
          family_id: string;
          state_json: FamilyState;
          updated_by: string | null;
          updated_at: string;
        };
        Insert: {
          family_id: string;
          state_json: FamilyState;
          updated_by?: string | null;
          updated_at?: string;
        };
        Update: {
          state_json?: FamilyState;
          updated_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      create_family_and_join: {
        Args: {
          p_family_name: string;
          p_display_name: string;
          p_initial_state: FamilyState;
        };
        Returns: string;
      };
      join_family_by_code: {
        Args: {
          p_family_id: string;
          p_display_name: string;
        };
        Returns: string;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
  /**
   * Esquema externo Mastery Hub: estrictamente SOLO LECTURA (Insert/Update = never).
   */
  mastery: {
    Tables: Record<string, never>;
    Views: {
      parenting_reading_view: {
        Row: {
          id: string;
          title: string;
          author: string | null;
          area: string | null;
          format: string | null;
          category: string | null;
          status: string | null;
          reason: string | null;
          action: string | null;
          total_minutes: number | null;
          sessions_count: number | null;
          last_session_note: string | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
    };
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let cachedClient: SupabaseClient<NucleoFamiliarDatabase, "nucleo_familiar"> | null =
  null;

export function getSupabaseClient() {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!cachedClient) {
    cachedClient = createClient<NucleoFamiliarDatabase, "nucleo_familiar">(
      supabaseUrl,
      supabaseAnonKey,
      {
        db: { schema: "nucleo_familiar" },
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      }
    );
  }
  return cachedClient;
}
