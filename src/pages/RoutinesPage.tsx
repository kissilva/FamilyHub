import { useMemo, useState } from "react";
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
import {
  FAMILY_DAILY_ROUTINE,
  type RoutinePeriod,
} from "@/data/fenixFamilyPlay";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const routinePeriods: { id: RoutinePeriod; title: string }[] = [
  { id: "morning", title: "Mañana" },
  { id: "day", title: "Día" },
  { id: "closing", title: "Cierre" },
];

export function RoutinesPage() {
  const {
    state,
    toggleRoutineHabit,
    toggleFamilyRoutineAnchor,
    resetRoutines,
    updateWeeklyReflection,
    addJournalEntry,
  } = useFamily();

  const [tab, setTab] = useState<"diaria" | "semanal" | "reflexion">("diaria");
  const [affirmationIdx, setAffirmationIdx] = useState(() => {
    const day = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    return day % DAILY_AFFIRMATIONS.length;
  });
  const [savedReflection, setSavedReflection] = useState(false);
  const [showEmotionalMap, setShowEmotionalMap] = useState(false);

  const personalDailyHabits = state.routines.dailyHabits.filter(
    (habit) => habit.id !== "rd-4"
  );
  const dailyDone = useMemo(
    () => personalDailyHabits.filter((h) => h.completed).length,
    [personalDailyHabits]
  );
  const weeklyDone = useMemo(
    () => state.routines.weeklyHabits.filter((h) => h.completed).length,
    [state.routines.weeklyHabits]
  );

  const handleSaveReflection = () => {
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
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Sun className="w-5 h-5 text-[#C0503A]" />
          Rutinas Flexibles (Sin Culpa)
        </h1>
        <p className="text-xs text-[#536058] mt-0.5">
          Presencia y ritmo sostenible — sin rachas punitivas.
        </p>
      </div>

      {/* Affirmation */}
      <section className="rounded-3xl bg-gradient-to-br from-[#3E6B5C] to-[#2F5347] text-white p-5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#EAF2EF] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#F2CC8F]" />
            Afirmación de hoy
          </span>
          <button
            type="button"
            onClick={() =>
              setAffirmationIdx((i) => (i + 1) % DAILY_AFFIRMATIONS.length)
            }
            className="min-h-11 px-3 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Otra
          </button>
        </div>
        <p className="text-base font-semibold leading-relaxed">
          “{DAILY_AFFIRMATIONS[affirmationIdx]}”
        </p>
      </section>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1.5 bg-[#EFECE6] p-1 rounded-2xl">
        {(
          [
            {
              id: "diaria",
              label: `Hoy (${dailyDone}/${personalDailyHabits.length})`,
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
            className={`min-h-11 flex items-center justify-center gap-1.5 px-2 rounded-xl text-xs font-semibold transition ${
              tab === id ? "bg-white text-[#1F2A24] shadow-2xs" : "text-[#536058]"
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {tab === "diaria" && (
        <section className="space-y-3">
          <Card>
            <CardContent className="space-y-3">
              <div>
                <h2 className="text-sm font-bold">
                  Anclas con Mariana · del despertar a dormir
                </h2>
                <p className="mt-1 text-xs text-[#536058]">
                  No es un horario: son ideas que se adaptan al día. Puedes
                  saltar pasos, cambiar el orden y volver a empezar mañana.
                </p>
              </div>
              <p className="text-[11px] text-[#3E6B5C]">
                {FAMILY_DAILY_ROUTINE.filter((anchor) =>
                  anchor.id === "routine-morning-play"
                    ? state.routines.dailyHabits.find((habit) => habit.id === "rd-4")
                        ?.completed
                    : state.familyPlay.completedRoutineAnchorIds.includes(
                        anchor.id
                      )
                ).length}
                /{FAMILY_DAILY_ROUTINE.length} anclas marcadas hoy
              </p>
              {routinePeriods.map((period) => (
                <section
                  key={period.id}
                  className="rounded-2xl border border-[#E7E2DA] p-3"
                >
                  <h3 className="text-xs font-bold uppercase text-[#3E6B5C]">
                    {period.title}
                  </h3>
                  <div className="mt-2 space-y-2">
                    {FAMILY_DAILY_ROUTINE.filter(
                      (anchor) => anchor.period === period.id
                    ).map((anchor) => {
                      const completed =
                        anchor.id === "routine-morning-play"
                          ? (state.routines.dailyHabits.find(
                              (habit) => habit.id === "rd-4"
                            )?.completed ?? false)
                          : state.familyPlay.completedRoutineAnchorIds.includes(
                              anchor.id
                            );
                      return (
                        <article
                          key={anchor.id}
                          className={`rounded-xl border p-3 ${
                            completed
                              ? "border-[#CBE0D8] bg-[#F6FAF8]"
                              : "border-[#EFECE6] bg-white"
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <input
                              type="checkbox"
                              aria-label={`Marcar ${anchor.title}`}
                              checked={completed}
                              onChange={() =>
                                anchor.id === "routine-morning-play"
                                  ? toggleRoutineHabit("daily", "rd-4")
                                  : toggleFamilyRoutineAnchor(anchor.id)
                              }
                              className="mt-0.5 size-5 shrink-0 accent-[#3E6B5C]"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[10px] font-semibold uppercase text-[#536058]">
                                  {anchor.anchor} · {anchor.minutes} min
                                </span>
                                {anchor.potty && (
                                  <span className="rounded-full bg-[#FDF3E7] px-2 py-0.5 text-[10px] font-semibold text-[#9A4E16]">
                                    Baño respetuoso
                                  </span>
                                )}
                              </div>
                              <h4 className="mt-1 text-xs font-bold">
                                {anchor.title}
                              </h4>
                              <details className="mt-1.5">
                                <summary className="min-h-9 cursor-pointer text-[11px] font-semibold text-[#3E6B5C]">
                                  Ideas para Ella y para ti
                                </summary>
                                <p className="text-[11px] leading-relaxed">
                                  <strong>Ella:</strong> {anchor.child}
                                </p>
                                <p className="mt-1 text-[11px] leading-relaxed text-[#536058]">
                                  <strong>Tú:</strong> {anchor.adult}
                                </p>
                              </details>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </CardContent>
          </Card>

          <div className="flex items-center justify-between gap-2 bg-white rounded-2xl p-3.5 border border-[#E7E2DA]">
            <p className="text-xs text-[#536058]">
              Prácticas personales. Se reinician cada mañana; una lista flexible,
              no una medida de tu valor.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => resetRoutines("daily")}
            >
              Limpiar
            </Button>
          </div>
          <h2 className="pt-2 text-sm font-bold">Prácticas personales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {personalDailyHabits.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => toggleRoutineHabit("daily", h.id)}
                className={`min-h-14 text-left rounded-2xl p-3.5 border flex items-start gap-3 transition ${
                  h.completed
                    ? "bg-[#F6FAF8] border-[#CBE0D8]"
                    : "bg-white border-[#E7E2DA]"
                }`}
              >
                {h.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                )}
                <div>
                  <p
                    className={`text-sm font-semibold leading-snug ${
                      h.completed
                        ? "text-[#2F5347] line-through decoration-[#3E6B5C]/40"
                        : "text-[#1F2A24]"
                    }`}
                  >
                    {h.title}
                  </p>
                  <span className="text-[11px] text-[#536058]">{h.category}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {tab === "semanal" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2 bg-white rounded-2xl p-3.5 border border-[#E7E2DA]">
            <p className="text-xs text-[#536058]">
              Incluye disfrute sin culpa, pareja, hogar y presupuesto.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => resetRoutines("weekly")}
            >
              Nueva semana
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {state.routines.weeklyHabits.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => toggleRoutineHabit("weekly", h.id)}
                className={`min-h-14 text-left rounded-2xl p-3.5 border flex items-start gap-3 transition ${
                  h.completed
                    ? "bg-[#F6FAF8] border-[#CBE0D8]"
                    : "bg-white border-[#E7E2DA]"
                }`}
              >
                {h.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                )}
                <div>
                  <p
                    className={`text-sm font-semibold leading-snug ${
                      h.completed
                        ? "text-[#2F5347] line-through decoration-[#3E6B5C]/40"
                        : "text-[#1F2A24]"
                    }`}
                  >
                    {h.title}
                  </p>
                  <span className="text-[11px] text-[#536058]">{h.category}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {tab === "reflexion" && (
        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-4">
              <div>
                <h2 className="text-base font-bold">
                  Reflexión emocional semanal
                </h2>
                <p className="text-xs text-[#536058]">
                  5 minutos el domingo para escucharte y ajustar sin perfeccionismo.
                </p>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  ¿Qué sentí esta semana?
                </label>
                <textarea
                  rows={3}
                  value={state.routines.weeklyReflectionFeelings}
                  onChange={(e) =>
                    updateWeeklyReflection({ feelings: e.target.value })
                  }
                  placeholder="Alegrías, cansancio, frustración o momentos de conexión..."
                  className="w-full rounded-2xl border border-[#DDD6CA] bg-[#FAF8F5] p-3.5"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  ¿Qué necesito la próxima semana?
                </label>
                <textarea
                  rows={3}
                  value={state.routines.weeklyReflectionNeeds}
                  onChange={(e) =>
                    updateWeeklyReflection({ needs: e.target.value })
                  }
                  placeholder="Un relevo, descanso, conversación tranquila o ajuste..."
                  className="w-full rounded-2xl border border-[#DDD6CA] bg-[#FAF8F5] p-3.5"
                />
              </div>
              <Button
                type="button"
                className="w-full"
                disabled={
                  !state.routines.weeklyReflectionFeelings.trim() &&
                  !state.routines.weeklyReflectionNeeds.trim()
                }
                onClick={handleSaveReflection}
              >
                {savedReflection ? (
                  <>
                    <Check className="w-4 h-4" /> Guardada en Bitácora
                  </>
                ) : (
                  <>
                    <BookPlus className="w-4 h-4" /> Guardar reflexión en Bitácora
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <button
              type="button"
              onClick={() => setShowEmotionalMap((v) => !v)}
              className="w-full min-h-14 p-4 flex items-center justify-between text-left"
            >
              <div>
                <p className="text-sm font-bold">
                  Mapas emocionales internos (Lectura privada)
                </p>
                <p className="text-xs text-[#536058]">
                  Recordatorios personales de autocompasión y descanso sin culpa.
                </p>
              </div>
              {showEmotionalMap ? (
                <ChevronUp className="w-5 h-5 text-[#536058]" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#536058]" />
              )}
            </button>
            {showEmotionalMap && (
              <div className="px-4 pb-4 pt-2 border-t border-[#F1EDE6]">
                <ul className="space-y-2">
                  {INTERNAL_EMOTIONAL_MAP_REFLECTION.map((line, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-[#36423B] flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C0503A] mt-1.5 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
