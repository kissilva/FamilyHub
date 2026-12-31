import { afterEach, describe, expect, it, vi } from "vitest";
import { INITIAL_FAMILY_STATE } from "@/data/initialData";

const mockUpsert = vi.fn();
const mockMaybeSingle = vi.fn();
const mockOrder = vi.fn();
const mockGetSession = vi.fn();
const mockSignOut = vi.fn();
const mockSchema = vi.fn();

vi.mock("@/lib/supabase", () => ({
  isSupabaseConfigured: true,
  getSupabaseClient: () => ({
    auth: {
      getSession: mockGetSession,
      signOut: mockSignOut,
    },
    from: (table: string) => {
      if (table === "family_sync_state") {
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: mockMaybeSingle,
            }),
          }),
          upsert: mockUpsert,
        };
      }
      return {
        select: () => ({
          eq: () => ({
            limit: () => ({
              maybeSingle: mockMaybeSingle,
            }),
          }),
        }),
      };
    },
    schema: mockSchema,
  }),
}));

import {
  fetchFederatedParentingReading,
  pullCloudFamilyState,
  pushCloudFamilyState,
  signOutSupabase,
} from "@/lib/supabaseSync";

describe("Integración: Supabase sync, manejo de errores de red y solo lectura en mastery", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("pushCloudFamilyState devuelve { ok: true } al sincronizar y { ok: false } ante fallo de red sin lanzar excepción", async () => {
    mockUpsert.mockResolvedValueOnce({ error: null });
    const okRes = await pushCloudFamilyState(
      "fam-1",
      "user-1",
      INITIAL_FAMILY_STATE
    );
    expect(okRes).toEqual({ ok: true });

    mockUpsert.mockResolvedValueOnce({ error: { message: "Network timeout" } });
    const failRes = await pushCloudFamilyState(
      "fam-1",
      "user-1",
      INITIAL_FAMILY_STATE
    );
    expect(failRes.ok).toBe(false);
    expect(failRes.error).toContain("Network timeout");
  });

  it("pullCloudFamilyState retorna null de forma segura si falla la consulta", async () => {
    mockMaybeSingle.mockResolvedValueOnce({
      data: null,
      error: { message: "offline" },
    });
    const pulled = await pullCloudFamilyState("fam-1");
    expect(pulled).toBeNull();
  });

  it("fetchFederatedParentingReading lee mastery.parenting_reading_view en solo lectura y mapea libros/películas", async () => {
    mockGetSession.mockResolvedValueOnce({
      data: { session: { user: { id: "user-1" } } },
    });
    mockOrder.mockResolvedValueOnce({
      data: [
        {
          id: "m-1",
          title: "El cerebro del niño",
          author: "Daniel Siegel",
          area: "Crianza",
          format: "book",
          category: "Primera infancia",
          status: "reading",
          reason: "Co-regulación emocional",
          action: null,
          total_minutes: 45,
          sessions_count: 2,
          last_session_note: "Capítulo 2",
        },
      ],
      error: null,
    });
    mockSchema.mockReturnValueOnce({
      from: (viewName: string) => {
        expect(viewName).toBe("parenting_reading_view");
        return {
          select: () => ({
            order: mockOrder,
          }),
        };
      },
    });

    const result = await fetchFederatedParentingReading();
    expect(mockSchema).toHaveBeenCalledWith("mastery");
    expect(result.source).toBe("mastery");
    expect(result.items).toHaveLength(1);
    expect(result.items[0].id).toBe("mastery-m-1");
    expect(result.items[0].status).toBe("en_curso");
  });

  it("signOutSupabase cierra sesión y purga supabase-rest-cache del Service Worker", async () => {
    const deleteCache = vi.fn().mockResolvedValue(true);
    vi.stubGlobal("caches", { delete: deleteCache });
    mockSignOut.mockResolvedValueOnce({ error: null });

    await signOutSupabase();
    expect(mockSignOut).toHaveBeenCalledTimes(1);
    expect(deleteCache).toHaveBeenCalledWith("supabase-rest-cache");
  });
});
