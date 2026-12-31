import { getSupabaseClient } from "./supabase";

/**
 * Devuelve el header Authorization Bearer de la sesión activa de Supabase
 * para autenticar llamadas a las funciones serverless api/*.ts.
 */
export async function getApiAuthHeaders(): Promise<Record<string, string>> {
  const supabase = getSupabaseClient();
  if (!supabase) return {};
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.access_token) return {};
    return { Authorization: `Bearer ${session.access_token}` };
  } catch {
    return {};
  }
}
