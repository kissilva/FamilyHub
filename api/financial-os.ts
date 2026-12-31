import { parseFinancialOsSummary } from "../src/lib/financialOsContract.js";
import {
  applySecurityHeaders,
  checkRateLimit,
  verifySupabaseAuth,
  type ApiRequest,
  type ApiResponse,
} from "./_lib/security.js";

const FINANCIAL_OS_RATE_LIMIT = { limit: 30, windowMs: 60_000 };

export default async function handler(req: ApiRequest, res: ApiResponse) {
  // FinancialOS prohíbe cachear respuestas financieras autenticadas
  applySecurityHeaders(res);

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const auth = await verifySupabaseAuth(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  const rate = checkRateLimit(
    `financial-os:${auth.userId}`,
    FINANCIAL_OS_RATE_LIMIT
  );
  if (!rate.allowed) {
    res.setHeader?.("Retry-After", String(rate.retryAfterSeconds));
    return res.status(429).json({
      error: "Demasiadas consultas seguidas. Espera unos segundos.",
    });
  }

  const baseUrl = process.env.FINANCIAL_OS_API_BASE_URL?.trim();
  const token = process.env.FINANCIAL_OS_TOKEN;
  if (!baseUrl || !token) {
    return res.status(200).json({ configured: false, data: null });
  }

  let summaryUrl: URL;
  try {
    summaryUrl = new URL(
      `${baseUrl.replace(/\/+$/, "")}/api/v1/family-summary`
    );
  } catch {
    return res
      .status(500)
      .json({ error: "Configuración inválida de FinancialOS." });
  }

  if (summaryUrl.protocol !== "https:" && summaryUrl.protocol !== "http:") {
    return res
      .status(500)
      .json({ error: "Configuración inválida de FinancialOS." });
  }

  try {
    const upstream = await fetch(summaryUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-family-token": token,
      },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });

    if (!upstream.ok) {
      return res
        .status(502)
        .json({ error: "FinancialOS no pudo entregar el resumen." });
    }

    const summary = parseFinancialOsSummary(await upstream.json());
    if (!summary) {
      return res
        .status(502)
        .json({ error: "FinancialOS entregó un resumen inválido." });
    }

    return res.status(200).json({ configured: true, data: summary });
  } catch {
    return res
      .status(502)
      .json({ error: "No se pudo consultar el resumen en FinancialOS." });
  }
}
