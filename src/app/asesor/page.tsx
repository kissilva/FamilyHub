"use client";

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
  History,
  Loader2,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { AdvisorContext, AdvisorStructuredResponse } from "@/types/family";
import { calculateExactAge, calculatePetExactAge, calculateSecondBabyStatus } from "@/lib/age";
import { buildPetsClinicalPromptContext } from "@/lib/petContext";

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
    "Lanza la comida al suelo cuando ya no quiere comer más.",
  ],
  "Segundo Bebé": [
    "¿Cómo empezamos a preparar a Mariana para la llegada de su hermano/a sin generar celos?",
    "¿Qué acuerdos de visitas posparto conviene definir antes del parto?",
  ],
  "Pareja/Yo": [
    "Hoy perdí la paciencia y alcé la voz con Mariana por cansancio. ¿Cómo reparo?",
    "Sentimos que solo hablamos de logística doméstica y estamos agotados.",
  ],
  Mascotas: [
    "Mara se deslizó con las patas traseras cerca de Mariana y caminó con la cola baja.",
    "Arya ladró en modo guardia cuando llegaron visitas y Mariana estaba en la sala.",
    "¿Qué cuidados debemos tener con Micaela por su creatinina elevada y su pata operada ahora que Mariana camina?",
  ],
  "Familia Extensa": [
    "Un familiar insiste en darle dulces y ponerle celular a Mariana diciendo que 'no pasa nada'.",
    "Le piden a Mariana un beso a la fuerza al despedirse y se incomoda.",
  ],
};

export default function AdvisorPage() {
  const { state, addAdvisorConsultation } = useFamily();
  const [context, setContext] = useState<AdvisorContext>("Mariana");
  const [situation, setSituation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AdvisorStructuredResponse | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const exactAgesSummary = useMemo(() => {
    const mariana = state.children.find((c) => c.id === "child-mariana");
    const secondBaby = state.children.find((c) => c.id === "child-segundo-bebe");
    const mAge = calculateExactAge(mariana?.birthDate || "2025-01-29");
    const sbStatus = secondBaby ? calculateSecondBabyStatus(secondBaby) : null;

    const petsSummary = state.pets
      .map((p) => `${p.name} (${calculatePetExactAge(p.birthDate).formatted}, ${p.weightDisplay})`)
      .join(", ");

    return [
      `Mariana: ${mAge.formattedFull} (${mAge.stageLabel}, nacida ${mariana?.birthDate || "2025-01-29"}).`,
      sbStatus
        ? `${secondBaby?.name || "Segundo Bebé"}: ${sbStatus.formattedStatus} (${sbStatus.stageLabel}).`
        : "",
      `Mascotas: ${petsSummary}.`,
    ]
      .filter(Boolean)
      .join(" ");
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
    setCopiedScript(false);

    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          context,
          situation: situation.trim(),
          exactAgesSummary,
          petsClinicalContext,
          activeParent: state.activeParent,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error consultando al asesor.");
      }

      setResult(data as AdvisorStructuredResponse);
      addAdvisorConsultation({
        author: state.activeParent,
        context,
        situation: situation.trim(),
        response: data as AdvisorStructuredResponse,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado.");
    } finally {
      setLoading(false);
    }
  };

  const copyScript = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold text-[#1F2A24] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D46A4E]" />
            ¿Qué hago ahora?
          </h1>
          <p className="text-xs text-[#5A665F] mt-0.5">
            Asesor situacional basado en OMS, AAP, UNICEF y etología clínica.
          </p>
        </div>

        {state.advisorHistory.length > 0 && (
          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            className="text-xs font-semibold text-[#3E6B5C] bg-[#EAF2EF] px-3 py-1.5 rounded-full flex items-center gap-1 shrink-0"
          >
            <History className="w-3.5 h-3.5" />
            Historial ({state.advisorHistory.length})
          </button>
        )}
      </div>

      {/* Context Chips */}
      <div className="flex flex-wrap gap-2">
        {CONTEXTS.map((ctx) => {
          const active = context === ctx;
          return (
            <button
              key={ctx}
              type="button"
              onClick={() => setContext(ctx)}
              className={`px-3.5 py-2 rounded-2xl text-xs font-semibold transition active:scale-95 ${
                active
                  ? "bg-[#3E6B5C] text-white shadow-xs"
                  : "bg-white text-[#4A574F] border border-[#E7E2DA]"
              }`}
            >
              {ctx}
            </button>
          );
        })}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-3"
      >
        <label className="block text-xs font-semibold text-[#1F2A24]">
          Describe la situación real ({context})
        </label>
        <textarea
          rows={3}
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          placeholder="Ej: Mariana no quiere dejar el parque, se tiró al piso llorando y tengo prisa por preparar la cena..."
          className="w-full rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#1F2A24] placeholder:text-[#8E9992] focus:outline-none focus:border-[#3E6B5C]"
        />

        {/* Quick Example Chips */}
        <div className="space-y-1.5">
          <p className="text-[11px] text-[#7B8780]">Ejemplos rápidos:</p>
          <div className="flex flex-col gap-1.5">
            {QUICK_PROMPTS[context].map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSituation(prompt)}
                className="text-left text-xs text-[#3E6B5C] bg-[#EAF2EF]/60 hover:bg-[#EAF2EF] px-3 py-2 rounded-xl transition"
              >
                “{prompt}”
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !situation.trim()}
          className="w-full flex items-center justify-center gap-2 bg-[#3E6B5C] disabled:opacity-50 text-white font-semibold text-sm py-3.5 rounded-2xl shadow-xs active:scale-[0.99] transition"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Analizando con evidencia...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> Obtener plan en 5 bloques
            </>
          )}
        </button>

        {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
      </form>

      {/* 5-Block Structured Response */}
      {result && (
        <div className="space-y-3">
          {result.sourceMode === "fallback" && (
            <div className="rounded-2xl bg-[#FDF3E7] border border-[#F2D5B3] px-3.5 py-2.5 text-xs text-[#8A4B16]">
              <strong>Modo guía local activo:</strong> agrega <code className="font-mono">GEMINI_API_KEY</code> en <code className="font-mono">.env.local</code> para respuestas dinámicas con Gemini en tiempo real.
            </div>
          )}

          {/* Block 1: Stage Diagnosis */}
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2">
            <div className="flex items-center gap-2 text-[#3E6B5C]">
              <Compass className="w-4 h-4" />
              <h2 className="text-xs font-bold uppercase tracking-wider">
                1. Diagnóstico de etapa
              </h2>
            </div>
            <p className="text-xs bg-[#FAF8F5] text-[#5A665F] px-3 py-2 rounded-xl border border-[#EFECE6]">
              {result.stageDiagnosis.exactAgeContext}
            </p>
            <p className="text-sm text-[#1F2A24] leading-relaxed">
              {result.stageDiagnosis.summary}
            </p>
          </section>

          {/* Block 2: Evidence */}
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-3">
            <div className="flex items-center gap-2 text-[#3E6B5C]">
              <BookCheck className="w-4 h-4" />
              <h2 className="text-xs font-bold uppercase tracking-wider">
                2. Qué dice la evidencia (hechos vs. mitos)
              </h2>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-[#3E6B5C] uppercase">Hechos</p>
              <ul className="space-y-1.5">
                {result.evidence.facts.map((fact, idx) => (
                  <li key={idx} className="text-sm text-[#1F2A24] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3E6B5C] mt-2 shrink-0" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#F1EDE6]">
              <p className="text-[11px] font-bold text-[#B85D19] uppercase">Mitos a evitar</p>
              <ul className="space-y-1.5">
                {result.evidence.mythsToAvoid.map((myth, idx) => (
                  <li key={idx} className="text-xs text-[#5A665F] flex items-start gap-2">
                    <span className="text-[#D46A4E] font-bold">✕</span>
                    <span>{myth}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {result.evidence.sources.map((src, idx) => (
                <span
                  key={idx}
                  className="text-[11px] bg-[#EAF2EF] text-[#2F5347] px-2.5 py-0.5 rounded-full font-medium"
                >
                  {src}
                </span>
              ))}
            </div>
          </section>

          {/* Block 3: Action Plan + Exact Script */}
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-3">
            <div className="flex items-center gap-2 text-[#3E6B5C]">
              <HeartHandshake className="w-4 h-4" />
              <h2 className="text-xs font-bold uppercase tracking-wider">
                3. Plan de acción
              </h2>
            </div>

            {/* Highlighted Exact Script */}
            <div className="rounded-2xl bg-[#EAF2EF] border border-[#CBE0D8] p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#2F5347]">
                  Guion exacto qué decir
                </p>
                <button
                  type="button"
                  onClick={() => copyScript(result.actionPlan.exactScript)}
                  className="text-[11px] font-semibold text-[#2F5347] bg-white px-2.5 py-1 rounded-full flex items-center gap-1 shadow-2xs"
                >
                  {copiedScript ? (
                    <>
                      <Check className="w-3 h-3" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copiar
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm font-medium text-[#1F2A24] leading-relaxed">
                {result.actionPlan.exactScript}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-[#3E6B5C] uppercase">Qué hacer</p>
              <ol className="space-y-1.5">
                {result.actionPlan.whatToDo.map((step, idx) => (
                  <li key={idx} className="text-sm text-[#1F2A24] flex items-start gap-2">
                    <span className="text-xs font-bold text-[#3E6B5C] bg-[#EAF2EF] w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#F1EDE6]">
              <p className="text-[11px] font-bold text-[#C0503A] uppercase">Qué evitar</p>
              <ul className="space-y-1">
                {result.actionPlan.whatToAvoid.map((avoid, idx) => (
                  <li key={idx} className="text-xs text-[#5A665F] flex items-start gap-2">
                    <span className="text-[#C0503A] font-bold">•</span>
                    <span>{avoid}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Block 4: Parental Self Check */}
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2">
            <div className="flex items-center gap-2 text-[#3C5A78]">
              <Brain className="w-4 h-4" />
              <h2 className="text-xs font-bold uppercase tracking-wider">
                4. Autoevaluación parental
              </h2>
            </div>
            <ul className="space-y-1.5">
              {result.parentalSelfCheck.map((q, idx) => (
                <li key={idx} className="text-sm text-[#1F2A24] flex items-start gap-2">
                  <span className="text-[#3C5A78] font-bold">?</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Block 5: Red Flags */}
          <section className="bg-[#FFF6F4] rounded-3xl p-4 border border-[#F3D1C9] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#B8432E]">
                <ShieldAlert className="w-4 h-4" />
                <h2 className="text-xs font-bold uppercase tracking-wider">
                  5. Señales de alerta profesional
                </h2>
              </div>
              <span className="text-[11px] font-semibold bg-white text-[#B8432E] px-2.5 py-0.5 rounded-full border border-[#F3D1C9]">
                {result.redFlags.specialist}
              </span>
            </div>
            <ul className="space-y-1.5">
              {result.redFlags.signals.map((sig, idx) => (
                <li key={idx} className="text-xs text-[#6E2B1F] flex items-start gap-2">
                  <span className="font-bold">!</span>
                  <span>{sig}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* Recent Consultations Drawer */}
      {showHistory && state.advisorHistory.length > 0 && (
        <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
            Consultas guardadas recientemente
          </h3>
          <div className="space-y-2">
            {state.advisorHistory.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setContext(item.context);
                  setSituation(item.situation);
                  setResult(item.response);
                  setShowHistory(false);
                }}
                className="w-full text-left p-3 rounded-2xl bg-[#FAF8F5] hover:bg-[#EAF2EF]/50 border border-[#EFECE6] transition"
              >
                <div className="flex items-center justify-between text-[11px] text-[#7B8780]">
                  <span className="font-semibold text-[#3E6B5C]">
                    {item.context} · {item.author}
                  </span>
                  <span>
                    {new Date(item.createdAt).toLocaleDateString("es-ES", {
                      day: "numeric",
                      month: "short",
                    })}
                  </span>
                </div>
                <p className="text-xs text-[#1F2A24] mt-1 line-clamp-2">{item.situation}</p>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
