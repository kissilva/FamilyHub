interface JournalEntryInput {
  context: string;
  title: string;
  parentalCalmLevel: number;
  screenTimeCheck?: boolean;
  tags?: string[];
}

interface VercelRequest {
  method?: string;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = (typeof req.body === "string"
      ? JSON.parse(req.body)
      : req.body) as { entries?: JournalEntryInput[]; periodLabel?: string };

    const entries = body?.entries ?? [];
    const periodLabel = body?.periodLabel || "Últimos 30 días";

    if (entries.length === 0) {
      return res
        .status(400)
        .json({ error: "Agrega al menos un registro para analizar patrones." });
    }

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
      sourceMode: "fallback",
    };

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    if (!apiKey) {
      return res.status(200).json(fallback);
    }

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const upstream = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Analiza estos registros familiares (${periodLabel}) y devuelve SOLO JSON con {"trends":[],"recurringTriggers":[],"progressHighlights":[],"recommendedAdjustments":[]}:\n${JSON.stringify(entries.slice(0, 40))}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.35,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!upstream.ok) return res.status(200).json(fallback);
    const data = (await upstream.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return res.status(200).json(fallback);

    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    return res.status(200).json({
      periodLabel,
      entryCount: entries.length,
      averageCalmLevel: avgCalm,
      ...parsed,
      sourceMode: "gemini",
    });
  } catch {
    return res
      .status(500)
      .json({ error: "No pudimos analizar los patrones en este momento." });
  }
}
