import { z } from "zod";
import {
  applySecurityHeaders,
  checkRateLimit,
  parseAndLimitJsonBody,
  verifySupabaseAuth,
  type ApiRequest,
  type ApiResponse,
} from "./_lib/security.js";
import { callGeminiStructuredJson } from "./_lib/gemini.js";

const PATTERNS_MAX_BODY_BYTES = 65_536; // 64 KB
const PATTERNS_RATE_LIMIT = { limit: 10, windowMs: 60_000 };

const JournalEntryInputSchema = z.object({
  context: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(200),
  parentalCalmLevel: z.number().int().min(1).max(5),
  screenTimeCheck: z.boolean().optional(),
  tags: z.array(z.string().max(40)).max(15).optional(),
});

const AnalyzePatternsRequestSchema = z.object({
  entries: z.array(JournalEntryInputSchema).min(1).max(60),
  periodLabel: z.string().trim().min(1).max(80).optional(),
});

const PatternAnalysisGeminiOutputSchema = z.object({
  trends: z.array(z.string().min(1)).min(1),
  recurringTriggers: z.array(z.string().min(1)).min(1),
  progressHighlights: z.array(z.string().min(1)).min(1),
  recommendedAdjustments: z.array(z.string().min(1)).min(1),
});

export default async function handler(req: ApiRequest, res: ApiResponse) {
  applySecurityHeaders(res);

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const auth = await verifySupabaseAuth(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  const rate = checkRateLimit(`patterns:${auth.userId}`, PATTERNS_RATE_LIMIT);
  if (!rate.allowed) {
    res.setHeader?.("Retry-After", String(rate.retryAfterSeconds));
    return res.status(429).json({
      error: "Demasiados análisis seguidos. Espera unos segundos e intenta de nuevo.",
    });
  }

  const parsedPayload = parseAndLimitJsonBody(req, PATTERNS_MAX_BODY_BYTES);
  if (!parsedPayload.ok) {
    return res.status(parsedPayload.status).json({ error: parsedPayload.error });
  }

  const validatedInput = AnalyzePatternsRequestSchema.safeParse(
    parsedPayload.parsedBody
  );
  if (!validatedInput.success) {
    return res.status(400).json({
      error: "Agrega al menos un registro válido para analizar patrones.",
    });
  }

  const entries = validatedInput.data.entries;
  const periodLabel = validatedInput.data.periodLabel || "Últimos 30 días";

  const avgCalm = Number(
    (
      entries.reduce((sum, e) => sum + e.parentalCalmLevel, 0) / entries.length
    ).toFixed(1)
  );
  const screenCount = entries.filter((e) => e.screenTimeCheck).length;
  const highCalm = entries.filter((e) => e.parentalCalmLevel >= 4).length;

  const fallback = {
    periodLabel,
    entryCount: entries.length,
    averageCalmLevel: avgCalm,
    trends: [
      `Nivel promedio de calma parental: ${avgCalm}/5 en ${entries.length} registro(s).`,
      `${highCalm} situaciones fueron sostenidas con calma firme (4–5/5).`,
    ],
    recurringTriggers: [
      screenCount > 0
        ? `El celular apareció como distractor en ${screenCount} evento(s). Reforzar canasta de celulares.`
        : "No se detectaron distractores por celular en los registros seleccionados.",
    ],
    progressHighlights: [
      "El registro compartido entre Andrés y Viviana fortalece la coherencia familiar.",
    ],
    recommendedAdjustments: [
      "Elegir 1 micro-hábito para las próximas 2 semanas (anticipar transiciones o pausar 60 s antes de responder).",
    ],
    sourceMode: "fallback" as const,
  };

  const geminiResult = await callGeminiStructuredJson({
    userPrompt: `Analiza estos registros familiares (${periodLabel}) y devuelve SOLO JSON con {"trends":[],"recurringTriggers":[],"progressHighlights":[],"recommendedAdjustments":[]}:\n${JSON.stringify(entries.slice(0, 40))}`,
    schema: PatternAnalysisGeminiOutputSchema,
    temperature: 0.35,
  });

  if (!geminiResult.ok) {
    return res.status(200).json(fallback);
  }

  return res.status(200).json({
    periodLabel,
    entryCount: entries.length,
    averageCalmLevel: avgCalm,
    ...geminiResult.data,
    sourceMode: "gemini" as const,
  });
}
