import type { FamilyLibraryItem, FamilyState } from "@/types/family";
import { getSupabaseClient } from "./supabase";

export interface SupabaseSyncSession {
  userId: string;
  email: string;
  familyId: string | null;
  displayName: string | null;
}

export interface MasteryReadingRow {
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
}

export interface CloudPushResult {
  ok: boolean;
  error?: string;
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
  if (typeof caches !== "undefined") {
    try {
      await caches.delete("supabase-rest-cache");
    } catch {
      // ignore Cache API unavailable
    }
  }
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
  return String(data);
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
  return String(data);
}

export async function pullCloudFamilyState(
  familyId: string
): Promise<Partial<FamilyState> | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("family_sync_state")
      .select("state_json")
      .eq("family_id", familyId)
      .maybeSingle();

    if (error || !data?.state_json) return null;
    return data.state_json;
  } catch {
    return null;
  }
}

export async function pushCloudFamilyState(
  familyId: string,
  userId: string,
  state: FamilyState
): Promise<CloudPushResult> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: "Supabase no configurado" };

  try {
    const { error } = await supabase.from("family_sync_state").upsert(
      {
        family_id: familyId,
        state_json: state,
        updated_by: userId,
        updated_at: state.syncMeta?.updatedAt ?? new Date().toISOString(),
      },
      { onConflict: "family_id" }
    );

    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Sin conexión para sincronizar" };
  }
}

/**
 * Lectura federada en solo lectura desde mastery.parenting_reading_view.
 * Sin duplicar inventarios ni escribir jamás en el esquema mastery.
 */
export async function fetchFederatedParentingReading(): Promise<{
  items: FamilyLibraryItem[];
  source: "mastery" | "offline_fallback";
}> {
  const supabase = getSupabaseClient();
  if (!supabase) return { items: [], source: "offline_fallback" };

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) return { items: [], source: "offline_fallback" };

    const { data, error } = await supabase
      .schema("mastery")
      .from("parenting_reading_view")
      .select(
        "id, title, author, area, format, category, status, reason, action, total_minutes, sessions_count, last_session_note"
      )
      .order("updated_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return { items: [], source: "offline_fallback" };
    }

    const mapped: FamilyLibraryItem[] = (data as MasteryReadingRow[]).map((row) => {
      const fmt = (row.format || "").toLowerCase();
      const isMovie =
        fmt.includes("movie") || fmt.includes("pel") || fmt.includes("video");
      const rawStatus = (row.status || "").toLowerCase();
      const status: FamilyLibraryItem["status"] =
        rawStatus.includes("done") ||
        rawStatus.includes("complet") ||
        rawStatus.includes("leido") ||
        rawStatus.includes("leído")
          ? "completado"
          : rawStatus.includes("progress") ||
              rawStatus.includes("curso") ||
              rawStatus.includes("reading")
            ? "en_curso"
            : "por_leer";

      return {
        id: `mastery-${row.id}`,
        kind: isMovie ? "movie" : "book",
        stageOrCategory: row.category || row.area || "Mastery Hub · Crianza",
        title: row.title,
        authorOrDirector: row.author ?? undefined,
        discussionPrompt: row.reason ?? row.action ?? undefined,
        status,
        personalNote: row.last_session_note ?? undefined,
      };
    });

    return { items: mapped, source: "mastery" };
  } catch {
    return { items: [], source: "offline_fallback" };
  }
}
