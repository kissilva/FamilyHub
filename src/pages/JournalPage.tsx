import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Plus, Sparkles, Trash2, Loader2, X } from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { detectJournalRecommendations } from "@/lib/continuityEngine";
import type {
  AdvisorContext,
  JournalCategory,
  PatternAnalysisResult,
} from "@/types/family";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Drawer } from "@/components/ui/drawer";
import { getApiAuthHeaders } from "@/lib/authHeaders";

const CONTEXTS: AdvisorContext[] = [
  "Mariana",
  "Segundo Bebé",
  "Pareja/Yo",
  "Mascotas",
  "Familia Extensa",
];

export function JournalPage() {
  const { state, addJournalEntry, deleteJournalEntry } = useFamily();
  const [openDrawer, setOpenDrawer] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [context, setContext] = useState<AdvisorContext>("Mariana");
  const [category, setCategory] = useState<JournalCategory>("rabieta_regulacion");
  const [calm, setCalm] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [screenCheck, setScreenCheck] = useState(false);
  const [filterContext, setFilterContext] = useState("ALL");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<PatternAnalysisResult | null>(null);

  const filtered = useMemo(
    () =>
      state.journalEntries.filter((e) =>
        filterContext === "ALL" ? true : e.context === filterContext
      ),
    [state.journalEntries, filterContext]
  );

  const recommendations = useMemo(
    () => detectJournalRecommendations(filtered),
    [filtered]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    addJournalEntry({
      author: state.activeParent,
      context,
      category,
      title: title.trim(),
      description: description.trim(),
      parentalCalmLevel: calm,
      screenTimeCheck: screenCheck,
      tags: [],
    });
    setTitle("");
    setDescription("");
    setScreenCheck(false);
    setOpenDrawer(false);
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const authHeaders = await getApiAuthHeaders();
      const res = await fetch("/api/analyze-patterns", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders },
        body: JSON.stringify({
          entries: filtered,
          periodLabel: "Patrones del mes",
        }),
      });
      if (res.ok) {
        setAnalysis((await res.json()) as PatternAnalysisResult);
      }
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#3E6B5C]" />
            Bitácora Familiar
          </h1>
          <p className="text-xs text-[#536058] mt-0.5">
            Evolución, regulación y autoevaluación parental.
          </p>
        </div>
        <Button type="button" size="sm" onClick={() => setOpenDrawer(true)}>
          <Plus className="w-4 h-4" /> Nuevo
        </Button>
      </div>

      <Button
        type="button"
        variant="secondary"
        className="w-full"
        disabled={analyzing || filtered.length === 0}
        onClick={handleAnalyze}
      >
        {analyzing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Analizando patrones...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" /> Analizar patrones del mes (
            {filtered.length})
          </>
        )}
      </Button>

      {recommendations.length > 0 && (
        <Card className="bg-[var(--surface-soft)] border-[var(--border-warm)]">
          <CardContent className="space-y-2 py-3.5">
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--fh-coffee)]">
              Acciones sugeridas según tu Bitácora
            </p>
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className="rounded-xl bg-white border border-[var(--border-subtle)] p-3 space-y-1.5"
              >
                <p className="text-xs font-bold text-[var(--text-primary)]">
                  {rec.patternLabel}
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {rec.evidenceSummary}
                </p>
                <div className="flex flex-wrap gap-2 pt-0.5 text-[11px] font-semibold">
                  <Link
                    to={rec.routeSos}
                    className="text-[var(--status-danger)] hover:underline"
                  >
                    Abrir SOS: {rec.sosTitle}
                  </Link>
                  <Link
                    to={rec.routeAcademy}
                    className="text-[var(--brand-primary)] hover:underline"
                  >
                    Estudiar en Academia: {rec.academyTitle}
                  </Link>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {analysis && (
        <Card className="border-2 border-[#3E6B5C]/30">
          <CardContent className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <p className="font-bold text-[#3E6B5C] uppercase">
                Patrones detectados · Calma {analysis.averageCalmLevel}/5
              </p>
              <button
                type="button"
                aria-label="Cerrar análisis"
                onClick={() => setAnalysis(null)}
                className="min-h-11 min-w-11 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {analysis.trends.map((t, i) => (
              <p key={i}>• {t}</p>
            ))}
            {analysis.recommendedAdjustments.map((a, i) => (
              <p key={i} className="text-[#2F5347] font-medium">
                → {a}
              </p>
            ))}
          </CardContent>
        </Card>
      )}

      <div className="flex gap-2 overflow-x-auto pb-1">
        <Button
          type="button"
          size="sm"
          variant={filterContext === "ALL" ? "default" : "outline"}
          onClick={() => setFilterContext("ALL")}
        >
          Todos
        </Button>
        {CONTEXTS.map((c) => (
          <Button
            key={c}
            type="button"
            size="sm"
            variant={filterContext === c ? "default" : "outline"}
            onClick={() => setFilterContext(c)}
          >
            {c}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((entry) => (
          <Card key={entry.id}>
            <CardContent className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge>{entry.context}</Badge>
                  <Badge variant="neutral">Calma {entry.parentalCalmLevel}/5</Badge>
                  <span className="text-[11px] text-[#6D7871]">
                    {entry.author}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Eliminar registro"
                  onClick={() => deleteJournalEntry(entry.id)}
                  className="min-h-11 min-w-11 flex items-center justify-center text-[#9AA69F] hover:text-[#C0503A]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-sm font-bold">{entry.title}</h3>
              <p className="text-xs text-[#36423B] leading-relaxed">
                {entry.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Drawer
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        title="Nuevo registro en Bitácora"
      >
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-2">
            <select
              value={context}
              onChange={(e) => setContext(e.target.value as AdvisorContext)}
              className="min-h-11 rounded-xl border border-[#DDD6CA] bg-white px-3"
            >
              {CONTEXTS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as JournalCategory)}
              className="min-h-11 rounded-xl border border-[#DDD6CA] bg-white px-3"
            >
              <option value="rabieta_regulacion">Regulación</option>
              <option value="hito_autonomia">Hito autonomía</option>
              <option value="autoevaluacion_parental">Autoevaluación</option>
              <option value="conflicto_familiar">Familia extensa</option>
              <option value="bienestar_animal">Mascotas</option>
              <option value="pareja">Pareja</option>
            </select>
          </div>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título breve"
            className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-white px-3.5"
          />
          <textarea
            rows={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="¿Qué pasó y cómo respondimos?"
            className="w-full rounded-xl border border-[#DDD6CA] bg-white p-3.5"
          />
          <div>
            <p className="text-xs font-semibold mb-1.5">
              Nivel de calma parental: {calm}/5
            </p>
            <div className="grid grid-cols-5 gap-2">
              {([1, 2, 3, 4, 5] as const).map((lvl) => (
                <Button
                  key={lvl}
                  type="button"
                  size="sm"
                  variant={calm === lvl ? "default" : "outline"}
                  onClick={() => setCalm(lvl)}
                >
                  {lvl}
                </Button>
              ))}
            </div>
          </div>
          <label className="min-h-11 flex items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={screenCheck}
              onChange={(e) => setScreenCheck(e.target.checked)}
              className="w-5 h-5 accent-[#C0503A]"
            />
            El celular distrajo mi presencia
          </label>
          <Button type="submit" className="w-full">
            Guardar en Bitácora
          </Button>
        </form>
      </Drawer>
    </div>
  );
}
