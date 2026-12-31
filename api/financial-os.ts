import { parseFinancialOsSummary } from "../src/lib/financialOsContract.js";

interface VercelRequest {
  method?: string;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
  setHeader?: (name: string, value: string) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // FinancialOS prohíbe cachear respuestas financieras autenticadas
  res.setHeader?.("Cache-Control", "no-store");
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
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
