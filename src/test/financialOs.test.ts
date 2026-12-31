import { describe, expect, it } from "vitest";
import {
  FINANCIAL_OS_DEFAULT_URL,
  formatCop,
  parseFinancialOsSummary,
} from "@/lib/financialOsContract";

describe("FinancialOS read-only bridge contract", () => {
  it("parsea un resumen financiero válido preservando pesos colombianos enteros (sin dividir por 100)", () => {
    const parsed = parseFinancialOsSummary({
      updatedAt: "2026-12-31T10:00:00.000Z",
      cycleLabel: "20 dic → 19 ene",
      freeMoneyCop: 2450000,
      budgetExecutionPct: 62,
      monthlyIncomeCop: 9500000,
      monthlyExpensesCop: 5890000,
      upcomingPaymentsCount: 3,
      upcomingPaymentsCop: 1120000,
      activeGoalsCount: 4,
      savingsProgressPct: 74,
      appUrl: "https://financial-os-familiar.vercel.app",
    });

    expect(parsed).not.toBeNull();
    expect(parsed?.freeMoneyCop).toBe(2450000);
    expect(parsed?.budgetExecutionPct).toBe(62);
    expect(formatCop(parsed?.freeMoneyCop ?? 0)).toContain("2.450.000");
  });

  it("usa la URL oficial por defecto si appUrl no es segura", () => {
    const parsed = parseFinancialOsSummary({
      updatedAt: "2026-12-31T10:00:00.000Z",
      cycleLabel: "20 dic → 19 ene",
      freeMoneyCop: 100000,
      budgetExecutionPct: 50,
      monthlyIncomeCop: 200000,
      monthlyExpensesCop: 100000,
      upcomingPaymentsCount: 0,
      upcomingPaymentsCop: 0,
      activeGoalsCount: 1,
      savingsProgressPct: 20,
      appUrl: "javascript:alert(1)",
    });

    expect(parsed?.appUrl).toBe(FINANCIAL_OS_DEFAULT_URL);
  });

  it("rechaza payloads incompletos", () => {
    expect(parseFinancialOsSummary({ cycleLabel: "Solo ciclo" })).toBeNull();
    expect(parseFinancialOsSummary(null)).toBeNull();
  });
});
