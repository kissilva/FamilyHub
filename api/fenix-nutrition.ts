import { parseFenixNutritionSummary } from "../src/lib/fenixNutritionContract.js";

interface VercelRequest {
  method?: string;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
  setHeader?: (name: string, value: string) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader?.("Cache-Control", "no-store");
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const baseUrl = process.env.FENIX_API_BASE_URL?.trim();
  const token = process.env.FENIX_NUTRITION_TOKEN;
  if (!baseUrl || !token) {
    return res.status(200).json({ configured: false, data: null });
  }

  let summaryUrl: URL;
  try {
    summaryUrl = new URL(
      `${baseUrl.replace(/\/+$/, "")}/api/v1/nutrition/summary`
    );
  } catch {
    return res.status(500).json({ error: "Configuración inválida de Fénix." });
  }
  if (summaryUrl.protocol !== "https:" && summaryUrl.protocol !== "http:") {
    return res.status(500).json({ error: "Configuración inválida de Fénix." });
  }

  try {
    const upstream = await fetch(summaryUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-nutrition-token": token,
      },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    if (!upstream.ok) {
      return res.status(502).json({ error: "Fénix no pudo entregar el resumen." });
    }

    const summary = parseFenixNutritionSummary(await upstream.json());
    if (!summary) {
      return res.status(502).json({ error: "Fénix entregó un resumen inválido." });
    }

    return res.status(200).json({ configured: true, data: summary });
  } catch {
    return res.status(502).json({ error: "No se pudo consultar Nutrición en Fénix." });
  }
}
