import { useEffect, useState } from "react";
import { ExternalLink, RefreshCw } from "lucide-react";
import {
  FINANCIAL_OS_DEFAULT_URL,
  formatCop,
  parseFinancialOsSummary,
  type FinancialOsSummary,
} from "@/lib/financialOsContract";
import { FamilyCard } from "@/components/family";
import { FamilyIcon } from "@/components/icons/FamilyIcons";
import { getApiAuthHeaders } from "@/lib/authHeaders";

type BridgeState =
  | { status: "loading" }
  | { status: "ready"; data: FinancialOsSummary }
  | { status: "unconfigured" }
  | { status: "unavailable"; reason: string };

export function FinancialOsCard() {
  const [bridge, setBridge] = useState<BridgeState>({ status: "loading" });

  const loadSummary = async () => {
    setBridge({ status: "loading" });
    try {
      const authHeaders = await getApiAuthHeaders();
      const res = await fetch("/api/financial-os", {
        cache: "no-store",
        headers: { Accept: "application/json", ...authHeaders },
      });
      if (!res.ok) {
        setBridge({
          status: "unavailable",
          reason: "Sin respuesta en vivo de FinancialOS.",
        });
        return;
      }
      const payload = (await res.json()) as {
        configured?: boolean;
        data?: unknown;
      };
      if (!payload.configured) {
        setBridge({ status: "unconfigured" });
        return;
      }
      const parsed = parseFinancialOsSummary(payload.data);
      if (!parsed) {
        setBridge({
          status: "unavailable",
          reason: "El resumen financiero llegó con formato incompleto.",
        });
        return;
      }
      setBridge({ status: "ready", data: parsed });
    } catch {
      setBridge({
        status: "unavailable",
        reason: "Sin conexión (por seguridad, los datos financieros no se cachean offline).",
      });
    }
  };

  useEffect(() => {
    void loadSummary();
  }, []);

  const appUrl =
    bridge.status === "ready" ? bridge.data.appUrl : FINANCIAL_OS_DEFAULT_URL;

  return (
    <FamilyCard className="p-4 sm:p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-[var(--fh-coffee-soft)] text-[var(--fh-coffee)] flex items-center justify-center shrink-0">
            <FamilyIcon name="finanzas" className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
              Financial OS Familiar
            </h3>
            <p className="text-[11px] text-[var(--text-secondary)]">
              {bridge.status === "ready"
                ? `Ciclo ${bridge.data.cycleLabel} · Solo lectura en vivo`
                : "Presupuesto, saldos, metas y pagos recurrentes"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {bridge.status !== "loading" && (
            <button
              type="button"
              onClick={() => void loadSummary()}
              aria-label="Actualizar resumen financiero"
              className="min-h-10 min-w-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          )}
          <a
            href={appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-10 px-3 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-semibold flex items-center gap-1.5 transition"
          >
            Abrir app <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {bridge.status === "loading" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 animate-pulse">
          {[1, 2, 3].map((k) => (
            <div
              key={k}
              className="h-16 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]"
            />
          ))}
        </div>
      )}

      {bridge.status === "ready" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3">
            <p className="text-[11px] font-medium text-[var(--text-secondary)]">
              Dinero libre del ciclo
            </p>
            <p className="font-clinical text-sm font-bold text-[var(--text-primary)] mt-0.5">
              {formatCop(bridge.data.freeMoneyCop)}
            </p>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              Ejecución presupuesto: {bridge.data.budgetExecutionPct}%
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3">
            <p className="text-[11px] font-medium text-[var(--text-secondary)]">
              Próximos pagos
            </p>
            <p className="font-clinical text-sm font-bold text-[var(--text-primary)] mt-0.5">
              {formatCop(bridge.data.upcomingPaymentsCop)}
            </p>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              {bridge.data.upcomingPaymentsCount} vencimiento(s) cercano(s)
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3">
            <p className="text-[11px] font-medium text-[var(--text-secondary)]">
              Metas y provisiones
            </p>
            <p className="font-clinical text-sm font-bold text-[var(--text-primary)] mt-0.5">
              {bridge.data.savingsProgressPct}% avance
            </p>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              {bridge.data.activeGoalsCount} meta(s) activa(s)
            </p>
          </div>
        </div>
      )}

      {(bridge.status === "unconfigured" || bridge.status === "unavailable") && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <a
              href={`${appUrl}/plan/budgets`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand-primary)]/50 transition"
            >
              <span className="flex items-center gap-2">
                <FamilyIcon
                  name="presupuesto"
                  className="w-4 h-4 text-[var(--fh-coffee)]"
                />
                Presupuesto 20→19
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </a>
            <a
              href={`${appUrl}/transactions`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand-primary)]/50 transition"
            >
              <span className="flex items-center gap-2">
                <FamilyIcon
                  name="finanzas"
                  className="w-4 h-4 text-[var(--fh-coffee)]"
                />
                Movimientos y saldos
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </a>
            <a
              href={`${appUrl}/settings/recurring-payments`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand-primary)]/50 transition"
            >
              <span className="flex items-center gap-2">
                <FamilyIcon
                  name="recordatorios"
                  className="w-4 h-4 text-[var(--fh-coffee)]"
                />
                Pagos recurrentes
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </a>
          </div>
          <p className="text-[11px] text-[var(--text-muted)]">
            {bridge.status === "unconfigured"
              ? "Puente en vivo listo: configura FINANCIAL_OS_API_BASE_URL y FINANCIAL_OS_TOKEN en Vercel para mostrar métricas en tiempo real (sin caché offline por seguridad)."
              : bridge.reason}
          </p>
        </div>
      )}
    </FamilyCard>
  );
}
