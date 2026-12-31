import { useCallback, useEffect, useState } from "react";
import { ExternalLink, RefreshCw, Salad } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getApiAuthHeaders } from "@/lib/authHeaders";
import {
  loadCachedFenixNutrition,
  parseFenixNutritionResponse,
  saveCachedFenixNutrition,
  type FenixNutritionSummary,
  type NutritionJsonValue,
} from "@/lib/fenixNutrition";

type SummarySource = "live" | "cache" | null;

function NutritionValue({ value }: { value: NutritionJsonValue }) {
  if (value === null) return <span>Sin dato</span>;
  if (typeof value === "string" || typeof value === "number") {
    return <span>{String(value)}</span>;
  }
  if (typeof value === "boolean") {
    return <span>{value ? "Sí" : "No"}</span>;
  }
  if (Array.isArray(value)) {
    return value.length ? (
      <ul className="list-disc space-y-1 pl-5">
        {value.map((item, index) => (
          <li key={index}>
            <NutritionValue value={item} />
          </li>
        ))}
      </ul>
    ) : (
      <span>Sin elementos</span>
    );
  }
  const entries = Object.entries(value);
  return entries.length ? (
    <dl className="space-y-1">
      {entries.map(([key, item]) => (
        <div key={key} className="grid grid-cols-[minmax(5rem,auto)_1fr] gap-2">
          <dt className="font-semibold">{key}</dt>
          <dd>
            <NutritionValue value={item} />
          </dd>
        </div>
      ))}
    </dl>
  ) : (
    <span>Sin detalle</span>
  );
}

function formatUpdatedAt(value: string): string {
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function FenixNutritionCard() {
  const [summary, setSummary] = useState<FenixNutritionSummary | null>(null);
  const [source, setSource] = useState<SummarySource>(null);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    const cached = await loadCachedFenixNutrition();
    if (cached) {
      setSummary(cached.summary);
      setSource("cache");
    }

    try {
      const authHeaders = await getApiAuthHeaders();
      const response = await fetch("/api/fenix-nutrition", {
        method: "GET",
        headers: { Accept: "application/json", ...authHeaders },
      });
      if (!response.ok) throw new Error("Nutrition summary unavailable");
      const result = parseFenixNutritionResponse(await response.json());
      if (!result) throw new Error("Invalid nutrition summary response");

      setConfigured(result.configured);
      if (result.data) {
        await saveCachedFenixNutrition(result.data);
        setSummary(result.data);
        setSource("live");
      } else if (!cached) {
        setSummary(null);
        setSource(null);
      }
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const handleOnline = () => void refresh();
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, [refresh]);

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Salad className="mt-0.5 h-5 w-5 shrink-0 text-[#3E6B5C]" />
            <div>
              <h2 className="text-sm font-bold">Alimentación del Hogar</h2>
              <p className="text-xs text-[#536058]">
                Resumen de solo lectura conectado con Fénix
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Actualizar resumen de nutrición"
            disabled={loading}
            onClick={() => void refresh()}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>

        {summary ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{summary.trainingDayType}</Badge>
              <Badge variant={source === "cache" ? "amber" : "neutral"}>
                {source === "cache"
                  ? configured === false
                    ? "Caché local"
                    : "Caché offline"
                  : "En vivo"}
              </Badge>
            </div>
            <section>
              <h3 className="text-xs font-bold uppercase text-[#536058]">
                Metas de hoy
              </h3>
              <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {(
                  [
                    ["Calorías", summary.dailyTargets.calories, "kcal"],
                    ["Proteína", summary.dailyTargets.proteinGrams, "g"],
                    ["Grasa", summary.dailyTargets.fatGrams, "g"],
                    ["Carbohidratos", summary.dailyTargets.carbsGrams, "g"],
                    ["Fibra", summary.dailyTargets.fiberGrams, "g"],
                    ["Agua", summary.dailyTargets.waterLiters, "L"],
                  ] as const
                ).map(([label, amount, unit]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-[#FAF8F5] p-2.5"
                  >
                    <dt className="text-[10px] text-[#536058]">{label}</dt>
                    <dd className="font-mono text-sm font-semibold tabular-nums">
                      {amount} {unit}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="space-y-3 rounded-2xl border border-[#E7E2DA] p-3">
              <div>
                <h3 className="text-xs font-bold">Plantilla de plato</h3>
                <div className="mt-1 text-xs text-[#536058]">
                  <NutritionValue value={summary.plateTemplate} />
                </div>
              </div>
              <div>
                <h3 className="text-xs font-bold">Restricciones y porciones</h3>
                <div className="mt-1 text-xs text-[#536058]">
                  <NutritionValue value={summary.restrictions} />
                </div>
              </div>
              <div>
                <h3 className="text-xs font-bold">Adherencia de hoy</h3>
                <div className="mt-1 text-xs text-[#536058]">
                  <NutritionValue value={summary.todayAdherence} />
                </div>
              </div>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] text-[#536058]">
                Actualizado: {formatUpdatedAt(summary.updatedAt)}
              </p>
              <a
                href={summary.kitchenUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#3E6B5C] px-3 text-xs font-semibold text-white"
              >
                Abrir cocina <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            {loadError && (
              <p role="status" className="text-[11px] text-[#536058]">
                No hubo conexión con Fénix. Mostramos el último resumen guardado
                en este dispositivo.
              </p>
            )}
            {configured === false && (
              <p role="status" className="text-[11px] text-[#536058]">
                La conexión con Fénix no está configurada. Mostramos el resumen
                local disponible; añade FENIX_API_BASE_URL y
                FENIX_NUTRITION_TOKEN en Vercel Production.
              </p>
            )}
          </>
        ) : configured === false ? (
          <p role="status" className="rounded-xl bg-[#FAF8F5] p-3 text-xs text-[#536058]">
            La conexión con Fénix aún no está configurada. Añade
            {" "}FENIX_API_BASE_URL y FENIX_NUTRITION_TOKEN en Vercel Production;
            después vuelve a desplegar.
          </p>
        ) : (
          <p role="status" className="rounded-xl bg-[#FAF8F5] p-3 text-xs text-[#536058]">
            {loading
              ? "Consultando el resumen de nutrición…"
              : loadError
                ? "No hay un resumen guardado y Fénix no respondió. Comprueba la conexión e inténtalo de nuevo."
                : "Todavía no hay un resumen disponible."}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
