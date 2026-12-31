import { afterEach, describe, expect, it, vi } from "vitest";
import fenixNutritionHandler from "../../api/fenix-nutrition";
import {
  ANIMAL_MOVEMENT_WEEK,
  DEVELOPMENT_GROUPS,
  FAMILY_DAILY_ROUTINE,
  FAMILY_PLAY_WEEK,
} from "../data/fenixFamilyPlay";
import { parseFenixNutritionSummary } from "../lib/fenixNutrition";

const validSummary = {
  updatedAt: "2026-12-16T12:00:00.000Z",
  trainingDayType: "Fuerza",
  dailyTargets: {
    calories: 2200,
    proteinGrams: 130,
    fatGrams: 70,
    carbsGrams: 250,
    fiberGrams: 30,
    waterLiters: 2.5,
  },
  plateTemplate: { vegetables: "½ plato", protein: "¼ plato" },
  restrictions: ["Sin recomendaciones clínicas adicionales"],
  todayAdherence: { mealsLogged: 2, mealsPlanned: 4 },
  kitchenUrl: "https://fenix.example/cocina/today",
};

function createResponse() {
  let statusCode = 200;
  let body: unknown;
  const headers: Record<string, string> = {};
  return {
    response: {
      status(code: number) {
        statusCode = code;
        return this;
      },
      json(value: unknown) {
        body = value;
      },
      setHeader(name: string, value: string) {
        headers[name] = value;
      },
    },
    result: () => ({ statusCode, body, headers }),
  };
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("catálogo offline de En familia y jugar", () => {
  it("incluye las 7 jornadas, 19 hitos y 16 anclas de Fénix", () => {
    expect(ANIMAL_MOVEMENT_WEEK).toHaveLength(7);
    expect(
      ANIMAL_MOVEMENT_WEEK.reduce((count, day) => count + day.moves.length, 0)
    ).toBe(21);
    expect(FAMILY_PLAY_WEEK).toHaveLength(7);
    expect(
      FAMILY_PLAY_WEEK.reduce(
        (count, day) => count + day.activities.length,
        0
      )
    ).toBe(21);
    expect(
      DEVELOPMENT_GROUPS.reduce(
        (count, group) => count + group.items.length,
        0
      )
    ).toBe(19);
    expect(FAMILY_DAILY_ROUTINE).toHaveLength(16);
  });
});

describe("contrato del resumen de nutrición de Fénix", () => {
  it("acepta el contrato y rechaza objetivos inválidos o URLs no web", () => {
    expect(parseFenixNutritionSummary(validSummary)).toMatchObject(validSummary);
    expect(
      parseFenixNutritionSummary({
        ...validSummary,
        dailyTargets: { ...validSummary.dailyTargets, calories: -1 },
      })
    ).toBeNull();
    expect(
      parseFenixNutritionSummary({
        ...validSummary,
        kitchenUrl: "javascript:alert(1)",
      })
    ).toBeNull();
  });

  it("devuelve un fallback explícito sin consultar Fénix si falta configuración", async () => {
    vi.stubEnv("SUPABASE_URL", "https://hgzsqufpxoreazwwppjq.supabase.co");
    vi.stubEnv("SUPABASE_ANON_KEY", "test-anon-key");
    vi.stubEnv("FENIX_API_BASE_URL", "");
    vi.stubEnv("FENIX_NUTRITION_TOKEN", "");
    const fetchMock = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: "user-fenix-1" }),
    });
    vi.stubGlobal("fetch", fetchMock);
    const { response, result } = createResponse();

    await fenixNutritionHandler(
      {
        method: "GET",
        headers: { authorization: "Bearer valid-test-supabase-token-123456" },
      },
      response
    );

    expect(result()).toMatchObject({
      statusCode: 200,
      body: { configured: false, data: null },
    });
    expect(fetchMock).toHaveBeenCalledTimes(1); // Solo verificación auth Supabase
  });

  it("envía el token solo al servidor Fénix y valida la respuesta", async () => {
    vi.stubEnv("SUPABASE_URL", "https://hgzsqufpxoreazwwppjq.supabase.co");
    vi.stubEnv("SUPABASE_ANON_KEY", "test-anon-key");
    vi.stubEnv("FENIX_API_BASE_URL", "https://fenix.example/");
    vi.stubEnv("FENIX_NUTRITION_TOKEN", "server-only-test-token");
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: "user-fenix-2" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => validSummary,
      });
    vi.stubGlobal("fetch", fetchMock);
    const { response, result } = createResponse();

    await fenixNutritionHandler(
      {
        method: "GET",
        headers: { authorization: "Bearer valid-test-supabase-token-123456" },
      },
      response
    );

    const [requestedUrl, requestInit] = fetchMock.mock.calls[1] as [
      URL | string,
      RequestInit,
    ];
    expect(String(requestedUrl)).toBe(
      "https://fenix.example/api/v1/nutrition/summary"
    );
    expect(requestInit.method).toBe("GET");
    expect(requestInit.headers).toEqual({
      Accept: "application/json",
      "x-nutrition-token": "server-only-test-token",
    });
    expect(result()).toMatchObject({
      statusCode: 200,
      body: { configured: true, data: validSummary },
    });
    expect(JSON.stringify(result().body)).not.toContain(
      "server-only-test-token"
    );
  });

  it("rechaza métodos distintos de GET y respuestas upstream mal formadas", async () => {
    vi.stubEnv("SUPABASE_URL", "https://hgzsqufpxoreazwwppjq.supabase.co");
    vi.stubEnv("SUPABASE_ANON_KEY", "test-anon-key");
    vi.stubEnv("FENIX_API_BASE_URL", "https://fenix.example");
    vi.stubEnv("FENIX_NUTRITION_TOKEN", "server-only-test-token");
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: "user-fenix-3" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ...validSummary, dailyTargets: {} }),
      });
    vi.stubGlobal("fetch", fetchMock);
    const methodResponse = createResponse();
    const invalidResponse = createResponse();

    await fenixNutritionHandler({ method: "POST" }, methodResponse.response);
    await fenixNutritionHandler(
      {
        method: "GET",
        headers: { authorization: "Bearer valid-test-supabase-token-123456" },
      },
      invalidResponse.response
    );

    expect(methodResponse.result().statusCode).toBe(405);
    expect(invalidResponse.result()).toMatchObject({
      statusCode: 502,
      body: { error: expect.any(String) },
    });
  });
});
