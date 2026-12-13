import { FamilyState } from "@/types/family";
import { getSupabaseClient } from "./supabase";

export interface SupabaseSyncSession {
  userId: string;
  email: string;
  familyId: string | null;
  displayName: string | null;
}

export async function getCurrentSyncSession(): Promise<SupabaseSyncSession | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) return null;

  const { data: membership } = await supabase
    .from("family_members")
    .select("family_id, display_name")
    .eq("user_id", session.user.id)
    .limit(1)
    .maybeSingle();

  return {
    userId: session.user.id,
    email: session.user.email || "",
    familyId: membership?.family_id ?? null,
    displayName: membership?.display_name ?? null,
  };
}

export async function signInWithEmail(email: string, password: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase no está configurado en .env.local");
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signUpWithEmail(email: string, password: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase no está configurado en .env.local");
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
}

export async function signOutSupabase() {
  const supabase = getSupabaseClient();
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function createCloudFamily(
  familyName: string,
  displayName: string,
  initialState: FamilyState
): Promise<string> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase no está configurado");

  const { data, error } = await supabase.rpc("create_family_and_join", {
    p_family_name: familyName,
    p_display_name: displayName,
    p_initial_state: initialState,
  });

  if (error) throw error;
  return data as string;
}

export async function joinCloudFamily(
  familyId: string,
  displayName: string
): Promise<string> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase no está configurado");

  const { data, error } = await supabase.rpc("join_family_by_code", {
    p_family_id: familyId.trim(),
    p_display_name: displayName,
  });

  if (error) throw error;
  return data as string;
}

export async function pullCloudFamilyState(
  familyId: string
): Promise<FamilyState | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("family_sync_state")
    .select("state_json")
    .eq("family_id", familyId)
    .maybeSingle();

  if (error || !data?.state_json) return null;
  return data.state_json as FamilyState;
}

export async function pushCloudFamilyState(
  familyId: string,
  userId: string,
  state: FamilyState
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) return;

  const { error } = await supabase.from("family_sync_state").upsert(
    {
      family_id: familyId,
      state_json: state,
      updated_by: userId,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "family_id" }
  );

  if (error) {
    console.error("Error pushing state to Supabase:", error.message);
  }
}
