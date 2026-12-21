import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Compass,
  Layers,
  Music,
  Sparkles,
  BookMarked,
  BookOpen,
  Film,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Plus,
  ShieldCheck,
  Database,
  ListChecks,
  Baby,
} from "lucide-react";
import { RutaHijosSection } from "@/components/RutaHijosSection";
import { useFamily } from "@/context/FamilyContext";
import { calculateExactAge } from "@/lib/age";
import {
  EVIDENCE_GUIDES,
  LIFE_STAGE_PLANS,
  PRACTICAL_ACTIVITIES,
} from "@/data/familySystemContent";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ANIMAL_MOVEMENT_WEEK,
  DEVELOPMENT_GROUPS,
  FAMILY_PLAY_SAFETY,
  FAMILY_PLAY_SOURCES,
  FAMILY_PLAY_WEEK,
  WEEKDAYS,
  currentFamilyWeekday,
} from "@/data/fenixFamilyPlay";
import {
  PRACTICAL_SKILL_PLANS,
  PURPOSEFUL_PLAY_BANK,
  type PlayArea,
} from "@/data/skillPlaybooks";

type PlanTab =
  | "etapas"
  | "mariana"
  | "ruta_hijos"
  | "actividades"
  | "guias"
  | "lecturas"
  | "habilidades";
type PlayAreaFilter = "ALL" | PlayArea;

const PLAY_AREA_OPTIONS = [
  { id: "lenguaje_vocabulario", label: "Lenguaje y vocabulario" },
  { id: "motricidad_fina", label: "Motricidad fina" },
  { id: "regulacion_emocional", label: "Regulación emocional" },
  { id: "juego_autonomo", label: "Juego autónomo" },
] as const satisfies readonly { id: PlayArea; label: string }[];

function WeekdaySelector({
  selectedDay,
  onSelect,
}: {
  selectedDay: number;
  onSelect: (day: number) => void;
}) {
  return (
    <div className="flex gap-1 overflow-x-auto rounded-2xl bg-[#EFECE6] p-1">
      {WEEKDAYS.map((day, index) => (
        <button
          key={day}
          type="button"
          aria-pressed={selectedDay === index}
          onClick={() => onSelect(index)}
          className={`min-h-11 min-w-11 flex-1 rounded-xl px-2 text-[10px] font-semibold ${
            selectedDay === index
              ? "bg-white text-[#1F2A24] shadow-2xs"
              : "text-[#536058]"
          }`}
        >
          {day.slice(0, 3)}
        </button>
      ))}
    </div>
  );
}

export function PlanPage() {
  const {
    state,
    federatedReadingItems,
    federatedReadingSource,
    updateMarianaStimulation,
    incrementMarianaStory,
    addMarianaStory,
    toggleFamilyPlayBlock,
    toggleSkillPlaybookCheck,
    updateDevelopmentObservation,
  } = useFamily();

  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get("tab");
  const activeTab: PlanTab =
    rawTab === "etapas" ||
    rawTab === "mariana" ||
    rawTab === "ruta_hijos" ||
    rawTab === "actividades" ||
    rawTab === "guias" ||
    rawTab === "lecturas" ||
    rawTab === "habilidades"
      ? rawTab
      : "etapas";
  const setActiveTab = (nextTab: PlanTab) => {
    setSearchParams(nextTab === "etapas" ? {} : { tab: nextTab }, {
      replace: true,
    });
  };
  const [newStory, setNewStory] = useState("");
  const [expandedGuideId, setExpandedGuideId] = useState<string | null>(
    EVIDENCE_GUIDES[0]?.id ?? null
  );
  const [readingFilter, setReadingFilter] = useState<"ALL" | "book" | "movie">(
    "ALL"
  );
  const [selectedWeekday, setSelectedWeekday] = useState(currentFamilyWeekday);
  const [playAreaFilter, setPlayAreaFilter] = useState<PlayAreaFilter>("ALL");
  const playbookItems = [...PRACTICAL_SKILL_PLANS, ...PURPOSEFUL_PLAY_BANK];
  const completedPlaybookItems = playbookItems.filter(
    (item) => state.familyPlay.skillPlaybookChecks[item.id]
  ).length;

  const mariana = state.children.find((c) => c.id === "child-mariana");
  const marianaAge = useMemo(
    () => calculateExactAge(mariana?.birthDate || "2025-01-29"),
    [mariana?.birthDate]
  );

  const currentStageId = useMemo(() => {
    return (
      LIFE_STAGE_PLANS.find(
        (s) =>
          marianaAge.totalMonths >= s.minMonths &&
          marianaAge.totalMonths <= s.maxMonths
      )?.id ?? "stage-12-24m"
    );
  }, [marianaAge.totalMonths]);

  const [selectedStageId, setSelectedStageId] = useState(currentStageId);
  const activeStage =
    LIFE_STAGE_PLANS.find((s) => s.id === selectedStageId) ??
    LIFE_STAGE_PLANS[1];

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#3E6B5C]" />
              Crianza, Mariana y Lecturas
            </h1>
            <p className="text-xs text-[#536058] mt-0.5">
              Etapas 0–18 años, Espacio de Mariana, guías offline y vista federada con Mastery Hub.
            </p>
          </div>
          <Link
            to="/rutinas?tab=protocolos"
            className="min-h-11 px-3.5 rounded-2xl bg-[#FFF6F4] border border-[#F0C2B5] text-xs font-semibold text-[#8E2A17] flex items-center gap-1.5 shrink-0"
          >
            <ShieldCheck className="w-4 h-4" /> Protocolos SOS y Batallas
          </Link>
        </div>
      </div>

      {/* Inner Tabs */}
      <div className="flex gap-1.5 overflow-x-auto bg-[#EFECE6] p-1 rounded-2xl">
        {(
          [
            { id: "etapas", label: "Etapas", icon: Layers },
            { id: "mariana", label: "Mariana", icon: Music },
            { id: "ruta_hijos", label: "Ruta Hijos", icon: Baby },
            { id: "actividades", label: "Activ.", icon: Sparkles },
            { id: "guias", label: "Guías", icon: BookMarked },
            { id: "lecturas", label: "Lecturas", icon: BookOpen },
            { id: "habilidades", label: "Habilidades y Juegos", icon: ListChecks },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`min-h-12 min-w-[74px] flex-1 flex flex-col items-center justify-center gap-0.5 px-2 rounded-xl text-[10px] font-semibold transition shrink-0 ${
              activeTab === id
                ? "bg-white text-[#1F2A24] shadow-2xs"
                : "text-[#536058]"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {activeTab === "ruta_hijos" && <RutaHijosSection />}

      {activeTab === "etapas" && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {LIFE_STAGE_PLANS.map((stage) => (
              <Button
                key={stage.id}
                type="button"
                size="sm"
                variant={stage.id === activeStage.id ? "default" : "outline"}
                onClick={() => setSelectedStageId(stage.id)}
              >
                {stage.ageRange.split("(")[0].trim()}
                {stage.id === currentStageId ? " · HOY" : ""}
              </Button>
            ))}
          </div>

          <Card>
            <CardContent className="space-y-4">
              <div>
                <Badge>{activeStage.ageRange}</Badge>
                <h2 className="text-base font-bold mt-2">{activeStage.title}</h2>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase text-[#536058]">
                  Qué esperar
                </h3>
                {activeStage.whatToExpect.map((w, i) => (
                  <p key={i} className="text-xs text-[#36423B]">
                    • {w}
                  </p>
                ))}
              </div>
              <div className="space-y-1.5 pt-2 border-t border-[#F1EDE6]">
                <h3 className="text-xs font-bold uppercase text-[#3E6B5C]">
                  Habilidades y educación financiera
                </h3>
                {activeStage.skillsToBuild.map((s, i) => (
                  <p key={i} className="text-xs text-[#1F2A24]">
                    ✓ {s}
                  </p>
                ))}
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] p-3.5 border border-[#EFECE6]">
                <p className="text-[11px] font-bold uppercase">
                  Foco para Andrés y Viviana
                </p>
                <p className="text-xs text-[#36423B] mt-1">
                  {activeStage.parentFocus}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "mariana" && (
        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Badge variant="amber">Mariana · {marianaAge.formattedShort}</Badge>
                  <h2 className="text-base font-bold mt-1">
                    Espacio de Estimulación y Lectura
                  </h2>
                </div>
                <span className="text-2xl">🌻</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#536058] mb-1">
                  Categoría activa (ciclo 2 semanas)
                </label>
                <input
                  type="text"
                  value={state.marianaStimulation.currentCategory}
                  onChange={(e) =>
                    updateMarianaStimulation({ currentCategory: e.target.value })
                  }
                  className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5"
                />
              </div>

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
                    desc: "Playlist música clásica baby + sonidos de naturaleza.",
                    checked: state.marianaStimulation.expresoLeoDoneToday,
                  },
                  {
                    key: "leoConLeoDoneToday",
                    title: "Leo con Leo — Lectura dramatizada / títere",
                    desc: "Álbum 365 historias + smart pen (realidad aumentada desde los 2 años).",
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
                  className={`w-full min-h-14 text-left p-3.5 rounded-2xl border flex items-start gap-3 ${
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
                    <p className="text-xs font-bold">{item.title}</p>
                    <p className="text-[11px] text-[#536058]">{item.desc}</p>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3">
              <div>
                <Badge variant="amber">Juego en familia · 7–8 min</Badge>
                <h2 className="mt-2 text-base font-bold">Animal Movement</h2>
                <p className="mt-1 text-xs text-[#536058]">
                  Ella juega e imita a su ritmo; tú haces movilidad suave. Elige
                  cualquier día, sin obligación de seguir el calendario.
                </p>
              </div>
              <WeekdaySelector
                selectedDay={selectedWeekday}
                onSelect={setSelectedWeekday}
              />
              {(() => {
                const day = ANIMAL_MOVEMENT_WEEK[selectedWeekday];
                return (
                  <>
                    <div className="rounded-2xl bg-[#F6FAF8] p-3.5">
                      <p className="text-[11px] font-semibold uppercase text-[#3E6B5C]">
                        {WEEKDAYS[selectedWeekday]} · {day.minutes} min
                      </p>
                      <h3 className="mt-1 text-sm font-bold">{day.title}</h3>
                      <p className="text-xs text-[#536058]">{day.intention}</p>
                    </div>
                    <div className="space-y-2.5">
                      {day.moves.map((move, index) => (
                        <article
                          key={move.name}
                          className="rounded-2xl border border-[#E7E2DA] p-3.5"
                        >
                          <h4 className="text-sm font-bold">
                            {index + 1}. {move.name}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed">
                            <strong>Ella:</strong> {move.child}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#536058]">
                            <strong>Tú:</strong> {move.adult}
                          </p>
                          <details className="mt-2 rounded-xl bg-[#FAF8F5] p-2.5 text-xs">
                            <summary className="min-h-9 cursor-pointer font-semibold text-[#3E6B5C]">
                              Guía técnica
                            </summary>
                            <ol className="mt-2 list-inside list-decimal space-y-1.5 text-[#536058]">
                              <li>Empieza con apoyo cómodo, sin tensión.</li>
                              <li>{move.adult}</li>
                              <li>Muévete con fluidez, sin dolor y respirando.</li>
                              <li>Progresa gradualmente, manteniendo el juego.</li>
                            </ol>
                          </details>
                        </article>
                      ))}
                    </div>
                    <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-[#CBE0D8] bg-[#F6FAF8] px-3.5">
                      <input
                        type="checkbox"
                        checked={state.familyPlay.animalMovementDone}
                        onChange={() => toggleFamilyPlayBlock("animalMovement")}
                        className="size-5 accent-[#3E6B5C]"
                      />
                      <span className="text-xs font-semibold">
                        Lo compartimos hoy (sin rachas ni presión)
                      </span>
                    </label>
                  </>
                );
              })()}
              <details className="rounded-2xl border border-[#E7E2DA] p-3.5">
                <summary className="min-h-10 cursor-pointer text-xs font-bold">
                  Reglas de seguridad
                </summary>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs text-[#536058]">
                  {FAMILY_PLAY_SAFETY.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </details>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3">
              <div>
                <Badge variant="neutral">Registro amable · sin diagnóstico</Badge>
                <h2 className="mt-2 text-base font-bold">
                  Oportunidades de desarrollo
                </h2>
                <p className="mt-1 text-xs text-[#536058]">
                  Son cosas que pueden aparecer jugando, no una prueba. Cada
                  niña avanza a su ritmo; si algo preocupa, consúltalo con su
                  pediatra.
                </p>
              </div>
              <details>
                <summary className="min-h-11 cursor-pointer text-xs font-semibold text-[#3E6B5C]">
                  Ver y guardar observaciones ({DEVELOPMENT_GROUPS.reduce(
                    (total, group) => total + group.items.length,
                    0
                  )})
                </summary>
                <div className="mt-3 space-y-3">
                  {DEVELOPMENT_GROUPS.map((group) => (
                    <section
                      key={group.id}
                      className="rounded-2xl border border-[#E7E2DA] p-3"
                    >
                      <h3 className="text-xs font-bold">{group.name}</h3>
                      <div className="mt-2 space-y-2">
                        {group.items.map((item) => {
                          const saved =
                            state.familyPlay.developmentObservations[item.id];
                          return (
                            <DevelopmentObservationEditor
                              key={item.id}
                              itemId={item.id}
                              label={item.label}
                              note={item.note}
                              savedStatus={saved?.status ?? "not_tried"}
                              savedNotes={saved?.notes ?? ""}
                              onSave={updateDevelopmentObservation}
                            />
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              </details>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3">
              <h3 className="text-xs font-bold uppercase text-[#3E6B5C]">
                Cuentos favoritos (Leo con Leo)
              </h3>
              {state.marianaStimulation.stories.map((story) => (
                <div
                  key={story.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#FAF8F5] border border-[#EFECE6]"
                >
                  <div>
                    <p className="text-sm font-bold">{story.title}</p>
                    <p className="text-xs text-[#536058]">
                      Leído {story.readCount} veces
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => incrementMarianaStory(story.id)}
                  >
                    +1 leída
                  </Button>
                </div>
              ))}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newStory.trim()) return;
                  addMarianaStory(newStory);
                  setNewStory("");
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={newStory}
                  onChange={(e) => setNewStory(e.target.value)}
                  placeholder="Agregar cuento..."
                  className="flex-1 min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5"
                />
                <Button type="submit" size="sm">
                  <Plus className="w-4 h-4" /> Añadir
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "actividades" && (
        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-3">
              <div>
                <Badge variant="amber">12–20 min · flexible</Badge>
                <h2 className="mt-2 text-base font-bold">
                  Juego complementario de hoy
                </h2>
                <p className="mt-1 text-xs text-[#536058]">
                  Elige un día como inspiración. No reemplaza el juego libre y
                  puedes acortarlo o saltarlo.
                </p>
              </div>
              <WeekdaySelector
                selectedDay={selectedWeekday}
                onSelect={setSelectedWeekday}
              />
              {(() => {
                const day = FAMILY_PLAY_WEEK[selectedWeekday];
                return (
                  <>
                    <div className="rounded-2xl bg-[#F6FAF8] p-3.5">
                      <p className="text-[11px] font-semibold uppercase text-[#3E6B5C]">
                        {WEEKDAYS[selectedWeekday]}
                      </p>
                      <h3 className="mt-1 text-sm font-bold">{day.title}</h3>
                      <p className="text-xs text-[#536058]">{day.intention}</p>
                    </div>
                    {day.activities.map((activity) => (
                      <article
                        key={activity.id}
                        className="rounded-2xl border border-[#E7E2DA] p-3.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold">{activity.title}</h3>
                          <Badge variant="neutral">
                            {activity.minutes} min
                          </Badge>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed">
                          <strong>Ella:</strong> {activity.child}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#536058]">
                          <strong>Tú:</strong> {activity.adult}
                        </p>
                        {activity.dogs && (
                          <p className="mt-1 text-xs leading-relaxed text-[#536058]">
                            <strong>Con perras:</strong> {activity.dogs}
                          </p>
                        )}
                      </article>
                    ))}
                    <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-[#CBE0D8] bg-[#F6FAF8] px-3.5">
                      <input
                        type="checkbox"
                        checked={state.familyPlay.complementaryGameDone}
                        onChange={() =>
                          toggleFamilyPlayBlock("complementaryGame")
                        }
                        className="size-5 accent-[#3E6B5C]"
                      />
                      <span className="text-xs font-semibold">
                        Compartimos un rato hoy
                      </span>
                    </label>
                  </>
                );
              })()}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {PRACTICAL_ACTIVITIES.map((act) => (
              <Card key={act.id}>
                <CardContent className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="amber">{act.bestMoment}</Badge>
                    <Badge variant="neutral">{act.durationLabel}</Badge>
                  </div>
                  <h3 className="text-sm font-bold">{act.title}</h3>
                  <p className="text-xs text-[#536058]">{act.objective}</p>
                  <ol className="space-y-1 text-xs text-[#36423B]">
                    {act.steps.map((step, index) => (
                      <li key={index}>
                        <strong>{index + 1}.</strong> {step}
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardContent className="space-y-2">
              <h3 className="text-xs font-bold">Referencias</h3>
              <div className="flex flex-wrap gap-x-3 gap-y-2">
                {FAMILY_PLAY_SOURCES.map((source) => (
                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#3E6B5C] underline"
                  >
                    {source.label}
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "guias" && (
        <div className="space-y-2.5">
          {EVIDENCE_GUIDES.map((g) => {
            const open = expandedGuideId === g.id;
            return (
              <Card key={g.id}>
                <button
                  type="button"
                  onClick={() => setExpandedGuideId(open ? null : g.id)}
                  className="w-full min-h-14 p-4 text-left flex items-start justify-between gap-2"
                >
                  <div>
                    <div className="flex flex-wrap gap-1 mb-1">
                      {g.sources.map((s) => (
                        <Badge key={s}>{s}</Badge>
                      ))}
                    </div>
                    <h3 className="text-sm font-bold">{g.title}</h3>
                    <p className="text-xs text-[#536058]">{g.subtitle}</p>
                  </div>
                  {open ? (
                    <ChevronUp className="w-5 h-5 shrink-0 text-[#536058]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 shrink-0 text-[#536058]" />
                  )}
                </button>
                {open && (
                  <div className="px-4 pb-4 pt-2 border-t border-[#F1EDE6] space-y-2.5 text-xs">
                    {g.keyPrinciples.map((kp, i) => (
                      <p key={i}>• {kp}</p>
                    ))}
                    {g.practicalProtocol.map((st, i) => (
                      <p key={i} className="text-[#2F5347]">
                        <strong>{i + 1}.</strong> {st}
                      </p>
                    ))}
                    {g.colombiaContext && (
                      <div className="rounded-2xl bg-[#FFF6F4] border border-[#F3D1C9] p-3 text-[#6E2B1F] flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-[#C0503A] shrink-0 mt-0.5" />
                        <p>{g.colombiaContext}</p>
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* TAB 5: Lecturas y Películas en Familia (Solo lectura federada -> mastery.parenting_reading_view) */}
      {activeTab === "lecturas" && (
        <div className="space-y-3">
          <Card className="bg-[#F6FAF8] border-[#CBE0D8]">
            <CardContent className="flex items-center justify-between gap-3 py-3.5">
              <div className="flex items-center gap-2.5">
                <Database className="w-4 h-4 text-[#3E6B5C] shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[#2F5347]">
                    Vista solo lectura · Crianza federada
                  </p>
                  <p className="text-[11px] text-[#536058]">
                    {federatedReadingSource === "mastery"
                      ? "Conectado en vivo a mastery.parenting_reading_view (Mastery Hub)."
                      : "Respaldo offline (se sincroniza en solo lectura desde mastery.parenting_reading_view al iniciar sesión)."}
                  </p>
                </div>
              </div>
              <Badge>
                {federatedReadingSource === "mastery" ? "Mastery Hub" : "Offline"}
              </Badge>
            </CardContent>
          </Card>

          <div className="flex gap-2">
            {(
              [
                { id: "ALL", label: `Todo (${federatedReadingItems.length})` },
                { id: "book", label: "Libros" },
                { id: "movie", label: "Películas" },
              ] as const
            ).map((f) => (
              <Button
                key={f.id}
                type="button"
                size="sm"
                variant={readingFilter === f.id ? "default" : "outline"}
                onClick={() => setReadingFilter(f.id)}
              >
                {f.label}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {federatedReadingItems
              .filter((it) =>
                readingFilter === "ALL" ? true : it.kind === readingFilter
              )
              .map((item) => (
                <Card key={item.id}>
                  <CardContent className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#3E6B5C] flex items-center gap-1">
                        {item.kind === "movie" ? (
                          <Film className="w-3.5 h-3.5" />
                        ) : (
                          <BookOpen className="w-3.5 h-3.5" />
                        )}
                        {item.stageOrCategory}
                      </span>
                      <Badge
                        variant={
                          item.status === "completado"
                            ? "default"
                            : item.status === "en_curso"
                              ? "amber"
                              : "neutral"
                        }
                      >
                        {item.status === "completado"
                          ? "Leído/Visto"
                          : item.status === "en_curso"
                            ? "En curso"
                            : "Por explorar"}
                      </Badge>
                    </div>
                    <h3 className="text-sm font-bold">{item.title}</h3>
                    {item.authorOrDirector && (
                      <p className="text-xs text-[#536058]">
                        {item.authorOrDirector}
                      </p>
                    )}
                    {item.discussionPrompt && (
                      <p className="text-xs text-[#2F5347] bg-[#EAF2EF]/60 p-2 rounded-xl mt-1">
                        {item.discussionPrompt}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      )}

      {activeTab === "habilidades" && (
        <div className="space-y-4">
          <Card className="bg-[#F6FAF8] border-[#CBE0D8]">
            <CardContent className="flex items-center justify-between gap-3 py-3.5">
              <div>
                <h2 className="text-sm font-bold text-[#2F5347]">
                  Habilidades y Juegos · 18–36 meses
                </h2>
                <p className="mt-1 text-[11px] text-[#536058]">
                  Contenido incluido en la app; funciona sin conexión.
                </p>
              </div>
              <Badge>
                {completedPlaybookItems}/{playbookItems.length} practicados
              </Badge>
            </CardContent>
          </Card>

          <section className="space-y-3">
            <h2 className="text-base font-bold">Habilidades prácticas</h2>
            {PRACTICAL_SKILL_PLANS.map((plan) => (
              <Card key={plan.id}>
                <CardContent className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Badge variant="neutral">{plan.ageWindow}</Badge>
                      <h3 className="mt-1 text-sm font-bold">{plan.title}</h3>
                    </div>
                    <label className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 text-xs font-semibold">
                      <input
                        type="checkbox"
                        checked={state.familyPlay.skillPlaybookChecks[plan.id] === true}
                        onChange={() => toggleSkillPlaybookCheck(plan.id)}
                        className="size-5 accent-[#3E6B5C]"
                      />
                      Practicada
                    </label>
                  </div>
                  <details className="rounded-xl bg-[#FAF8F5] p-3">
                    <summary className="min-h-10 cursor-pointer text-xs font-semibold">
                      Ver señales de preparación y pasos
                    </summary>
                    <div className="space-y-2 pt-2 text-xs">
                      <div>
                        <p className="font-bold">Señales de preparación</p>
                        <ul className="list-disc space-y-1 pl-5 text-[#536058]">
                          {plan.readinessCues.map((cue) => <li key={cue}>{cue}</li>)}
                        </ul>
                      </div>
                      <ol className="list-decimal space-y-1 pl-5">
                        {plan.stepsToTeach.map((step) => <li key={step}>{step}</li>)}
                      </ol>
                      <p><strong>Práctica de 5 min:</strong> {plan.dailyPractice5Min}</p>
                      <p className="text-[#6E2B1F]">
                        <strong>Evitar:</strong> {plan.commonMistakeToAvoid}
                      </p>
                      <p className="text-[11px] text-[#536058]">Fuente: {plan.source}</p>
                    </div>
                  </details>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="space-y-3">
            <div>
              <h2 className="text-base font-bold">Juegos con propósito</h2>
              <p className="text-xs text-[#536058]">
                Filtra las propuestas por área; materiales de casa y sin conexión.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "ALL", label: "Todas las áreas" },
                  ...PLAY_AREA_OPTIONS,
                ] as const
              ).map((filter) => (
                <Button
                  key={filter.id}
                  type="button"
                  size="sm"
                  variant={playAreaFilter === filter.id ? "default" : "outline"}
                  aria-pressed={playAreaFilter === filter.id}
                  onClick={() => setPlayAreaFilter(filter.id)}
                >
                  {filter.label}
                </Button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {PURPOSEFUL_PLAY_BANK
                .filter((game) => playAreaFilter === "ALL" || game.area === playAreaFilter)
                .map((game) => (
                  <Card key={game.id}>
                    <CardContent className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Badge>
                            {PLAY_AREA_OPTIONS.find((area) => area.id === game.area)?.label}
                          </Badge>
                          <h3 className="mt-1 text-sm font-bold">{game.title}</h3>
                        </div>
                        <Badge variant="neutral">{game.durationMin} min</Badge>
                      </div>
                      <p className="text-xs"><strong>Materiales:</strong> {game.materialsAtHome.join(", ")}</p>
                      <ol className="list-decimal space-y-1 pl-5 text-xs text-[#36423B]">
                        {game.howToPlay.map((step) => <li key={step}>{step}</li>)}
                      </ol>
                      <p className="text-xs text-[#2F5347]">
                        <strong>Desarrolla:</strong> {game.skillDeveloped}
                      </p>
                      <p className="text-[11px] text-[#536058]">Fuente: {game.source}</p>
                      <label className="flex min-h-11 cursor-pointer items-center gap-2 border-t border-[#EFECE6] pt-2 text-xs font-semibold">
                        <input
                          type="checkbox"
                          checked={state.familyPlay.skillPlaybookChecks[game.id] === true}
                          onChange={() => toggleSkillPlaybookCheck(game.id)}
                          className="size-5 accent-[#3E6B5C]"
                        />
                        Juego practicado
                      </label>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function DevelopmentObservationEditor({
  itemId,
  label,
  note,
  savedStatus,
  savedNotes,
  onSave,
}: {
  itemId: string;
  label: string;
  note?: string;
  savedStatus: "not_tried" | "practicing" | "observed";
  savedNotes: string;
  onSave: (
    itemId: string,
    observation: { status: "not_tried" | "practicing" | "observed"; notes: string }
  ) => void;
}) {
  const [status, setStatus] = useState(savedStatus);
  const [notes, setNotes] = useState(savedNotes);

  return (
    <details className="rounded-xl bg-[#FAF8F5] p-3">
      <summary className="min-h-10 cursor-pointer text-xs font-semibold">
        {label}
      </summary>
      {note && <p className="mb-2 text-[11px] text-[#536058]">{note}</p>}
      <label className="block text-[11px] font-semibold">
        Estado
        <select
          value={status}
          onChange={(event) => {
            const value = event.currentTarget.value;
            if (
              value === "not_tried" ||
              value === "practicing" ||
              value === "observed"
            ) {
              setStatus(value);
            }
          }}
          className="mt-1 min-h-11 w-full rounded-xl border border-[#DDD6CA] bg-white px-3"
        >
          <option value="not_tried">Aún no</option>
          <option value="practicing">En práctica</option>
          <option value="observed">Observado</option>
        </select>
      </label>
      <label className="mt-2 block text-[11px] font-semibold">
        Nota opcional
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          maxLength={500}
          rows={2}
          className="mt-1 w-full rounded-xl border border-[#DDD6CA] bg-white p-2.5"
          placeholder="Contexto de una observación espontánea"
        />
      </label>
      <Button
        type="button"
        size="sm"
        className="mt-2"
        onClick={() => onSave(itemId, { status, notes })}
      >
        Guardar nota
      </Button>
    </details>
  );
}
