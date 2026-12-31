import { parseFenixNutritionSummary } from "../src/lib/fenixNutritionContract.js";
import {
  applySecurityHeaders,
  checkRateLimit,
  verifySupabaseAuth,
  type ApiRequest,
  type ApiResponse,
} from "./_lib/security.js";

const FENIX_RATE_LIMIT = { limit: 30, windowMs: 60_000 };

export default async function handler(req: ApiRequest, res: ApiResponse) {
  applySecurityHeaders(res);

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const auth = await verifySupabaseAuth(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  const rate = checkRateLimit(`fenix:${auth.userId}`, FENIX_RATE_LIMIT);
  if (!rate.allowed) {
    res.setHeader?.("Retry-After", String(rate.retryAfterSeconds));
    return res.status(429).json({
      error: "Demasiadas consultas seguidas. Espera unos segundos.",
    });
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
