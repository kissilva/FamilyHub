import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import advisorHandler from "../../api/advisor";
import analyzePatternsHandler from "../../api/analyze-patterns";
import fenixNutritionHandler from "../../api/fenix-nutrition";
import {
  resetRateLimitStore,
  type ApiRequest,
  type ApiResponse,
} from "../../api/_lib/security";
import {
  DEFAULT_GEMINI_MODEL,
  resolveGeminiModel,
} from "../../api/_lib/gemini";

interface MockResponseState {
  statusCode: number;
  body: unknown;
  headers: Record<string, string>;
}

function createMockRes(): { res: ApiResponse; state: MockResponseState } {
  const state: MockResponseState = {
    statusCode: 200,
    body: undefined,
    headers: {},
  };
  const res: ApiResponse = {
    status(code: number) {
      state.statusCode = code;
      return res;
    },
    json(data: unknown) {
      state.body = data;
    },
    setHeader(name: string, value: string) {
      state.headers[name.toLowerCase()] = value;
    },
  };
  return { res, state };
}

const VALID_AUTH_HEADER = {
  authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.valid-test-token-123456",
};

const VALID_ADVISOR_BODY = {
  context: "Mariana",
  situation: "No quiere ponerse el pijama y empieza a llorar fuerte.",
  exactAgesSummary: "Mariana: 1 año y 11 meses.",
  activeParent: "Andrés",
};

const VALID_GEMINI_ADVISOR_JSON = {
  stageDiagnosis: {
    summary: "Etapa de autoafirmación propia de casi 2 años.",
    exactAgeContext: "Mariana: 1 año y 11 meses.",
  },
  evidence: {
    facts: ["La anticipación y opciones cerradas reducen la fricción (AAP)."],
    mythsToAvoid: ["Ceder en todo evita rabietas."],
    sources: ["AAP HealthyChildren", "OMS"],
  },
  actionPlan: {
    whatToDo: ["Ofrecer 2 opciones de pijama."],
    exactScript: "«¿Prefieres el pijama de estrellas o el de elefantes?»",
    whatToAvoid: ["Gritar o amenazar."],
  },
  parentalSelfCheck: ["¿Mi tono está calmado?"],
  redFlags: {
    specialist: "Pediatra",
    signals: ["Regresión marcada o pérdida de habilidades."],
  },
};

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "test") continue;
      results.push(...collectSourceFiles(fullPath));
    } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
      results.push(fullPath);
    }
  }
  return results;
}

describe("Seguridad, validación Zod y resiliencia de api/*.ts", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    resetRateLimitStore();
    process.env.SUPABASE_URL = "https://hgzsqufpxoreazwwppjq.supabase.co";
    process.env.SUPABASE_ANON_KEY = "test-anon-key-value";
    delete process.env.GEMINI_API_KEY;
    delete process.env.GEMINI_MODEL;
    delete process.env.FENIX_API_BASE_URL;
    delete process.env.FENIX_NUTRITION_TOKEN;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    process.env = { ...originalEnv };
  });

  it("centraliza el modelo Gemini vigente y rechaza modelos retirados", () => {
    expect(resolveGeminiModel(undefined)).toBe(DEFAULT_GEMINI_MODEL);
    expect(resolveGeminiModel("gemini-2.5-pro")).toBe("gemini-2.5-pro");
    expect(resolveGeminiModel("gemini-1.5-flash")).toBe(DEFAULT_GEMINI_MODEL);
    expect(resolveGeminiModel("gemini-1.0-pro")).toBe(DEFAULT_GEMINI_MODEL);
    expect(resolveGeminiModel("gemini-2.0-flash")).toBe(DEFAULT_GEMINI_MODEL);
  });

  it("rechaza con 401 si falta autenticación en advisor, analyze-patterns y fenix-nutrition", async () => {
    const advisorRes = createMockRes();
    await advisorHandler(
      { method: "POST", headers: {}, body: VALID_ADVISOR_BODY },
      advisorRes.res
    );
    expect(advisorRes.state.statusCode).toBe(401);

    const patternsRes = createMockRes();
    await analyzePatternsHandler(
      {
        method: "POST",
        headers: {},
        body: {
          entries: [{ context: "Mariana", title: "Test", parentalCalmLevel: 4 }],
        },
      },
      patternsRes.res
    );
    expect(patternsRes.state.statusCode).toBe(401);

    const fenixRes = createMockRes();
    await fenixNutritionHandler({ method: "GET", headers: {} }, fenixRes.res);
    expect(fenixRes.state.statusCode).toBe(401);
  });

  it("devuelve 400 con payload inválido y 413 cuando excede el tamaño máximo", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ id: "user-1" }), { status: 200 })
    );

    const invalidRes = createMockRes();
    await advisorHandler(
      {
        method: "POST",
        headers: VALID_AUTH_HEADER,
        body: { context: "Invalido", situation: "a" },
      },
      invalidRes.res
    );
    expect(invalidRes.state.statusCode).toBe(400);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ id: "user-1" }), { status: 200 })
    );

    const oversizedRes = createMockRes();
    await advisorHandler(
      {
        method: "POST",
        headers: VALID_AUTH_HEADER,
        body: {
          ...VALID_ADVISOR_BODY,
          petsClinicalContext: "x".repeat(30_000),
        },
      },
      oversizedRes.res
    );
    expect(oversizedRes.state.statusCode).toBe(413);
  });

  it("responde en modo gemini cuando la API responde JSON válido y usa header x-goog-api-key", async () => {
    process.env.GEMINI_API_KEY = "test-secret-gemini-key";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "user-1" }), { status: 200 })
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [{ text: JSON.stringify(VALID_GEMINI_ADVISOR_JSON) }],
                },
              },
            ],
          }),
          { status: 200 }
        )
      );

    const { res, state } = createMockRes();
    await advisorHandler(
      { method: "POST", headers: VALID_AUTH_HEADER, body: VALID_ADVISOR_BODY },
      res
    );

    expect(state.statusCode).toBe(200);
    expect((state.body as { sourceMode: string }).sourceMode).toBe("gemini");

    // Verifica que la API key nunca viaje en query string sino en header x-goog-api-key
    const geminiCall = fetchSpy.mock.calls[1];
    expect(String(geminiCall?.[0])).not.toContain("key=");
    const headers = geminiCall?.[1]?.headers as Record<string, string>;
    expect(headers["x-goog-api-key"]).toBe("test-secret-gemini-key");
  });

  it("cae a sourceMode fallback ante indisponibilidad o JSON malformado de Gemini", async () => {
    process.env.GEMINI_API_KEY = "test-secret-gemini-key";

    // Caso 1: JSON incompleto/malformado de Gemini en advisor
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "user-1" }), { status: 200 })
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            candidates: [{ content: { parts: [{ text: '{"incompleto":true}' }] } }],
          }),
          { status: 200 }
        )
      );

    const advisorRes = createMockRes();
    await advisorHandler(
      { method: "POST", headers: VALID_AUTH_HEADER, body: VALID_ADVISOR_BODY },
      advisorRes.res
    );
    expect(advisorRes.state.statusCode).toBe(200);
    expect((advisorRes.state.body as { sourceMode: string }).sourceMode).toBe(
      "fallback"
    );

    // Caso 2: Gemini HTTP 503 en analyze-patterns -> fallback estructurado
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "user-1" }), { status: 200 })
      )
      .mockResolvedValueOnce(new Response("Upstream error", { status: 503 }));

    const patternsRes = createMockRes();
    await analyzePatternsHandler(
      {
        method: "POST",
        headers: VALID_AUTH_HEADER,
        body: {
          entries: [
            { context: "Mariana", title: "Parque", parentalCalmLevel: 4 },
          ],
        },
      },
      patternsRes.res
    );
    expect(patternsRes.state.statusCode).toBe(200);
    expect((patternsRes.state.body as { sourceMode: string }).sourceMode).toBe(
      "fallback"
    );
  });

  it("aplica rate limit 429 con header Retry-After tras exceder el cupo", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
      new Response(JSON.stringify({ id: "user-rate-limit" }), { status: 200 })
    );

    const req: ApiRequest = {
      method: "POST",
      headers: VALID_AUTH_HEADER,
      body: VALID_ADVISOR_BODY,
    };

    for (let i = 0; i < 15; i += 1) {
      const okAttempt = createMockRes();
      await advisorHandler(req, okAttempt.res);
      expect(okAttempt.state.statusCode).toBe(200);
    }

    const blocked = createMockRes();
    await advisorHandler(req, blocked.res);
    expect(blocked.state.statusCode).toBe(429);
    expect(Number(blocked.state.headers["retry-after"])).toBeGreaterThanOrEqual(1);
  });

  it("verifica higiene de secretos en src/: nunca exponer GEMINI_API_KEY, FENIX_NUTRITION_TOKEN ni FINANCIAL_OS_TOKEN en cliente", () => {
    const srcDir = path.resolve(process.cwd(), "src");
    const files = collectSourceFiles(srcDir);
    expect(files.length).toBeGreaterThan(10);

    const forbiddenPatterns = [
      /VITE_GEMINI_API_KEY/,
      /VITE_FENIX_NUTRITION_TOKEN/,
      /VITE_FINANCIAL_OS_TOKEN/,
      /process\.env\.GEMINI_API_KEY/,
      /process\.env\.FENIX_NUTRITION_TOKEN/,
      /process\.env\.FINANCIAL_OS_TOKEN/,
      /SUPABASE_SERVICE_ROLE_KEY/,
      /x-goog-api-key/,
      /x-nutrition-token/,
      /x-family-token/,
    ];

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      for (const pattern of forbiddenPatterns) {
        expect(
          pattern.test(content),
          `Secreto prohibido (${pattern}) encontrado en ${file}`
        ).toBe(false);
      }
    }
  });
});
