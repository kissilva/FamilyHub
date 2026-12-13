"use client";

import React, { useMemo, useState } from "react";
import {
  Compass,
  Layers,
  Sparkles,
  BookMarked,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  BookPlus,
  Check,
  Clock,
  ShieldCheck,
  Music,
  Film,
  BookOpen,
  Plus,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { calculateExactAge } from "@/lib/age";
import {
  EVIDENCE_GUIDES,
  FAMILY_PILLARS,
  FamilyPillarId,
  LIFE_STAGE_PLANS,
  PRACTICAL_ACTIVITIES,
  PracticalActivity,
} from "@/data/familySystemContent";

type PlanTab = "etapas" | "mariana" | "actividades" | "guias" | "biblioteca";

const LIBRARY_STATUS_META = {
  por_leer: { label: "Por leer/ver", cls: "bg-[#FAF8F5] text-[#5A665F] border-[#E2DDD4]" },
  en_curso: { label: "En curso", cls: "bg-[#FDF3E7] text-[#9A4E16] border-[#F0D4B2]" },
  completado: { label: "Completado", cls: "bg-[#EAF2EF] text-[#2F5347] border-[#CBE0D8]" },
} as const;

export default function PlanSistemaPage() {
  const {
    state,
    addJournalEntry,
    updateMarianaStimulation,
    incrementMarianaStory,
    addMarianaStory,
    cycleLibraryItemStatus,
    updateLibraryItemNote,
  } = useFamily();
  const [activeTab, setActiveTab] = useState<PlanTab>("etapas");
  const [newStoryTitle, setNewStoryTitle] = useState("");
  const [libraryFilter, setLibraryFilter] = useState<"ALL" | "book" | "movie">("ALL");
  const [selectedPillar, setSelectedPillar] = useState<FamilyPillarId | "ALL">("ALL");
  const [selectedMoment, setSelectedMoment] = useState<string>("ALL");
  const [doneToday, setDoneToday] = useState<Record<string, boolean>>({});
  const [loggedIds, setLoggedIds] = useState<Record<string, boolean>>({});
  const [expandedGuideId, setExpandedGuideId] = useState<string | null>(
    EVIDENCE_GUIDES[0]?.id ?? null
  );

  const mariana = state.children.find((c) => c.id === "child-mariana");
  const marianaAge = useMemo(
    () => calculateExactAge(mariana?.birthDate || "2025-01-29"),
    [mariana?.birthDate]
  );

  const currentMarianaStageId = useMemo(() => {
    const found = LIFE_STAGE_PLANS.find(
      (s) =>
        marianaAge.totalMonths >= s.minMonths &&
        marianaAge.totalMonths <= s.maxMonths
    );
    return found?.id || "stage-12-24m";
  }, [marianaAge.totalMonths]);

  const [selectedStageId, setSelectedStageId] = useState<string>(currentMarianaStageId);

  const activeStage =
    LIFE_STAGE_PLANS.find((s) => s.id === selectedStageId) ?? LIFE_STAGE_PLANS[1];

  const filteredActivities = useMemo(() => {
    return PRACTICAL_ACTIVITIES.filter((act) => {
      if (selectedPillar !== "ALL" && act.pillar !== selectedPillar) return false;
      if (selectedMoment !== "ALL" && act.bestMoment !== selectedMoment) return false;
      return true;
    });
  }, [selectedPillar, selectedMoment]);

  const filteredGuides = useMemo(() => {
    if (selectedPillar === "ALL") return EVIDENCE_GUIDES;
    return EVIDENCE_GUIDES.filter((g) => g.pillar === selectedPillar);
  }, [selectedPillar]);

  const logActivityToJournal = (act: PracticalActivity) => {
    addJournalEntry({
      author: state.activeParent,
      context:
        act.pillar === "bienestar_animal"
          ? "Mascotas"
          : act.pillar === "padres_pareja"
          ? "Pareja/Yo"
          : act.pillar === "sistema_familiar"
          ? "Familia Extensa"
          : "Mariana",
      category:
        act.pillar === "bienestar_animal"
          ? "bienestar_animal"
          : act.pillar === "padres_pareja"
          ? "pareja"
          : "hito_autonomia",
      title: `Actividad realizada: ${act.title}`,
      description: `Practicamos "${act.title}" (${act.durationLabel}). Objetivo: ${act.objective}`,
      parentalCalmLevel: 4,
      screenTimeCheck: false,
      tags: ["actividad-plan", act.pillar],
    });
    setDoneToday((prev) => ({ ...prev, [act.id]: true }));
    setLoggedIds((prev) => ({ ...prev, [act.id]: true }));
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-[#1F2A24] flex items-center gap-2">
          <Compass className="w-5 h-5 text-[#3E6B5C]" />
          Sistema Integral (6 Pilares)
        </h1>
        <p className="text-xs text-[#5A665F] mt-0.5">
          Plan evolutivo 0–18 años, actividades sin pantallas y protocolos de protección.
        </p>
      </div>

      {/* Main 5 Tabs */}
      <div className="grid grid-cols-5 gap-1 bg-[#EFECE6] p-1 rounded-2xl">
        {(
          [
            { id: "etapas", label: "Etapas", icon: Layers },
            { id: "mariana", label: "Mariana", icon: Music },
            { id: "actividades", label: "Activ.", icon: Sparkles },
            { id: "guias", label: "Guías", icon: BookMarked },
            { id: "biblioteca", label: "Biblio", icon: BookOpen },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-xl text-[10px] font-semibold transition ${
              activeTab === id
                ? "bg-white text-[#1F2A24] shadow-2xs"
                : "text-[#5A665F]"
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate max-w-full">{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: PLAN POR ETAPAS (0 a 18 años) */}
      {activeTab === "etapas" && (
        <div className="space-y-4">
          {/* 6 Pillars Overview Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {FAMILY_PILLARS.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl p-3 border border-[#E7E2DA] space-y-1"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-base">{p.emoji}</span>
                  <span className="text-[11px] font-bold text-[#1F2A24] leading-tight">
                    {p.number}. {p.shortTitle}
                  </span>
                </div>
                <p className="text-[10px] text-[#5A665F] leading-snug line-clamp-2">
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          {/* Age Stage Selector */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A665F]">
              Hoja de ruta evolutiva (Mariana hoy: {marianaAge.formattedShort})
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {LIFE_STAGE_PLANS.map((stage) => {
                const isCurrent = stage.id === currentMarianaStageId;
                const isSelected = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    className={`px-3 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap border transition flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                        : "bg-white text-[#4A574F] border-[#E7E2DA]"
                    }`}
                  >
                    <span>{stage.ageRange.split("(")[0].trim()}</span>
                    {isCurrent && (
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-[#FDF3E7] text-[#B85D19]"
                        }`}
                      >
                        HOY
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Stage Detail Card */}
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wide text-[#3E6B5C] bg-[#EAF2EF] px-2.5 py-0.5 rounded-full">
                {activeStage.ageRange}
              </span>
              <h2 className="text-base font-bold text-[#1F2A24] mt-2">
                {activeStage.title}
              </h2>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#5A665F]">
                Qué esperar en esta etapa
              </h3>
              <ul className="space-y-1.5">
                {activeStage.whatToExpect.map((item, i) => (
                  <li key={i} className="text-xs text-[#36423B] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3E6B5C] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#F1EDE6]">
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#3E6B5C]">
                Habilidades y hábitos a construir
              </h3>
              <ul className="space-y-1.5">
                {activeStage.skillsToBuild.map((item, i) => (
                  <li key={i} className="text-xs text-[#1F2A24] flex items-start gap-2">
                    <span className="text-[#3E6B5C] font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#F1EDE6]">
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#3C5A78]">
                Conversaciones y guiones clave
              </h3>
              {activeStage.keyConversations.map((conv, i) => (
                <p
                  key={i}
                  className="text-xs text-[#1F2A24] bg-[#EEF2F7]/70 rounded-xl p-2.5 border border-[#DCE5F0]"
                >
                  {conv}
                </p>
              ))}
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EFECE6] p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#1F2A24]">
                Foco para Andrés y Viviana
              </p>
              <p className="text-xs text-[#36423B] mt-1 leading-relaxed">
                {activeStage.parentFocus}
              </p>
            </div>

            <div className="space-y-1.5 pt-1">
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#B8432E]">
                Trampas y alertas preventivas
              </h3>
              <ul className="space-y-1">
                {activeStage.watchOuts.map((w, i) => (
                  <li key={i} className="text-xs text-[#6E2B1F] flex items-start gap-1.5">
                    <span className="font-bold">!</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: ESPACIO DE MARIANA (Inteligencias Múltiples, Expreso Leo, Leo con Leo) */}
      {activeTab === "mariana" && (
        <div className="space-y-4">
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wide bg-[#FDF3E7] text-[#B85D19] px-2.5 py-0.5 rounded-full">
                  Mariana · {marianaAge.formattedShort}
                </span>
                <h2 className="text-base font-bold text-[#1F2A24] mt-1">
                  Espacio de Estimulación y Lectura
                </h2>
                <p className="text-xs text-[#5A665F]">
                  Kit de Inteligencias Múltiples (rotación cada 2 semanas), Expreso Leo y Leo con Leo.
                </p>
              </div>
              <span className="text-2xl">🌻</span>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#5A665F] mb-1">
                Categoría activa (ciclo 2 semanas)
              </label>
              <input
                type="text"
                value={state.marianaStimulation.currentCategory}
                onChange={(e) =>
                  updateMarianaStimulation({ currentCategory: e.target.value })
                }
                className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs text-[#1F2A24]"
              />
            </div>

            {/* Daily stimulation quick checklist */}
            <div className="space-y-2">
              {(
                [
                  {
                    key: "smartcardDoneToday",
                    title: "Smartcard / Leo Smart Book (10 min/día)",
                    desc: "4 tarjetas de instrumentos y vocabulario en orden variado.",
                    checked: state.marianaStimulation.smartcardDoneToday,
                  },
                  {
                    key: "expresoLeoDoneToday",
                    title: "Expreso Leo — Inteligencia Musical (1 canción/día)",
                    desc: "Playlist de música clásica baby + sonidos de naturaleza para relajar.",
                    checked: state.marianaStimulation.expresoLeoDoneToday,
                  },
                  {
                    key: "leoConLeoDoneToday",
                    title: "Leo con Leo — Hábito de lectura expresiva",
                    desc: "Narrar de forma representativa (títere de Leo / smart pen / álbum 365 historias).",
                    checked: state.marianaStimulation.leoConLeoDoneToday,
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    updateMarianaStimulation({ [item.key]: !item.checked })
                  }
                  className={`w-full text-left p-3 rounded-2xl border flex items-start gap-2.5 transition ${
                    item.checked
                      ? "bg-[#F6FAF8] border-[#CBE0D8]"
                      : "bg-[#FAF8F5] border-[#EFECE6]"
                  }`}
                >
                  {item.checked ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-bold text-[#1F2A24]">{item.title}</p>
                    <p className="text-[11px] text-[#5A665F]">{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-[#EEF2F7] border border-[#DCE5F0] p-3 text-[11px] text-[#2F4863]">
              <strong>Próximo hito (desde los 2 años — Ene 2027):</strong> activar la app de realidad aumentada del tomo para preguntas de comprensión lectora interactivas junto a Mariana (siempre acompañados, sin uso pasivo).
            </div>
          </section>

          {/* Stories Tracker */}
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C]">
              Cuentos favoritos (Leo con Leo)
            </h3>

            <div className="space-y-2">
              {state.marianaStimulation.stories.map((story) => (
                <div
                  key={story.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-[#FAF8F5] border border-[#EFECE6]"
                >
                  <div>
                    <p className="text-xs font-bold text-[#1F2A24]">{story.title}</p>
                    <p className="text-[11px] text-[#5A665F]">
                      Leído {story.readCount} {story.readCount === 1 ? "vez" : "veces"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => incrementMarianaStory(story.id)}
                    className="text-xs font-semibold bg-[#EAF2EF] text-[#2F5347] px-3 py-1.5 rounded-xl"
                  >
                    +1 leída
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newStoryTitle.trim()) return;
                addMarianaStory(newStoryTitle);
                setNewStoryTitle("");
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={newStoryTitle}
                onChange={(e) => setNewStoryTitle(e.target.value)}
                placeholder="Agregar otro cuento..."
                className="flex-1 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="bg-[#3E6B5C] text-white text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Añadir
              </button>
            </form>
          </section>
        </div>
      )}

      {/* TAB 3: BANCO DE ACTIVIDADES PRÁCTICAS */}
      {activeTab === "actividades" && (
        <div className="space-y-3">
          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            <select
              value={selectedPillar}
              onChange={(e) =>
                setSelectedPillar(e.target.value as FamilyPillarId | "ALL")
              }
              className="rounded-xl border border-[#E7E2DA] bg-white px-3 py-2 text-xs font-medium"
            >
              <option value="ALL">Todos los 6 pilares</option>
              {FAMILY_PILLARS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.emoji} {p.shortTitle}
                </option>
              ))}
            </select>

            <select
              value={selectedMoment}
              onChange={(e) => setSelectedMoment(e.target.value)}
              className="rounded-xl border border-[#E7E2DA] bg-white px-3 py-2 text-xs font-medium"
            >
              <option value="ALL">Cualquier momento</option>
              <option value="Teletrabajo / Casa">Teletrabajo / Casa</option>
              <option value="Oficios juntos">Oficios juntos</option>
              <option value="Conexión 15 min">Conexión 15 min</option>
              <option value="Fin de semana / Parque">Fin de semana / Parque</option>
              <option value="Mascotas">Mascotas</option>
            </select>
          </div>

          <div className="space-y-3">
            {filteredActivities.map((act) => {
              const pillarMeta = FAMILY_PILLARS.find((p) => p.id === act.pillar);
              const isDone = Boolean(doneToday[act.id]);
              const isLogged = Boolean(loggedIds[act.id]);

              return (
                <article
                  key={act.id}
                  className={`rounded-3xl p-4 border shadow-xs space-y-2.5 transition ${
                    isDone
                      ? "bg-[#F6FAF8] border-[#CBE0D8]"
                      : "bg-white border-[#E7E2DA]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold bg-[#EAF2EF] text-[#2F5347] px-2 py-0.5 rounded-full">
                        {pillarMeta?.emoji} {pillarMeta?.shortTitle}
                      </span>
                      <span className="text-[10px] font-semibold bg-[#FDF3E7] text-[#9A4E16] px-2 py-0.5 rounded-full">
                        {act.bestMoment}
                      </span>
                      <span className="text-[10px] text-[#7B8780] flex items-center gap-0.5">
                        <Clock className="w-3 h-3" /> {act.durationLabel}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#1F2A24]">{act.title}</h3>
                    <p className="text-xs text-[#5A665F] mt-0.5">{act.objective}</p>
                  </div>

                  <ol className="space-y-1.5">
                    {act.steps.map((step, i) => (
                      <li key={i} className="text-xs text-[#36423B] flex items-start gap-2">
                        <span className="text-[10px] font-bold text-[#3E6B5C] bg-[#EAF2EF] w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>

                  <p className="text-[11px] text-[#2F5347] bg-[#FAF8F5] rounded-xl p-2.5 border border-[#EFECE6]">
                    <strong>Clave:</strong> {act.parentTip}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setDoneToday((prev) => ({ ...prev, [act.id]: !prev[act.id] }))
                      }
                      className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition ${
                        isDone
                          ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                          : "bg-[#FAF8F5] text-[#1F2A24] border-[#E7E2DA]"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isDone ? "Hecha hoy" : "Marcar hecha"}
                    </button>

                    <button
                      type="button"
                      disabled={isLogged}
                      onClick={() => logActivityToJournal(act)}
                      className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold bg-[#EAF2EF] text-[#2F5347] disabled:opacity-60"
                    >
                      {isLogged ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> En bitácora
                        </>
                      ) : (
                        <>
                          <BookPlus className="w-3.5 h-3.5" /> Guardar en bitácora
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: BASE DE CONOCIMIENTO Y PROTOCOLOS DE PROTECCIÓN */}
      {activeTab === "guias" && (
        <div className="space-y-3">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedPillar("ALL")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                selectedPillar === "ALL"
                  ? "bg-[#3E6B5C] text-white"
                  : "bg-white text-[#5A665F] border border-[#E7E2DA]"
              }`}
            >
              Todas ({EVIDENCE_GUIDES.length})
            </button>
            {FAMILY_PILLARS.filter((p) =>
              EVIDENCE_GUIDES.some((g) => g.pillar === p.id)
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPillar(p.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                  selectedPillar === p.id
                    ? "bg-[#3E6B5C] text-white"
                    : "bg-white text-[#5A665F] border border-[#E7E2DA]"
                }`}
              >
                {p.emoji} {p.shortTitle}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredGuides.map((guide) => {
              const expanded = expandedGuideId === guide.id;
              return (
                <article
                  key={guide.id}
                  className="bg-white rounded-3xl border border-[#E7E2DA] shadow-xs overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedGuideId(expanded ? null : guide.id)
                    }
                    className="w-full p-4 text-left flex items-start justify-between gap-2"
                  >
                    <div>
                      <div className="flex flex-wrap gap-1 mb-1">
                        {guide.sources.map((src) => (
                          <span
                            key={src}
                            className="text-[10px] font-semibold bg-[#EAF2EF] text-[#2F5347] px-2 py-0.5 rounded-full"
                          >
                            {src}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-sm font-bold text-[#1F2A24]">{guide.title}</h3>
                      <p className="text-xs text-[#5A665F] mt-0.5">{guide.subtitle}</p>
                    </div>
                    {expanded ? (
                      <ChevronUp className="w-4 h-4 text-[#5A665F] shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#5A665F] shrink-0 mt-1" />
                    )}
                  </button>

                  {expanded && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#F1EDE6] space-y-3">
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-[#3E6B5C]">
                          Principios basados en evidencia
                        </p>
                        <ul className="space-y-1.5">
                          {guide.keyPrinciples.map((kp, i) => (
                            <li
                              key={i}
                              className="text-xs text-[#1F2A24] flex items-start gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3E6B5C] mt-1.5 shrink-0" />
                              <span>{kp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-[#3C5A78]">
                          Protocolo práctico en casa
                        </p>
                        <ol className="space-y-1.5">
                          {guide.practicalProtocol.map((step, i) => (
                            <li
                              key={i}
                              className="text-xs text-[#36423B] flex items-start gap-2"
                            >
                              <span className="text-[10px] font-bold bg-[#EEF2F7] text-[#3C5A78] w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {guide.colombiaContext && (
                        <div className="rounded-2xl bg-[#FFF6F4] border border-[#F3D1C9] p-3 text-xs text-[#6E2B1F] flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#C0503A] shrink-0 mt-0.5" />
                          <p>{guide.colombiaContext}</p>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: BIBLIOTECA FAMILIAR (Ruta de lectura en 3 etapas + Películas en familia) */}
      {activeTab === "biblioteca" && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-3.5 border border-[#E7E2DA] flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#1F2A24]">
                Biblioteca Familiar y Ruta en 3 Etapas
              </p>
              <p className="text-[11px] text-[#5A665F]">
                Toca el estado de cualquier libro o película para actualizar tu progreso.
              </p>
            </div>
            <span className="text-xs font-bold bg-[#EAF2EF] text-[#2F5347] px-2.5 py-1 rounded-full shrink-0">
              {state.libraryItems.filter((i) => i.status === "completado").length}/
              {state.libraryItems.length}
            </span>
          </div>

          <div className="flex gap-1.5">
            {(
              [
                { id: "ALL", label: `Todo (${state.libraryItems.length})` },
                {
                  id: "book",
                  label: `Libros (${state.libraryItems.filter((i) => i.kind === "book").length})`,
                },
                {
                  id: "movie",
                  label: `Películas (${state.libraryItems.filter((i) => i.kind === "movie").length})`,
                },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLibraryFilter(f.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                  libraryFilter === f.id
                    ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                    : "bg-white text-[#5A665F] border-[#E7E2DA]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {state.libraryItems
              .filter((item) =>
                libraryFilter === "ALL" ? true : item.kind === libraryFilter
              )
              .map((item) => {
                const st = LIBRARY_STATUS_META[item.status];
                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl p-3.5 border border-[#E7E2DA] space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-semibold text-[#3E6B5C] flex items-center gap-1">
                          {item.kind === "movie" ? (
                            <Film className="w-3 h-3" />
                          ) : (
                            <BookOpen className="w-3 h-3" />
                          )}
                          {item.stageOrCategory}
                        </span>
                        <h3 className="text-xs font-bold text-[#1F2A24] mt-0.5">
                          {item.title}
                        </h3>
                        {item.authorOrDirector && (
                          <p className="text-[11px] text-[#5A665F]">
                            {item.authorOrDirector}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => cycleLibraryItemStatus(item.id)}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border shrink-0 transition active:scale-95 ${st.cls}`}
                      >
                        {st.label}
                      </button>
                    </div>

                    {item.discussionPrompt && (
                      <p className="text-[11px] text-[#2F5347] bg-[#EAF2EF]/60 rounded-xl p-2">
                        <strong>Para conversar:</strong> {item.discussionPrompt}
                      </p>
                    )}

                    <input
                      type="text"
                      value={item.personalNote || ""}
                      onChange={(e) =>
                        updateLibraryItemNote(item.id, e.target.value)
                      }
                      placeholder="Nota personal o aprendizaje clave..."
                      className="w-full rounded-xl border border-[#EFECE6] bg-[#FAF8F5] px-2.5 py-1.5 text-[11px] text-[#1F2A24]"
                    />
                  </article>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
