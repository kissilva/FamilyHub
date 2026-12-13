"use client";

import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Plus,
  Sparkles,
  Smartphone,
  Trash2,
  Filter,
  Loader2,
  X,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import {
  AdvisorContext,
  JournalCategory,
  ParentAuthor,
  PatternAnalysisResult,
} from "@/types/family";

const CATEGORY_LABELS: Record<JournalCategory, string> = {
  rabieta_regulacion: "Rabieta / Regulación",
  hito_autonomia: "Hito de autonomía",
  conflicto_familiar: "Conflicto familiar",
  autoevaluacion_parental: "Autoevaluación parental",
  sueno_alimentacion: "Sueño / Alimentación",
  bienestar_animal: "Mascotas",
  pareja: "Pareja",
};

const CONTEXTS: AdvisorContext[] = [
  "Mariana",
  "Segundo Bebé",
  "Pareja/Yo",
  "Mascotas",
  "Familia Extensa",
];

export default function BitacoraPage() {
  const { state, addJournalEntry, deleteJournalEntry } = useFamily();

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [context, setContext] = useState<AdvisorContext>("Mariana");
  const [category, setCategory] = useState<JournalCategory>("rabieta_regulacion");
  const [author, setAuthor] = useState<ParentAuthor>(state.activeParent);
  const [calmLevel, setCalmLevel] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [screenCheck, setScreenCheck] = useState(false);
  const [tagsRaw, setTagsRaw] = useState("");

  const [filterContext, setFilterContext] = useState<string>("ALL");
  const [filterAuthor, setFilterAuthor] = useState<string>("ALL");

  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<PatternAnalysisResult | null>(null);

  const filteredEntries = useMemo(() => {
    return state.journalEntries.filter((entry) => {
      if (filterContext !== "ALL" && entry.context !== filterContext) return false;
      if (filterAuthor !== "ALL" && entry.author !== filterAuthor) return false;
      return true;
    });
  }, [state.journalEntries, filterContext, filterAuthor]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const tags = tagsRaw
      .split(",")
      .map((t) => t.trim().toLowerCase().replace(/^#/, ""))
      .filter(Boolean);

    addJournalEntry({
      author,
      context,
      category,
      title: title.trim(),
      description: description.trim(),
      parentalCalmLevel: calmLevel,
      screenTimeCheck: screenCheck,
      tags,
    });

    setTitle("");
    setDescription("");
    setTagsRaw("");
    setScreenCheck(false);
    setCalmLevel(4);
    setShowForm(false);
  };

  const handleAnalyzePatterns = async () => {
    setAnalyzing(true);
    try {
      const res = await fetch("/api/analyze-patterns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entries: filteredEntries,
          periodLabel:
            filterContext === "ALL"
              ? "Patrones del mes (todos los contextos)"
              : `Patrones del mes (${filterContext})`,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setAnalysis(data as PatternAnalysisResult);
      }
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold text-[#1F2A24] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#3E6B5C]" />
            Bitácora Familiar
          </h1>
          <p className="text-xs text-[#5A665F] mt-0.5">
            Evolución, hitos y autoevaluación de paciencia y presencia.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setAuthor(state.activeParent);
            setShowForm((v) => !v);
          }}
          className="flex items-center gap-1.5 bg-[#3E6B5C] text-white text-xs font-semibold px-3.5 py-2.5 rounded-2xl shadow-xs active:scale-95 transition shrink-0"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? "Cerrar" : "Nuevo"}
        </button>
      </div>

      {/* Quick Entry Form */}
      {showForm && (
        <form
          onSubmit={handleCreate}
          className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-3"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-[#5A665F] mb-1">
                Contexto
              </label>
              <select
                value={context}
                onChange={(e) => setContext(e.target.value as AdvisorContext)}
                className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs font-medium"
              >
                {CONTEXTS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#5A665F] mb-1">
                Categoría
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as JournalCategory)}
                className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs font-medium"
              >
                {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título breve (ej. Transición al baño sin llanto)"
            className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
          />

          <textarea
            rows={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="¿Qué pasó, qué detonó la situación y cómo respondimos?"
            className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
          />

          {/* Parental Calm Level */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-[#5A665F]">
                Autoevaluación de calma parental (1 = desbordado, 5 = calma firme)
              </label>
              <span className="text-xs font-bold text-[#3E6B5C]">{calmLevel}/5</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {([1, 2, 3, 4, 5] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCalmLevel(lvl)}
                  className={`py-2 rounded-xl text-xs font-bold border transition ${
                    calmLevel === lvl
                      ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                      : "bg-[#FAF8F5] text-[#5A665F] border-[#E7E2DA]"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <label className="flex items-center gap-2 text-xs text-[#36423B] cursor-pointer">
              <input
                type="checkbox"
                checked={screenCheck}
                onChange={(e) => setScreenCheck(e.target.checked)}
                className="rounded accent-[#D46A4E] w-4 h-4"
              />
              <Smartphone className="w-3.5 h-3.5 text-[#D46A4E]" />
              El celular distrajo mi presencia
            </label>

            <select
              value={author}
              onChange={(e) => setAuthor(e.target.value as ParentAuthor)}
              className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-1.5 text-xs"
            >
              <option value="Andrés">Andrés</option>
              <option value="Viviana">Viviana</option>
              <option value="Ambos">Ambos</option>
            </select>
          </div>

          <input
            type="text"
            value={tagsRaw}
            onChange={(e) => setTagsRaw(e.target.value)}
            placeholder="Etiquetas separadas por coma (ej. transiciones, sueño, paciencia)"
            className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2 text-xs"
          />

          <button
            type="submit"
            className="w-full bg-[#3E6B5C] text-white font-semibold text-sm py-3 rounded-2xl"
          >
            Guardar en bitácora
          </button>
        </form>
      )}

      {/* Pattern Analysis CTA */}
      <button
        type="button"
        disabled={analyzing || filteredEntries.length === 0}
        onClick={handleAnalyzePatterns}
        className="w-full flex items-center justify-center gap-2 bg-[#FDF3E7] hover:bg-[#FAE7D0] text-[#9A4E16] border border-[#F0D4B2] font-semibold text-sm py-3.5 px-4 rounded-2xl transition active:scale-[0.99] disabled:opacity-50"
      >
        {analyzing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Detectando tendencias y detonantes...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" /> Analizar patrones del mes ({filteredEntries.length})
          </>
        )}
      </button>

      {/* Pattern Analysis Result Card */}
      {analysis && (
        <section className="bg-white rounded-3xl p-4 border-2 border-[#3E6B5C]/25 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C]">
                Radiografía de Patrones
              </p>
              <p className="text-[11px] text-[#5A665F]">
                {analysis.periodLabel} · Calma promedio: <strong>{analysis.averageCalmLevel}/5</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAnalysis(null)}
              className="p-1.5 text-[#7B8780]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2.5 text-xs">
            <div>
              <p className="font-bold text-[#1F2A24] mb-1">Tendencias detectadas</p>
              <ul className="space-y-1 text-[#36423B]">
                {analysis.trends.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-bold text-[#B85D19] mb-1">Detonantes recurrentes</p>
              <ul className="space-y-1 text-[#36423B]">
                {analysis.recurringTriggers.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-bold text-[#3E6B5C] mb-1">Avances para celebrar</p>
              <ul className="space-y-1 text-[#36423B]">
                {analysis.progressHighlights.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </div>
            <div className="bg-[#FAF8F5] rounded-2xl p-3 border border-[#EFECE6]">
              <p className="font-bold text-[#1F2A24] mb-1">Ajustes sugeridos</p>
              <ul className="space-y-1 text-[#36423B]">
                {analysis.recommendedAdjustments.map((t, i) => (
                  <li key={i}>→ {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <Filter className="w-4 h-4 text-[#7B8780] shrink-0" />
        <select
          value={filterContext}
          onChange={(e) => setFilterContext(e.target.value)}
          className="rounded-xl border border-[#E7E2DA] bg-white px-3 py-1.5 text-xs font-medium"
        >
          <option value="ALL">Todos los contextos</option>
          {CONTEXTS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={filterAuthor}
          onChange={(e) => setFilterAuthor(e.target.value)}
          className="rounded-xl border border-[#E7E2DA] bg-white px-3 py-1.5 text-xs font-medium"
        >
          <option value="ALL">Andrés y Viviana</option>
          <option value="Andrés">Solo Andrés</option>
          <option value="Viviana">Solo Viviana</option>
          <option value="Ambos">Ambos</option>
        </select>
      </div>

      {/* History List */}
      <div className="space-y-3">
        {filteredEntries.length === 0 ? (
          <div className="bg-white rounded-3xl p-6 text-center border border-[#E7E2DA] text-xs text-[#5A665F]">
            No hay registros con este filtro todavía.
          </div>
        ) : (
          filteredEntries.map((entry) => (
            <article
              key={entry.id}
              className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold bg-[#EAF2EF] text-[#3E6B5C] px-2.5 py-0.5 rounded-full">
                    {entry.context}
                  </span>
                  <span className="text-[11px] bg-[#FAF8F5] text-[#5A665F] px-2 py-0.5 rounded-full border border-[#EFECE6]">
                    {CATEGORY_LABELS[entry.category]}
                  </span>
                  <span className="text-[11px] text-[#7B8780]">
                    · {entry.author} ·{" "}
                    {new Date(entry.createdAt).toLocaleDateString("es-ES", {
                      day: "numeric",
                      month: "short",
                    })}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => deleteJournalEntry(entry.id)}
                  className="text-[#A3ACA6] hover:text-red-500 p-1"
                  aria-label="Eliminar registro"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <h3 className="text-sm font-bold text-[#1F2A24]">{entry.title}</h3>
              <p className="text-xs text-[#36423B] leading-relaxed">{entry.description}</p>

              <div className="flex items-center justify-between pt-2 border-t border-[#F4F0E9] flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      entry.parentalCalmLevel >= 4
                        ? "bg-[#EAF2EF] text-[#2F5347]"
                        : entry.parentalCalmLevel === 3
                        ? "bg-[#FDF3E7] text-[#9A4E16]"
                        : "bg-[#FFF0EC] text-[#B8432E]"
                    }`}
                  >
                    Calma: {entry.parentalCalmLevel}/5
                  </span>
                  {entry.screenTimeCheck && (
                    <span className="text-[11px] text-[#C0503A] flex items-center gap-1">
                      <Smartphone className="w-3 h-3" /> Celular presente
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="text-[10px] text-[#7B8780]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
