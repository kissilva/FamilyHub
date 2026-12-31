import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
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
  ShieldCheck,
  Search,
  Scale,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { getSosProtocolCanonicalLinks } from "@/data/canonicalRegistry";
import { SOS_OPERATIONAL_DEPTH } from "@/data/operationalDepth";
import {
  DAILY_AFFIRMATIONS,
  INTERNAL_EMOTIONAL_MAP_REFLECTION,
} from "@/data/notionContent";
import {
  FAMILY_DAILY_ROUTINE,
  type RoutinePeriod,
} from "@/data/fenixFamilyPlay";
import {
  BATTLE_MATRIX,
  MASTER_ROUTINES,
  SCREEN_AND_SKILLS_GUIDE,
  SOS_PROTOCOLS,
  type SosContextTag,
} from "@/data/auditedFamilyProtocols";
import { PHYSIOLOGICAL_TOILET_POSTURE } from "@/data/curatedResources";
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

  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get("tab");
  const tab: "diaria" | "semanal" | "reflexion" | "protocolos" =
    rawTab === "semanal" ||
    rawTab === "reflexion" ||
    rawTab === "protocolos" ||
    rawTab === "diaria"
      ? rawTab
      : "diaria";
  const setTab = (
    nextTab: "diaria" | "semanal" | "reflexion" | "protocolos"
  ) => {
    setSearchParams(nextTab === "diaria" ? {} : { tab: nextTab }, {
      replace: true,
    });
  };
  const [affirmationIdx, setAffirmationIdx] = useState(() => {
    const day = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    return day % DAILY_AFFIRMATIONS.length;
  });
  const [savedReflection, setSavedReflection] = useState(false);
  const [showEmotionalMap, setShowEmotionalMap] = useState(false);
  const [sosQuery, setSosQuery] = useState("");
  const [sosFilter, setSosFilter] = useState<
    "all" | SosContextTag | "batallas"
  >("all");

  const filteredSosProtocols = useMemo(() => {
    if (sosFilter === "batallas") return [];
    const q = sosQuery.trim().toLowerCase();
    return SOS_PROTOCOLS.filter((protocol) => {
      const matchesFilter =
        sosFilter === "all" || protocol.contextTag === sosFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        protocol.title.toLowerCase().includes(q) ||
        protocol.trigger.toLowerCase().includes(q) ||
        protocol.exactScript.toLowerCase().includes(q) ||
        protocol.immediatePhysicalAction.toLowerCase().includes(q)
      );
    });
  }, [sosFilter, sosQuery]);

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
      <div className="grid grid-cols-4 gap-1.5 bg-[#EFECE6] p-1 rounded-2xl">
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
            { id: "protocolos", label: "Protocolos", icon: ShieldCheck },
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
              <details className="rounded-xl border border-[#CBE0D8] bg-[#F6FAF8] p-3">
                <summary className="min-h-10 cursor-pointer text-xs font-bold text-[#2F5347]">
                  Tip de baño: {PHYSIOLOGICAL_TOILET_POSTURE.title}
                </summary>
                <ul className="mt-2 space-y-1 text-xs text-[#36423B]">
                  {PHYSIOLOGICAL_TOILET_POSTURE.bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </details>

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

      {tab === "protocolos" && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-[#E7E2DA] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-bold">
                Protocolos familiares auditados
              </h2>
              <p className="mt-1 text-xs text-[#536058]">
                Guías prácticas y límites de seguridad; no sustituyen orientación pediátrica o veterinaria.
              </p>
            </div>
            <Link
              to="/asesor"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[#3E6B5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2F5347]"
            >
              Consultar al Asesor
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {MASTER_ROUTINES.map((routine) => (
              <article
                key={routine.id}
                className="rounded-2xl border border-[#E7E2DA] bg-white p-4"
              >
                <h3 className="text-sm font-bold">{routine.title}</h3>
                <p className="mt-1 text-xs text-[#536058]">
                  {routine.targetContext}
                </p>
                <p className="mt-3 rounded-xl bg-[#F6FAF8] p-3 text-xs leading-relaxed text-[#2F5347]">
                  <strong>Regla de oro:</strong> {routine.goldenRule}
                </p>
                <ol className="mt-3 space-y-3">
                  {routine.steps.map((step) => (
                    <li key={step.order} className="text-xs leading-relaxed">
                      <p className="font-semibold">
                        {step.order}. {step.timeOrCue}
                      </p>
                      <p className="text-[#36423B]">{step.action}</p>
                      <p className="mt-1 text-[#536058]">
                        <strong>Seguridad:</strong> {step.safetyOrBoundaryNote}
                      </p>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-[10px] text-[#536058]">
                  Fuente: {routine.source}
                </p>
              </article>
            ))}
          </div>

          <div>
            <div className="mb-3 space-y-2.5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-sm font-bold">
                  Protocolos SOS (accionables en 15 s · {SOS_PROTOCOLS.length})
                </h2>
                <div className="relative sm:w-64">
                  <Search className="w-4 h-4 text-[#536058] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={sosQuery}
                    onChange={(e) => setSosQuery(e.target.value)}
                    placeholder="Buscar: golpes, pólvora, sueño..."
                    aria-label="Buscar protocolo SOS"
                    className="w-full min-h-11 rounded-xl border border-[#E7E2DA] bg-white pl-9 pr-3 text-sm"
                  />
                </div>
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {(
                  [
                    { id: "all", label: "Todos" },
                    { id: "crisis_golpes", label: "Crisis/Golpes" },
                    { id: "calle_salidas", label: "Calle/Salidas" },
                    { id: "fiestas_dic", label: "Fiestas Dic" },
                    { id: "sueno", label: "Sueño" },
                    { id: "rutina_comida", label: "Comida/Transiciones" },
                    { id: "batallas", label: "Batallas" },
                  ] as const
                ).map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setSosFilter(chip.id)}
                    className={`min-h-11 shrink-0 rounded-xl px-3 text-xs font-semibold border transition ${
                      sosFilter === chip.id
                        ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                        : "bg-white text-[#536058] border-[#E7E2DA] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Matriz de Batallas: visible en Todos o Batallas */}
            {(sosFilter === "all" || sosFilter === "batallas") && (
              <div className="mb-4 rounded-2xl border border-[#E7E2DA] bg-white p-4 space-y-3">
                <div className="flex items-start gap-2.5">
                  <Scale className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2A24]">
                      Matriz de Batallas: Necesarias vs. Innecesarias
                    </h3>
                    <p className="mt-1 rounded-xl bg-[#EAF2EF] px-3 py-2 text-xs font-semibold text-[#2F5347]">
                      Regla de 3 segundos: {BATTLE_MATRIX.quickRule3Seconds}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-[#F0C2B5] bg-[#FFF6F4] p-3.5 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#8E2A17]">
                      NO negociables (límite firme sin ceder)
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#36423B]">
                      {BATTLE_MATRIX.nonNegotiables.map((item) => (
                        <li key={item.id}>
                          <strong>{item.title}:</strong> {item.detail}{" "}
                          <span className="text-[10px] text-[#6D7871]">
                            ({item.source})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#CBE0D8] bg-[#F6FAF8] p-3.5 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#2F5347]">
                      INNECESARIAS (soltar o dar 2 opciones)
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#36423B]">
                      {BATTLE_MATRIX.unnecessaryBattles.map((item) => (
                        <li key={item.id}>
                          <strong>{item.title}:</strong> {item.detail}{" "}
                          <span className="text-[10px] text-[#6D7871]">
                            ({item.source})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {sosFilter !== "batallas" && (
              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {filteredSosProtocols.length === 0 ? (
                  <p className="col-span-full rounded-2xl border border-[#E7E2DA] bg-white p-4 text-xs text-[#536058]">
                    Sin protocolos que coincidan con “{sosQuery}”. Prueba con otra palabra o selecciona “Todos”.
                  </p>
                ) : (
                  filteredSosProtocols.map((protocol) => {
                    const canonical = getSosProtocolCanonicalLinks(protocol.id);
                    const depth = SOS_OPERATIONAL_DEPTH[protocol.id];
                    return (
                      <details
                        key={protocol.id}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4"
                      >
                        <summary className="min-h-11 cursor-pointer text-sm font-semibold">
                          {protocol.title}
                        </summary>
                        <div className="mt-2 space-y-2 text-xs leading-relaxed text-[var(--text-primary)]">
                          <p><strong>Disparador:</strong> {protocol.trigger}</p>
                          <p>
                            <strong>Acción inmediata:</strong>{" "}
                            {protocol.immediatePhysicalAction}
                          </p>
                          <p className="rounded-xl bg-[var(--surface-tint-sage)] p-2.5 text-[var(--text-primary)]">
                            <strong>Guion exacto (15s):</strong> {protocol.exactScript}
                          </p>
                          {depth && (
                            <>
                              <p className="rounded-xl bg-[var(--status-danger-soft)] p-2.5 text-[var(--status-danger)]">
                                <strong>Qué NO decir/hacer:</strong> {depth.whatNotToSayOrDo}
                              </p>
                              <p>
                                <strong>Paso de regulación:</strong> {depth.regulationStep}
                              </p>
                              <p className="rounded-xl bg-[var(--surface-soft)] p-2.5">
                                <strong>Cierre reparador:</strong> {depth.reparativeClosing}
                              </p>
                            </>
                          )}
                          <p><strong>Plan B:</strong> {protocol.planB}</p>
                          <p>
                            <strong>Prevención:</strong>{" "}
                            {protocol.preventionForTomorrow}
                          </p>
                          {canonical && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {canonical.module && (
                                <Link
                                  to="/academia"
                                  className="inline-flex items-center rounded-full bg-[var(--surface-tint-sage)] px-2.5 py-1 text-[11px] font-semibold text-[var(--brand-primary)] hover:underline"
                                >
                                  Práctica Academia: {canonical.module.title}
                                </Link>
                              )}
                              <Link
                                to="/manual"
                                className="inline-flex items-center rounded-full bg-[var(--surface-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--fh-coffee)] hover:underline"
                              >
                                Referencia Manual ({canonical.link.manualSectionSlug})
                              </Link>
                              {canonical.resource && (
                                <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-[10px] text-[var(--text-secondary)]">
                                  Respaldo: {canonical.resource.title}
                                </span>
                              )}
                            </div>
                          )}
                          <p className="text-[10px] text-[var(--text-secondary)]">
                            Fuente: {protocol.source}
                          </p>
                        </div>
                      </details>
                    );
                  })
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {SCREEN_AND_SKILLS_GUIDE.screenRules.map((rule) => (
              <article
                key={rule.ageRange}
                className="rounded-2xl border border-[#E7E2DA] bg-white p-4"
              >
                <h3 className="text-sm font-bold">
                  Pantallas · {rule.ageRange}
                </h3>
                <p className="mt-1 text-xs">
                  <strong>Límite diario:</strong> {rule.dailyLimit}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#536058]">
                  {rule.allowedUse}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#536058]">
                  {rule.hardNoRules.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
            {SCREEN_AND_SKILLS_GUIDE.skillsByStage.map((stage) => (
              <article
                key={stage.ageRange}
                className="rounded-2xl border border-[#E7E2DA] bg-white p-4"
              >
                <h3 className="text-sm font-bold">
                  Habilidades · {stage.ageRange}
                </h3>
                <p className="mt-2 text-xs font-semibold">Enfoques</p>
                <ul className="list-disc space-y-1 pl-4 text-xs text-[#536058]">
                  {stage.focusAreas.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className="mt-2 text-xs font-semibold">Tareas en casa</p>
                <ul className="list-disc space-y-1 pl-4 text-xs text-[#536058]">
                  {stage.realisticHomeTasks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-2 text-xs font-semibold">Consultar si observas</p>
                <ul className="list-disc space-y-1 pl-4 text-xs text-[#536058]">
                  {stage.redFlagsToConsult.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-2 text-[10px] text-[#536058]">
                  Fuente: {stage.source}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
