import { NextResponse } from "next/server";
import { JournalEntry, PatternAnalysisResult } from "@/types/family";

interface PatternRequestBody {
  entries: JournalEntry[];
  periodLabel?: string;
}

function buildLocalPatternAnalysis(
  entries: JournalEntry[],
  periodLabel: string
): PatternAnalysisResult {
  const count = entries.length;
  const avgCalm =
    count > 0
      ? Number(
          (
            entries.reduce((sum, e) => sum + e.parentalCalmLevel, 0) / count
          ).toFixed(1)
        )
      : 0;

  const contextCounts: Record<string, number> = {};
  const tagCounts: Record<string, number> = {};
  let screenMentions = 0;

  for (const e of entries) {
    contextCounts[e.context] = (contextCounts[e.context] || 0) + 1;
    if (e.screenTimeCheck) screenMentions += 1;
    for (const t of e.tags) {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    }
  }

  const topContext = Object.entries(contextCounts).sort((a, b) => b[1] - a[1])[0];
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([tag]) => `#${tag}`);

  const lowCalmEntries = entries.filter((e) => e.parentalCalmLevel <= 2);
  const highCalmEntries = entries.filter((e) => e.parentalCalmLevel >= 4);

  const trends: string[] = [];
  if (topContext) {
    trends.push(
      `El foco principal de los registros fue "${topContext[0]}" (${topContext[1]} de ${count} eventos).`
    );
  }
  trends.push(
    `Nivel promedio de calma parental registrado: ${avgCalm}/5 (${
      avgCalm >= 4
        ? "regulación sólida"
        : avgCalm >= 3
        ? "buen balance con oportunidades de descarga"
        : "alta carga de estrés: priorizar descansos y relevos"
    }).`
  );
  if (topTags.length > 0) {
    trends.push(`Temas más frecuentes: ${topTags.join(", ")}.`);
  }

  const recurringTriggers: string[] = [];
  if (screenMentions > 0) {
    recurringTriggers.push(
      `El uso de celular apareció como distractor en ${screenMentions} registro(s). Reforzar la canasta de celulares en momentos clave.`
    );
  }
  if (lowCalmEntries.length > 0) {
    recurringTriggers.push(
      `Momentos de menor calma (${lowCalmEntries.length} evento/s): ${lowCalmEntries
        .slice(0, 2)
        .map((e) => `"${e.title}"`)
        .join(", ")}.`
    );
  } else {
    recurringTriggers.push(
      "No se registraron episodios de desborde parental severo (nivel 1–2) en este periodo."
    );
  }

  const progressHighlights: string[] = [];
  if (highCalmEntries.length > 0) {
    progressHighlights.push(
      `${highCalmEntries.length} situaciones manejadas con calma firme (4–5/5), incluyendo "${highCalmEntries[0].title}".`
    );
  }
  progressHighlights.push(
    "Mantener el registro compartido entre Andrés y Viviana ya es un factor protector clave para detectar patrones a tiempo."
  );

  const recommendedAdjustments = [
    "Revisar en el Manual Vivo si los guiones de familia extensa o transiciones necesitan algún ajuste práctico.",
    "Elegir 1 solo micro-hábito para las próximas 2 semanas (ej. anticipar cambios 5 min antes o dejar el celular fuera de la mesa).",
  ];

  return {
    periodLabel,
    entryCount: count,
    trends,
    recurringTriggers,
    progressHighlights,
    recommendedAdjustments,
    averageCalmLevel: avgCalm,
    sourceMode: "fallback",
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as PatternRequestBody;
    const entries = body.entries || [];
    const periodLabel = body.periodLabel || "Últimos 30 días";

    if (entries.length === 0) {
      return NextResponse.json(
        { error: "Agrega al menos un registro en la bitácora para analizar patrones." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

    const avgCalm = Number(
      (
        entries.reduce((sum, e) => sum + e.parentalCalmLevel, 0) / entries.length
      ).toFixed(1)
    );

    if (!apiKey) {
      return NextResponse.json(buildLocalPatternAnalysis(entries, periodLabel));
    }

    const prompt = `Analiza los siguientes registros de la bitácora familiar de Andrés y Viviana (hija Mariana nacida 2025-01-29, Segundo Bebé en camino, mascotas Mara 13a, Arya 5a, Micaela 5a) del periodo "${periodLabel}".

Registros JSON:
${JSON.stringify(entries.slice(0, 40), null, 2)}

Devuelve EXCLUSIVAMENTE JSON válido con esta estructura:
{
  "trends": ["2 a 3 tendencias observables basadas en los registros"],
  "recurringTriggers": ["2 a 3 detonantes recurrentes (horarios, transiciones, cansancio, celular, familia extensa, etc.)"],
  "progressHighlights": ["2 a 3 avances concretos a celebrar"],
  "recommendedAdjustments": ["2 a 3 ajustes pequeños y realistas basados en evidencia (OMS/AAP/etología)"]
}`;

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.35,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!res.ok) {
      return NextResponse.json(buildLocalPatternAnalysis(entries, periodLabel));
    }

    const data = await res.json();
    const rawText: string | undefined =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      return NextResponse.json(buildLocalPatternAnalysis(entries, periodLabel));
    }

    const parsed = JSON.parse(rawText) as Pick<
      PatternAnalysisResult,
      "trends" | "recurringTriggers" | "progressHighlights" | "recommendedAdjustments"
    >;

    return NextResponse.json({
      periodLabel,
      entryCount: entries.length,
      averageCalmLevel: avgCalm,
      ...parsed,
      sourceMode: "gemini",
    } satisfies PatternAnalysisResult);
  } catch (error) {
    console.error("Pattern analysis error:", error);
    return NextResponse.json(
      { error: "No pudimos analizar los patrones en este momento." },
      { status: 500 }
    );
  }
}
