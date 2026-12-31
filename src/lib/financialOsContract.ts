export const FINANCIAL_OS_DEFAULT_URL = "https://financial-os-familiar.vercel.app";

export interface FinancialOsSummary {
  updatedAt: string;
  cycleLabel: string;
  /** Montos en pesos colombianos enteros (COP), sin dividir por 100 (contrato FinancialOS SCHEMA.md) */
  freeMoneyCop: number;
  budgetExecutionPct: number;
  monthlyIncomeCop: number;
  monthlyExpensesCop: number;
  upcomingPaymentsCount: number;
  upcomingPaymentsCop: number;
  activeGoalsCount: number;
  savingsProgressPct: number;
  appUrl: string;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isSafeHttpUrl(value: unknown): value is string {
  if (!isNonEmptyString(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function parseFinancialOsSummary(
  input: unknown
): FinancialOsSummary | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;

  if (
    !isNonEmptyString(raw.updatedAt) ||
    !isNonEmptyString(raw.cycleLabel) ||
    !isFiniteNumber(raw.freeMoneyCop) ||
    !isFiniteNumber(raw.budgetExecutionPct) ||
    !isFiniteNumber(raw.monthlyIncomeCop) ||
    !isFiniteNumber(raw.monthlyExpensesCop) ||
    !isFiniteNumber(raw.upcomingPaymentsCount) ||
    !isFiniteNumber(raw.upcomingPaymentsCop) ||
    !isFiniteNumber(raw.activeGoalsCount) ||
    !isFiniteNumber(raw.savingsProgressPct)
  ) {
    return null;
  }

  return {
    updatedAt: raw.updatedAt.trim(),
    cycleLabel: raw.cycleLabel.trim(),
    freeMoneyCop: Math.round(raw.freeMoneyCop),
    budgetExecutionPct: Math.round(raw.budgetExecutionPct),
    monthlyIncomeCop: Math.round(raw.monthlyIncomeCop),
    monthlyExpensesCop: Math.round(raw.monthlyExpensesCop),
    upcomingPaymentsCount: Math.max(0, Math.round(raw.upcomingPaymentsCount)),
    upcomingPaymentsCop: Math.round(raw.upcomingPaymentsCop),
    activeGoalsCount: Math.max(0, Math.round(raw.activeGoalsCount)),
    savingsProgressPct: Math.round(raw.savingsProgressPct),
    appUrl: isSafeHttpUrl(raw.appUrl) ? raw.appUrl : FINANCIAL_OS_DEFAULT_URL,
  };
}

/** Formatea pesos colombianos enteros (sin decimales y sin dividir por 100) */
export function formatCop(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(safe);
}
