import { useMemo, useState } from "react";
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
} from "lucide-react";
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

type PlanTab = "etapas" | "mariana" | "actividades" | "guias" | "lecturas";

export function PlanPage() {
  const {
    state,
    federatedReadingItems,
    federatedReadingSource,
    updateMarianaStimulation,
    incrementMarianaStory,
    addMarianaStory,
  } = useFamily();

  const [activeTab, setActiveTab] = useState<PlanTab>("etapas");
  const [newStory, setNewStory] = useState("");
  const [expandedGuideId, setExpandedGuideId] = useState<string | null>(
    EVIDENCE_GUIDES[0]?.id ?? null
  );
  const [readingFilter, setReadingFilter] = useState<"ALL" | "book" | "movie">(
    "ALL"
  );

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
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Compass className="w-5 h-5 text-[#3E6B5C]" />
          Crianza, Mariana y Lecturas
        </h1>
        <p className="text-xs text-[#536058] mt-0.5">
          Etapas 0–18 años, Espacio de Mariana, guías offline y vista federada con Mastery Hub.
        </p>
      </div>

      {/* 5 Inner Tabs */}
      <div className="grid grid-cols-5 gap-1 bg-[#EFECE6] p-1 rounded-2xl">
        {(
          [
            { id: "etapas", label: "Etapas", icon: Layers },
            { id: "mariana", label: "Mariana", icon: Music },
            { id: "actividades", label: "Activ.", icon: Sparkles },
            { id: "guias", label: "Guías", icon: BookMarked },
            { id: "lecturas", label: "Lecturas", icon: BookOpen },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`min-h-12 flex flex-col items-center justify-center gap-0.5 px-1 rounded-xl text-[10px] font-semibold transition ${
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PRACTICAL_ACTIVITIES.map((act) => (
            <Card key={act.id}>
              <CardContent className="space-y-2.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Badge variant="amber">{act.bestMoment}</Badge>
                  <Badge variant="neutral">{act.durationLabel}</Badge>
                </div>
                <h3 className="text-sm font-bold">{act.title}</h3>
                <p className="text-xs text-[#536058]">{act.objective}</p>
                <ol className="space-y-1 text-xs text-[#36423B]">
                  {act.steps.map((s, i) => (
                    <li key={i}>
                      <strong>{i + 1}.</strong> {s}
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          ))}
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
    </div>
  );
}
