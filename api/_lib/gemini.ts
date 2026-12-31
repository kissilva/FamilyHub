import type { z } from "zod";

export const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";

/**
 * Lista blanca de modelos Gemini vigentes (sin modelos retirados 1.0/1.5/2.0).
 * Cualquier valor no reconocido en GEMINI_MODEL cae de forma segura a gemini-2.5-flash.
 */
export const ALLOWED_GEMINI_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-pro",
  "gemini-2.5-flash-lite",
] as const;

export type AllowedGeminiModel = (typeof ALLOWED_GEMINI_MODELS)[number];

export const GEMINI_TIMEOUT_MS = 15_000;
export const GEMINI_MAX_OUTPUT_TOKENS = 1200;

export function resolveGeminiModel(rawModel?: string): AllowedGeminiModel {
  const normalized = rawModel?.trim();
  if (
    normalized &&
    (ALLOWED_GEMINI_MODELS as readonly string[]).includes(normalized)
  ) {
    return normalized as AllowedGeminiModel;
  }
  return DEFAULT_GEMINI_MODEL;
}

export async function callGeminiStructuredJson<T>(params: {
  systemInstruction?: string;
  userPrompt: string;
  schema: z.ZodType<T>;
  temperature?: number;
  maxOutputTokens?: number;
}): Promise<{ ok: true; data: T } | { ok: false }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return { ok: false };

  const model = resolveGeminiModel(process.env.GEMINI_MODEL);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const payload: Record<string, unknown> = {
    contents: [{ role: "user", parts: [{ text: params.userPrompt }] }],
    generationConfig: {
      temperature: params.temperature ?? 0.35,
      maxOutputTokens: params.maxOutputTokens ?? GEMINI_MAX_OUTPUT_TOKENS,
      responseMimeType: "application/json",
    },
  };

  if (params.systemInstruction) {
    payload.system_instruction = {
      parts: [{ text: params.systemInstruction }],
    };
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
    });

    if (!upstream.ok) return { ok: false };

    const rawResponse = (await upstream.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = rawResponse?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return { ok: false };

    const parsedJson = JSON.parse(rawText) as unknown;
    const validated = params.schema.safeParse(parsedJson);
    if (!validated.success) return { ok: false };

    return { ok: true, data: validated.data };
  } catch {
    return { ok: false };
  }
}
