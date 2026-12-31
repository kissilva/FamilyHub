import React, { useMemo, useState } from "react";
import {
  Sparkles,
  Send,
  Copy,
  Check,
  ShieldAlert,
  BookCheck,
  Compass,
  HeartHandshake,
  Brain,
  Loader2,
  History,
  BookPlus,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import type { AdvisorContext, AdvisorStructuredResponse } from "@/types/family";
import {
  calculateExactAge,
  calculatePetExactAge,
  calculateSecondBabyStatus,
} from "@/lib/age";
import { buildPetsClinicalPromptContext } from "@/lib/petContext";
import { getApiAuthHeaders } from "@/lib/authHeaders";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MedicalDisclaimer } from "@/components/family";

const CONTEXTS: AdvisorContext[] = [
  "Mariana",
  "Segundo Bebé",
  "Pareja/Yo",
  "Mascotas",
  "Familia Extensa",
];

const QUICK_PROMPTS: Record<AdvisorContext, string[]> = {
  Mariana: [
    "No quiere bañarse ni ponerse el pijama y empieza a llorar fuerte.",
    "Está muy demandante y apegada justo cuando tengo videollamada laboral.",
  ],
  "Segundo Bebé": [
    "¿Cómo preparamos a Mariana para la llegada de su hermano/a y la transición de cuarto?",
  ],
  "Pareja/Yo": [
    "Hoy perdí la paciencia y alcé la voz por agotamiento. ¿Cómo reparo?",
  ],
  Mascotas: [
    "Mara se deslizó con las patas traseras cerca de Mariana y caminó con la cola baja.",
    "Arya ladró en modo guardia cuando llegaron visitas.",
  ],
  "Familia Extensa": [
    "Un familiar insiste en darle dulces y ponerle celular a Mariana.",
  ],
};

export function AdvisorPage() {
  const { state, addAdvisorConsultation, addJournalEntry } = useFamily();
  const [context, setContext] = useState<AdvisorContext>("Mariana");
  const [situation, setSituation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AdvisorStructuredResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedToJournal, setSavedToJournal] = useState(false);

  const exactAgesSummary = useMemo(() => {
    const mariana = state.children.find((c) => c.id === "child-mariana");
    const secondBaby = state.children.find((c) => c.id === "child-segundo-bebe");
    const mAge = calculateExactAge(mariana?.birthDate || "2025-01-29");
    const sb = secondBaby ? calculateSecondBabyStatus(secondBaby) : null;
    const pets = state.pets
      .map(
        (p) =>
          `${p.name} (${calculatePetExactAge(p.birthDate).formatted}, ${p.weightDisplay})`
      )
      .join(", ");
    return `Mariana: ${mAge.formattedFull} (${mAge.stageLabel}). ${sb ? `${secondBaby?.name}: ${sb.formattedStatus}. ` : ""}Mascotas: ${pets}.`;
  }, [state.children, state.pets]);

  const petsClinicalContext = useMemo(
    () => buildPetsClinicalPromptContext(state.pets),
    [state.pets]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!situation.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const authHeaders = await getApiAuthHeaders();
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders },
        body: JSON.stringify({
          context,
          situation: situation.trim(),
          exactAgesSummary,
          petsClinicalContext,
          activeParent: state.activeParent,
        }),
      });
      const data = (await res.json()) as AdvisorStructuredResponse & {
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || "Error consultando al asesor.");
      setResult(data);
      addAdvisorConsultation({
        author: state.activeParent,
        context,
        situation: situation.trim(),
        response: data,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Sin conexión al servidor de IA. Verifica tu red o despliega en Vercel."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#C0503A]" />
          ¿Qué hago ahora?
        </h1>
        <p className="text-xs text-[#536058] mt-0.5">
          Asesor situacional en 5 bloques (OMS, AAP, UNICEF, etología clínica y Colombia).
        </p>
      </div>

      <MedicalDisclaimer />

      <div className="flex flex-wrap gap-2">
        {CONTEXTS.map((ctx) => (
          <Button
            key={ctx}
            type="button"
            size="sm"
            variant={context === ctx ? "default" : "outline"}
            onClick={() => setContext(ctx)}
          >
            {ctx}
          </Button>
        ))}
      </div>

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <label className="block text-xs font-semibold">
              Describe la situación real ({context})
            </label>
            <textarea
              rows={3}
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              placeholder="Describe qué está pasando ahora..."
              className="w-full rounded-2xl border border-[#DDD6CA] bg-[#FAF8F5] p-3.5 focus:outline-none focus:border-[#3E6B5C]"
            />

            <div className="space-y-1.5">
              {QUICK_PROMPTS[context].map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSituation(p)}
                  className="w-full min-h-11 text-left text-xs text-[#2F5347] bg-[#EAF2EF]/60 hover:bg-[#EAF2EF] px-3.5 py-2 rounded-xl transition"
                >
                  “{p}”
                </button>
              ))}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={loading || !situation.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Analizando...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Obtener plan en 5 bloques
                </>
              )}
            </Button>

            {error && <p className="text-xs text-[#C0503A] font-medium">{error}</p>}
          </form>
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-3">
          {result.sourceMode === "fallback" && (
            <div className="rounded-2xl bg-[var(--status-warning-soft)] border border-[var(--fh-peach)] px-4 py-3 text-xs text-[var(--status-warning)]">
              <strong>Modo sin conexión:</strong> el motor de IA no pudo analizar
              tu mensaje específico. Esta es una guía general de referencia; ante
              cualquier duda médica o urgencia, contacta directamente a un
              profesional.
            </div>
          )}
          <Card>
            <CardContent className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C] flex items-center gap-1.5">
                <Compass className="w-4 h-4" /> 1. Diagnóstico de etapa
              </h2>
              <p className="text-xs text-[#536058] bg-[#FAF8F5] p-2.5 rounded-xl">
                {result.stageDiagnosis.exactAgeContext}
              </p>
              <p className="text-sm">{result.stageDiagnosis.summary}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C] flex items-center gap-1.5">
                <BookCheck className="w-4 h-4" /> 2. Evidencia (hechos vs. mitos)
              </h2>
              <ul className="space-y-1.5 text-sm">
                {result.evidence.facts.map((f, i) => (
                  <li key={i}>• {f}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {result.evidence.sources.map((s, i) => (
                  <Badge key={i}>{s}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C] flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4" /> 3. Plan de acción
              </h2>
              <div className="rounded-2xl bg-[#EAF2EF] border border-[#CBE0D8] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase text-[#2F5347]">
                    Guion exacto qué decir
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={async () => {
                      await navigator.clipboard.writeText(
                        result.actionPlan.exactScript
                      );
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1800);
                    }}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copiar
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-sm font-medium">
                  {result.actionPlan.exactScript}
                </p>
              </div>
              <ol className="space-y-1.5 text-sm">
                {result.actionPlan.whatToDo.map((step, i) => (
                  <li key={i}>
                    <strong>{i + 1}.</strong> {step}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3C5A78] flex items-center gap-1.5">
                <Brain className="w-4 h-4" /> 4. Autoevaluación parental
              </h2>
              <ul className="space-y-1.5 text-sm">
                {result.parentalSelfCheck.map((q, i) => (
                  <li key={i}>? {q}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-[#FFF6F4] border-[#F3D1C9]">
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#7D2414] flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" /> 5. Señales de alerta
                </h2>
                <Badge variant="urgent">{result.redFlags.specialist}</Badge>
              </div>
              <ul className="space-y-1 text-xs text-[#6E2B1F]">
                {result.redFlags.signals.map((s, i) => (
                  <li key={i}>! {s}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Button
            type="button"
            variant="secondary"
            className="w-full"
            onClick={() => {
              addJournalEntry({
                author: state.activeParent,
                context,
                category: "rabieta_regulacion",
                title: `Consulta IA: ${situation.trim().slice(0, 60) || context}`,
                description: `Guion: ${result.actionPlan.exactScript}\n\nResumen: ${result.stageDiagnosis.summary}`,
                parentalCalmLevel: 4,
                screenTimeCheck: false,
                tags: ["asesor-ia"],
              });
              setSavedToJournal(true);
              setTimeout(() => setSavedToJournal(false), 2200);
            }}
          >
            {savedToJournal ? (
              <>
                <Check className="w-4 h-4" /> Guardado en Bitácora
              </>
            ) : (
              <>
                <BookPlus className="w-4 h-4" /> Guardar resumen en Bitácora
              </>
            )}
          </Button>
        </div>
      )}

      {state.advisorHistory.length > 0 && (
        <details className="rounded-2xl border border-[#E7E2DA] bg-white p-4">
          <summary className="min-h-11 cursor-pointer text-sm font-bold flex items-center gap-2">
            <History className="w-4 h-4 text-[#3E6B5C]" />
            Consultas guardadas ({state.advisorHistory.length}) · disponibles offline
          </summary>
          <div className="mt-3 space-y-2">
            {state.advisorHistory.slice(0, 10).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setContext(item.context);
                  setSituation(item.situation);
                  setResult(item.response);
                }}
                className="w-full min-h-11 text-left rounded-xl border border-[#EFECE6] bg-[#FAF8F5] p-3 hover:bg-[#EAF2EF]/60 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge>{item.context}</Badge>
                  <span className="text-[11px] text-[#536058]">
                    {item.author} · {item.createdAt.slice(0, 10)}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#1F2A24] mt-1 line-clamp-2">
                  {item.situation}
                </p>
              </button>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
