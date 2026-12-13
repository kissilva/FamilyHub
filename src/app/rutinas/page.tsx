"use client";

import React, { useMemo, useState } from "react";
import {
  Sun,
  CalendarDays,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Circle,
  BookPlus,
  Check,
  HeartHandshake,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import {
  DAILY_AFFIRMATIONS,
  INTERNAL_EMOTIONAL_MAP_REFLECTION,
} from "@/data/notionContent";

export default function RutinasPage() {
  const {
    state,
    toggleRoutineHabit,
    resetRoutines,
    updateWeeklyReflection,
    addJournalEntry,
  } = useFamily();

  const [tab, setTab] = useState<"diaria" | "semanal" | "reflexion">("diaria");
  const [affirmationIdx, setAffirmationIdx] = useState(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    return dayOfYear % DAILY_AFFIRMATIONS.length;
  });
  const [savedReflection, setSavedReflection] = useState(false);
  const [showEmotionalMap, setShowEmotionalMap] = useState(false);

  const dailyDone = useMemo(
    () => state.routines.dailyHabits.filter((h) => h.completed).length,
    [state.routines.dailyHabits]
  );
  const weeklyDone = useMemo(
    () => state.routines.weeklyHabits.filter((h) => h.completed).length,
    [state.routines.weeklyHabits]
  );

  const handleSaveReflectionToJournal = () => {
    const feelings = state.routines.weeklyReflectionFeelings.trim();
    const needs = state.routines.weeklyReflectionNeeds.trim();
    if (!feelings && !needs) return;

    addJournalEntry({
      author: state.activeParent,
      context: "Pareja/Yo",
      category: "autoevaluacion_parental",
      title: "Reflexión emocional semanal",
      description: [
        feelings ? `¿Qué sentí esta semana?: ${feelings}` : "",
        needs ? `¿Qué necesito?: ${needs}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
      parentalCalmLevel: 4,
      screenTimeCheck: false,
      tags: ["reflexion-semanal", "autocuidado"],
    });
    setSavedReflection(true);
    setTimeout(() => setSavedReflection(false), 2500);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-[#1F2A24] flex items-center gap-2">
          <Sun className="w-5 h-5 text-[#D46A4E]" />
          Rutinas Flexibles (Sin Castigo)
        </h1>
        <p className="text-xs text-[#5A665F] mt-0.5">
          Presencia y coherencia real — sin rachas punitivas ni culpa.
        </p>
      </div>

      {/* Daily Affirmation Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#3E6B5C] to-[#2F5347] text-white p-4 shadow-xs space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-white/75 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#F2CC8F]" />
            Afirmación de hoy
          </span>
          <button
            type="button"
            onClick={() =>
              setAffirmationIdx((i) => (i + 1) % DAILY_AFFIRMATIONS.length)
            }
            className="text-[11px] bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-full flex items-center gap-1 transition"
          >
            <RefreshCw className="w-3 h-3" /> Otra
          </button>
        </div>
        <p className="text-sm font-semibold leading-relaxed">
          “{DAILY_AFFIRMATIONS[affirmationIdx]}”
        </p>
      </section>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1.5 bg-[#EFECE6] p-1 rounded-2xl">
        {(
          [
            {
              id: "diaria",
              label: `Hoy (${dailyDone}/${state.routines.dailyHabits.length})`,
              icon: Sun,
            },
            {
              id: "semanal",
              label: `Semana (${weeklyDone}/${state.routines.weeklyHabits.length})`,
              icon: CalendarDays,
            },
            { id: "reflexion", label: "Reflexión", icon: HeartHandshake },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex items-center justify-center gap-1 py-2 px-1 rounded-xl text-[11px] font-semibold transition ${
              tab === id ? "bg-white text-[#1F2A24] shadow-2xs" : "text-[#5A665F]"
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: Daily Flexible Habits */}
      {tab === "diaria" && (
        <section className="space-y-3">
          <div className="bg-white rounded-2xl p-3 border border-[#E7E2DA] flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#1F2A24]">
                Ritmo diario flexible ({dailyDone} de {state.routines.dailyHabits.length})
              </p>
              <p className="text-[11px] text-[#5A665F]">
                Se reinicia automáticamente cada mañana. Lo que alcances hoy suma.
              </p>
            </div>
            <button
              type="button"
              onClick={() => resetRoutines("daily")}
              className="text-[11px] font-semibold text-[#5A665F] bg-[#FAF8F5] border border-[#E7E2DA] px-2.5 py-1.5 rounded-xl shrink-0"
            >
              Limpiar
            </button>
          </div>

          <div className="space-y-2">
            {state.routines.dailyHabits.map((habit) => (
              <button
                key={habit.id}
                type="button"
                onClick={() => toggleRoutineHabit("daily", habit.id)}
                className={`w-full text-left rounded-2xl p-3.5 border flex items-start gap-3 transition ${
                  habit.completed
                    ? "bg-[#F6FAF8] border-[#CBE0D8]"
                    : "bg-white border-[#E7E2DA]"
                }`}
              >
                {habit.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-xs font-semibold leading-snug ${
                      habit.completed
                        ? "text-[#2F5347] line-through decoration-[#3E6B5C]/40"
                        : "text-[#1F2A24]"
                    }`}
                  >
                    {habit.title}
                  </p>
                  <span className="inline-block mt-1 text-[10px] font-medium bg-[#FAF8F5] text-[#5A665F] border border-[#EFECE6] px-2 py-0.5 rounded-full">
                    {habit.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: Weekly Habits */}
      {tab === "semanal" && (
        <section className="space-y-3">
          <div className="bg-white rounded-2xl p-3 border border-[#E7E2DA] flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#1F2A24]">
                Anclas semanales ({weeklyDone} de {state.routines.weeklyHabits.length})
              </p>
              <p className="text-[11px] text-[#5A665F]">
                Incluye disfrute sin culpa, pareja, hogar y finanzas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => resetRoutines("weekly")}
              className="text-[11px] font-semibold text-[#5A665F] bg-[#FAF8F5] border border-[#E7E2DA] px-2.5 py-1.5 rounded-xl shrink-0"
            >
              Nueva semana
            </button>
          </div>

          <div className="space-y-2">
            {state.routines.weeklyHabits.map((habit) => (
              <button
                key={habit.id}
                type="button"
                onClick={() => toggleRoutineHabit("weekly", habit.id)}
                className={`w-full text-left rounded-2xl p-3.5 border flex items-start gap-3 transition ${
                  habit.completed
                    ? "bg-[#F6FAF8] border-[#CBE0D8]"
                    : "bg-white border-[#E7E2DA]"
                }`}
              >
                {habit.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-xs font-semibold leading-snug ${
                      habit.completed
                        ? "text-[#2F5347] line-through decoration-[#3E6B5C]/40"
                        : "text-[#1F2A24]"
                    }`}
                  >
                    {habit.title}
                  </p>
                  <span className="inline-block mt-1 text-[10px] font-medium bg-[#FAF8F5] text-[#5A665F] border border-[#EFECE6] px-2 py-0.5 rounded-full">
                    {habit.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: Weekly Emotional Reflection + Private Emotional Map Reference */}
      {tab === "reflexion" && (
        <div className="space-y-4">
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-3">
            <div>
              <h2 className="text-sm font-bold text-[#1F2A24]">
                Reflexión emocional de cierre semanal
              </h2>
              <p className="text-[11px] text-[#5A665F] mt-0.5">
                5 minutos cada domingo para escuchar cómo estás y ajustar sin exigirte perfección.
              </p>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#1F2A24]">
                ¿Qué sentí esta semana?
              </label>
              <textarea
                rows={3}
                value={state.routines.weeklyReflectionFeelings}
                onChange={(e) =>
                  updateWeeklyReflection({ feelings: e.target.value })
                }
                placeholder="Momentos de alegría, cansancio, frustración o conexión con Mariana y Viviana..."
                className="w-full rounded-2xl border border-[#DDD6CA] bg-[#FAF8F5] p-3 text-xs text-[#1F2A24]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#1F2A24]">
                ¿Qué necesito la próxima semana?
              </label>
              <textarea
                rows={3}
                value={state.routines.weeklyReflectionNeeds}
                onChange={(e) =>
                  updateWeeklyReflection({ needs: e.target.value })
                }
                placeholder="Un ajuste de horario, descanso, una conversación tranquila o pedir relevo..."
                className="w-full rounded-2xl border border-[#DDD6CA] bg-[#FAF8F5] p-3 text-xs text-[#1F2A24]"
              />
            </div>

            <button
              type="button"
              onClick={handleSaveReflectionToJournal}
              disabled={
                !state.routines.weeklyReflectionFeelings.trim() &&
                !state.routines.weeklyReflectionNeeds.trim()
              }
              className="w-full flex items-center justify-center gap-1.5 bg-[#3E6B5C] disabled:opacity-50 text-white text-xs font-semibold py-3 rounded-2xl"
            >
              {savedReflection ? (
                <>
                  <Check className="w-4 h-4" /> Guardada en tu Bitácora
                </>
              ) : (
                <>
                  <BookPlus className="w-4 h-4" /> Guardar reflexión en Bitácora
                </>
              )}
            </button>
          </section>

          {/* Private Emotional Map Reference (Read-only reflective card) */}
          <section className="bg-white rounded-3xl border border-[#E7E2DA] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowEmotionalMap((v) => !v)}
              className="w-full p-4 flex items-center justify-between text-left"
            >
              <div>
                <p className="text-xs font-bold text-[#1F2A24]">
                  Mapas emocionales internos (Referencia personal)
                </p>
                <p className="text-[11px] text-[#5A665F]">
                  Recordatorios personales de autocompasión y trabajo interior.
                </p>
              </div>
              {showEmotionalMap ? (
                <ChevronUp className="w-4 h-4 text-[#5A665F]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#5A665F]" />
              )}
            </button>
            {showEmotionalMap && (
              <div className="px-4 pb-4 pt-1 border-t border-[#F1EDE6]">
                <ul className="space-y-2">
                  {INTERNAL_EMOTIONAL_MAP_REFLECTION.map((item, i) => (
                    <li
                      key={i}
                      className="text-xs text-[#36423B] flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D46A4E] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
