import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Smartphone,
  Laptop,
  CheckCircle2,
  Circle,
  BookOpen,
  Headphones,
  Music,
  Video,
  Sparkles,
  ShieldAlert,
  Bookmark,
  Trash2,
  Copy,
  Check,
  Compass,
  Heart,
  Clock,
  ChevronRight,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { useDeviceContext } from "@/hooks/useDeviceContext";
import {
  ACADEMY_AREAS,
  ACADEMY_HABIT_TRACKER_ITEMS,
  ACADEMY_MODULES,
  FAMILY_PHILOSOPHY_PRINCIPLES,
} from "@/data/familyAcademy";
import {
  PURPOSEFUL_PLAY_BANK,
  getPlayReadinessCues,
} from "@/data/skillPlaybooks";
import type {
  AcademyAreaId,
  AcademyModule,
  AcademyResourceKind,
  DeviceTarget,
} from "@/types/family";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type AcademyTab = "ruta" | "filosofia" | "habitos" | "favoritos";

function resourceKindLabel(kind: AcademyResourceKind): string {
  switch (kind) {
    case "book_reading":
      return "Libro / Cuento";
    case "podcast":
      return "Podcast";
    case "music_rhyme":
      return "Canción / Rima";
    case "video":
      return "Video";
    case "webinar":
      return "Webinar";
    case "online_course":
      return "Curso";
    case "official_guide":
      return "Guía oficial";
  }
}

function ResourceIcon({ kind }: { kind: AcademyResourceKind }) {
  if (kind === "podcast") return <Headphones className="w-4 h-4 text-[#0369A1]" />;
  if (kind === "music_rhyme") return <Music className="w-4 h-4 text-[#B45339]" />;
  if (kind === "video" || kind === "webinar" || kind === "online_course") {
    return <Video className="w-4 h-4 text-[#3F6258]" />;
  }
  return <BookOpen className="w-4 h-4 text-[#3F6258]" />;
}

function deviceBadgeLabel(target: DeviceTarget): string {
  if (target === "iphone") return "Ideal iPhone";
  if (target === "mac") return "Ideal Mac";
  return "iPhone / Mac";
}

function countLast7Days(dates: string[]): number {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 6);
  const cutoffIso = cutoff.toISOString().slice(0, 10);
  return dates.filter((d) => d >= cutoffIso).length;
}

export function AcademyPage() {
  const {
    state,
    toggleSkillPlaybookCheck,
    toggleAcademyModuleComplete,
    markAcademyDrillComplete,
    saveFavoriteSosScript,
    removeFavoriteSosScript,
    toggleAcademyHabitToday,
  } = useFamily();

  const { device, isIphone, toggleDeviceMode } = useDeviceContext();

  const [tab, setTab] = useState<AcademyTab>("ruta");
  const [selectedArea, setSelectedArea] = useState<"ALL" | AcademyAreaId>("ALL");
  const [onlyForCurrentDevice, setOnlyForCurrentDevice] = useState(false);
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    ACADEMY_MODULES[0]?.id || "mod-opposition-no"
  );
  const [selectedDrillOptionId, setSelectedDrillOptionId] = useState<string | null>(
    null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const progress = state.academyProgress ?? {
    completedModuleIds: [],
    completedDrillIds: [],
    favoriteSosScripts: [],
    habitTrackerDates: {},
  };

  const todayIso = new Date().toISOString().slice(0, 10);

  const visibleModules = useMemo(() => {
    return ACADEMY_MODULES.filter((mod) => {
      const areaOk = selectedArea === "ALL" || mod.areaId === selectedArea;
      const deviceOk =
        !onlyForCurrentDevice ||
        mod.deviceTarget === "any" ||
        mod.deviceTarget === device;
      return areaOk && deviceOk;
    });
  }, [selectedArea, onlyForCurrentDevice, device]);

  const activeModule: AcademyModule =
    visibleModules.find((m) => m.id === selectedModuleId) ??
    visibleModules[0] ??
    ACADEMY_MODULES[0];

  const linkedPlays = useMemo(
    () =>
      PURPOSEFUL_PLAY_BANK.filter((p) =>
        activeModule.linkedPlayIds.includes(p.id)
      ),
    [activeModule]
  );

  const chosenOption = activeModule.scenarioDrill.options.find(
    (o) => o.id === selectedDrillOptionId
  );

  const isModuleDone = progress.completedModuleIds.includes(activeModule.id);
  const isScriptSaved = progress.favoriteSosScripts.some(
    (item) => item.script === activeModule.scenarioDrill.sosScriptToSave
  );

  return (
    <div className="space-y-5">
      {/* Header + Device Mode Banner */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-[#292524] flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#3F6258]" />
            Academia Familiar (Dummy → Experto)
          </h1>
          <p className="text-sm text-[#57534E] mt-0.5">
            Ruta guiada 24–36 meses basada en evidencia (AAP, OMS, CDC, AVSAB, Ellyn Satter) · 100% sin pantallas para Mariana.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleDeviceMode}
          className="min-h-11 px-3.5 rounded-2xl bg-white border border-[#E6DFD3] text-xs font-semibold text-[#292524] flex items-center gap-2 shrink-0 hover:bg-[#F3EFE6] transition"
        >
          {isIphone ? (
            <>
              <Smartphone className="w-4 h-4 text-[#B45339]" />
              <span>Estoy en iPhone (Acción)</span>
            </>
          ) : (
            <>
              <Laptop className="w-4 h-4 text-[#3F6258]" />
              <span>Estoy en Mac (Estudio)</span>
            </>
          )}
        </button>
      </div>

      {/* Mode contextual banner */}
      <Card
        className={
          isIphone
            ? "bg-[#FDF1ED] border-[#F0CFC5]"
            : "bg-[#EAF1EE] border-[#C7DBD3]"
        }
      >
        <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-3.5">
          <div className="space-y-0.5">
            <p className="text-xs font-bold uppercase tracking-wide text-[#292524]">
              {isIphone
                ? "Modo iPhone · Acción en Movimiento"
                : "Modo Mac · Estudio Profundo y Planeación"}
            </p>
            <p className="text-xs text-[#57534E]">
              {isIphone
                ? "Prioriza SOS 15s, juegos de 5–10 min, canciones, podcasts caminando y simuladores rápidos."
                : "Ideal para leer guías profundas, ver webinars, editar el Manual Vivo y hacer Revisión Trimestral."}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Link
              to="/rutinas?tab=protocolos"
              className="min-h-11 px-3.5 rounded-2xl bg-[#B91C1C] text-white text-xs font-bold flex items-center gap-1.5"
            >
              <ShieldAlert className="w-4 h-4" /> SOS 15s
            </Link>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setOnlyForCurrentDevice((v) => !v)}
            >
              {onlyForCurrentDevice
                ? `Solo ${isIphone ? "iPhone" : "Mac"} ✓`
                : `Filtrar para ${isIphone ? "iPhone" : "Mac"}`}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main 4 Tabs */}
      <div className="grid grid-cols-4 gap-1.5 bg-[#F3EFE6] p-1 rounded-2xl">
        {(
          [
            {
              id: "ruta",
              label: `Módulos (${progress.completedModuleIds.length}/${ACADEMY_MODULES.length})`,
              icon: Compass,
            },
            { id: "filosofia", label: "Filosofía", icon: Heart },
            { id: "habitos", label: "Hábitos", icon: CheckCircle2 },
            {
              id: "favoritos",
              label: `SOS Fav (${progress.favoriteSosScripts.length})`,
              icon: Bookmark,
            },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`min-h-11 flex items-center justify-center gap-1.5 px-2 rounded-xl text-xs font-semibold transition ${
              tab === id
                ? "bg-white text-[#292524] shadow-2xs"
                : "text-[#57534E]"
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: RUTA GUIADA (ÁREA -> MÓDULO -> LECCIÓN) */}
      {tab === "ruta" && (
        <div className="space-y-4">
          {/* Area Filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            <Button
              type="button"
              size="sm"
              variant={selectedArea === "ALL" ? "default" : "outline"}
              onClick={() => setSelectedArea("ALL")}
              className="shrink-0"
            >
              Todas las áreas
            </Button>
            {ACADEMY_AREAS.map((area) => (
              <Button
                key={area.id}
                type="button"
                size="sm"
                variant={selectedArea === area.id ? "default" : "outline"}
                onClick={() => setSelectedArea(area.id)}
                className="shrink-0"
              >
                {area.shortTitle}
              </Button>
            ))}
          </div>

          {/* Module Selector Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {visibleModules.map((mod) => {
              const active = mod.id === activeModule.id;
              const done = progress.completedModuleIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setSelectedModuleId(mod.id);
                    setSelectedDrillOptionId(null);
                  }}
                  className={`text-left rounded-2xl p-3.5 border transition space-y-1.5 ${
                    active
                      ? "bg-[#3F6258] text-white border-[#3F6258]"
                      : "bg-white text-[#292524] border-[#E6DFD3] hover:bg-[#F3EFE6]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wide ${
                        active ? "text-[#DCEAE4]" : "text-[#B45339]"
                      }`}
                    >
                      {mod.level} · {mod.estimatedMinutes}m
                    </span>
                    {done && (
                      <CheckCircle2
                        className={`w-4 h-4 ${
                          active ? "text-white" : "text-[#3F6258]"
                        }`}
                      />
                    )}
                  </div>
                  <p className="font-display text-xs font-bold leading-snug line-clamp-2">
                    {mod.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Module Deep Lesson */}
          <Card>
            <CardContent className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-[#E6DFD3] pb-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge>{activeModule.stageLabel}</Badge>
                    <Badge variant="amber">{activeModule.level}</Badge>
                    <Badge variant="neutral">
                      {deviceBadgeLabel(activeModule.deviceTarget)}
                    </Badge>
                    <span className="text-xs font-clinical text-[#57534E] inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {activeModule.estimatedMinutes} min
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#292524]">
                    {activeModule.title}
                  </h2>
                  <p className="text-sm text-[#57534E]">{activeModule.subtitle}</p>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant={isModuleDone ? "secondary" : "default"}
                  onClick={() => toggleAcademyModuleComplete(activeModule.id)}
                >
                  {isModuleDone ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Completado
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" /> Marcar estudiado
                    </>
                  )}
                </Button>
              </div>

              {/* 1. Deep Guide */}
              <div className="space-y-3">
                <div className="rounded-2xl bg-[#FBF8F3] border border-[#E6DFD3] p-4 space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#3F6258]">
                    ¿Qué pasa en su cerebro y desarrollo?
                  </p>
                  <p className="text-sm text-[#292524] leading-relaxed">
                    {activeModule.deepGuide.whatIsHappening}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#EAF1EE]/70 border border-[#C7DBD3] p-4 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#2F4B43]">
                    Principio de nuestra filosofía familiar
                  </p>
                  <p className="text-sm font-medium text-[#2F4B43]">
                    {activeModule.deepGuide.familyPhilosophy}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  <div className="rounded-2xl bg-white border border-[#E6DFD3] p-3.5 space-y-1">
                    <p className="text-xs font-bold uppercase text-[#0369A1]">
                      1. Antes (Prevención)
                    </p>
                    <p className="text-xs text-[#292524] leading-relaxed">
                      {activeModule.deepGuide.stepByStepPlaybook.before}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E6DFD3] p-3.5 space-y-1">
                    <p className="text-xs font-bold uppercase text-[#3F6258]">
                      2. Durante (En acción)
                    </p>
                    <p className="text-xs text-[#292524] leading-relaxed">
                      {activeModule.deepGuide.stepByStepPlaybook.during}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E6DFD3] p-3.5 space-y-1">
                    <p className="text-xs font-bold uppercase text-[#B45339]">
                      3. Después (Cierre)
                    </p>
                    <p className="text-xs text-[#292524] leading-relaxed">
                      {activeModule.deepGuide.stepByStepPlaybook.after}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 space-y-1.5">
                    <p className="text-xs font-bold uppercase text-[#B91C1C]">
                      Qué NO hacer (errores comunes por cansancio)
                    </p>
                    <ul className="space-y-1 text-xs text-[#7F1D1D]">
                      {activeModule.deepGuide.whatNotToDo.map((err, i) => (
                        <li key={i}>• {err}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#F3EFE6] border border-[#E6DFD3] p-3.5 space-y-1.5">
                    <p className="text-xs font-bold uppercase text-[#292524]">
                      Regla de Batalla:{" "}
                      {activeModule.deepGuide.battleRule.kind === "non_negotiable"
                        ? "NO negociable"
                        : "Innecesaria / 2 opciones"}
                    </p>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {activeModule.deepGuide.battleRule.explanation}
                    </p>
                    <p className="text-[11px] text-[#57534E] pt-1">
                      <strong>Fuente:</strong> {activeModule.deepGuide.source}
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Recursos Curados por Tema */}
              <div className="space-y-2.5 pt-2 border-t border-[#E6DFD3]">
                <h3 className="font-display text-sm font-bold text-[#292524]">
                  Recursos curados para este módulo
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {activeModule.resources.map((res) => (
                    <div
                      key={res.id}
                      className="rounded-2xl bg-[#FBF8F3] border border-[#E6DFD3] p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#292524] flex items-center gap-1.5">
                          <ResourceIcon kind={res.kind} />
                          {resourceKindLabel(res.kind)}
                        </span>
                        <Badge variant="neutral" className="font-clinical">
                          {deviceBadgeLabel(res.deviceTarget)} · {res.estimatedMinutes}m
                        </Badge>
                      </div>
                      <p className="text-sm font-bold text-[#292524]">
                        {res.title}
                      </p>
                      <p className="text-xs text-[#57534E]">{res.whyItHelps}</p>
                      <p className="text-xs text-[#2F4B43] bg-[#EAF1EE] px-2.5 py-1.5 rounded-xl">
                        <strong>Reto activo:</strong> {res.activeTask}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Laboratorio de Juego (Estilo Lingokids 100% sin pantallas) */}
              {linkedPlays.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-[#E6DFD3]">
                  <h3 className="font-display text-sm font-bold text-[#292524] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#B45339]" />
                    Laboratorio de Juego sin pantallas (5–10 min)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {linkedPlays.map((play) => {
                      const done = Boolean(
                        state.familyPlay.skillPlaybookChecks[play.id]
                      );
                      const cues = getPlayReadinessCues(play);
                      return (
                        <div
                          key={play.id}
                          className={`rounded-2xl p-3.5 border space-y-2 ${
                            done
                              ? "bg-[#EAF1EE]/60 border-[#C7DBD3]"
                              : "bg-white border-[#E6DFD3]"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Badge variant="amber" className="font-clinical">
                                {play.durationMin} min · Ideal iPhone
                              </Badge>
                              <p className="font-display text-sm font-bold text-[#292524] mt-1">
                                {play.title}
                              </p>
                              <p className="text-xs text-[#57534E]">
                                {play.skillDeveloped}
                              </p>
                            </div>
                            <Button
                              type="button"
                              size="sm"
                              variant={done ? "secondary" : "default"}
                              onClick={() => toggleSkillPlaybookCheck(play.id)}
                            >
                              {done ? "Hecho ✓" : "Hecho hoy"}
                            </Button>
                          </div>
                          <p className="text-xs text-[#57534E]">
                            <strong>Señales de preparación:</strong> {cues[0]}
                          </p>
                          <p className="text-xs text-[#292524]">
                            <strong>Materiales:</strong>{" "}
                            {play.materialsAtHome.join(", ")}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4. Simulador de Crisis (Scenario Drill) */}
              <div className="rounded-2xl bg-[#FDF1ED]/70 border border-[#F0CFC5] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="font-display text-sm font-bold text-[#8E3F2A]">
                    Simulador de Crisis (entrenamiento de 5 segundos)
                  </h3>
                  {progress.completedDrillIds.includes(
                    activeModule.scenarioDrill.id
                  ) && <Badge>Practicado ✓</Badge>}
                </div>

                <p className="text-sm font-semibold text-[#292524]">
                  {activeModule.scenarioDrill.prompt}
                </p>

                <div className="space-y-2">
                  {activeModule.scenarioDrill.options.map((opt) => {
                    const picked = selectedDrillOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelectedDrillOptionId(opt.id);
                          if (opt.isRecommended) {
                            markAcademyDrillComplete(
                              activeModule.scenarioDrill.id
                            );
                          }
                        }}
                        className={`w-full min-h-12 text-left rounded-xl p-3 border text-xs font-medium transition ${
                          picked
                            ? opt.isRecommended
                              ? "bg-[#EAF1EE] border-[#3F6258] text-[#2F4B43]"
                              : "bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]"
                            : "bg-white border-[#E6DFD3] text-[#292524] hover:bg-[#FBF8F3]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {chosenOption && (
                  <div className="rounded-xl bg-white border border-[#E6DFD3] p-3.5 space-y-2.5">
                    <p
                      className={`text-xs font-semibold ${
                        chosenOption.isRecommended
                          ? "text-[#2F4B43]"
                          : "text-[#8E3F2A]"
                      }`}
                    >
                      {chosenOption.evidenceFeedback}
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-[#EAF1EE] p-3">
                      <p className="text-xs font-semibold text-[#292524]">
                        Guion SOS: {activeModule.scenarioDrill.sosScriptToSave}
                      </p>
                      <Button
                        type="button"
                        size="sm"
                        variant={isScriptSaved ? "secondary" : "default"}
                        onClick={() =>
                          saveFavoriteSosScript({
                            moduleId: activeModule.id,
                            title: activeModule.title,
                            script: activeModule.scenarioDrill.sosScriptToSave,
                          })
                        }
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        {isScriptSaved
                          ? "Guardado en SOS"
                          : "Guardar en favoritos SOS"}
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Linked SOS shortcut */}
              <Link
                to="/rutinas?tab=protocolos"
                className="min-h-11 rounded-2xl bg-[#F3EFE6] px-4 py-3 text-xs font-semibold text-[#292524] flex items-center justify-between hover:bg-[#EAE3D7] transition"
              >
                <span>
                  Ver protocolos SOS relacionados ({activeModule.linkedSosProtocolIds.length}) en vista rápida 15s
                </span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 2: PANEL DE FILOSOFÍA FAMILIAR */}
      {tab === "filosofia" && (
        <div className="space-y-3">
          <Card className="bg-[#3F6258] text-white">
            <CardContent className="space-y-1.5">
              <h2 className="font-display text-lg font-bold">
                Brújula de Crianza — Andrés y Viviana
              </h2>
              <p className="text-sm text-[#DCEAE4]">
                Formar personas autónomas, seguras y empáticas que cuando sean adultas quieran volver a su familia porque encuentran un lugar seguro.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {FAMILY_PHILOSOPHY_PRINCIPLES.map((p) => (
              <Card key={p.id}>
                <CardContent className="space-y-1.5">
                  <h3 className="font-display text-base font-bold text-[#292524]">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {p.rule}
                  </p>
                  <p className="text-[11px] text-[#3F6258] font-semibold">
                    Base: {p.source}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Link
            to="/manual"
            className="min-h-11 rounded-2xl bg-white border border-[#E6DFD3] px-4 py-3 text-sm font-semibold text-[#3F6258] flex items-center justify-between"
          >
            <span>Abrir Manual Vivo completo y Guía para Cuidadores</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* TAB 3: TRACKER DE HÁBITOS Y CUENTOS (SIN CULPA NI DEUDA) */}
      {tab === "habitos" && (
        <div className="space-y-3">
          <p className="text-xs text-[#57534E]">
            Constancia amable: cuenta los días que sí sumaste en los últimos 7 días. Cero rachas rotas ni deuda acumulada.
          </p>
          <div className="space-y-2.5">
            {ACADEMY_HABIT_TRACKER_ITEMS.map((item) => {
              const dates = progress.habitTrackerDates[item.id] ?? [];
              const doneToday = dates.includes(todayIso);
              const last7 = countLast7Days(dates);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleAcademyHabitToday(item.id)}
                  className={`w-full min-h-14 text-left rounded-2xl p-4 border flex items-center justify-between gap-3 transition ${
                    doneToday
                      ? "bg-[#EAF1EE]/70 border-[#C7DBD3]"
                      : "bg-white border-[#E6DFD3] hover:bg-[#F3EFE6]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {doneToday ? (
                      <CheckCircle2 className="w-5 h-5 text-[#3F6258] shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#A8A29E] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#292524] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#57534E]">
                        {item.cadence} · {item.estimatedMinutes} min ·{" "}
                        {deviceBadgeLabel(item.deviceTarget)}
                      </p>
                    </div>
                  </div>
                  <Badge variant="default" className="font-clinical shrink-0">
                    {last7}/7 días
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: FAVORITOS SOS GUARDADOS DESDE SIMULADORES */}
      {tab === "favoritos" && (
        <div className="space-y-3">
          {progress.favoriteSosScripts.length === 0 ? (
            <Card>
              <CardContent className="text-center py-6 space-y-2">
                <p className="font-display text-sm font-bold text-[#292524]">
                  Aún no tienes guiones guardados en favoritos
                </p>
                <p className="text-xs text-[#57534E]">
                  Completa cualquier Simulador de Crisis en la pestaña Módulos y toca “Guardar en favoritos SOS”.
                </p>
              </CardContent>
            </Card>
          ) : (
            progress.favoriteSosScripts.map((fav) => (
              <Card key={fav.id}>
                <CardContent className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold uppercase text-[#3F6258]">
                      {fav.title}
                    </p>
                    <div className="flex gap-1">
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        aria-label="Copiar guion"
                        onClick={async () => {
                          await navigator.clipboard.writeText(fav.script);
                          setCopiedId(fav.id);
                          setTimeout(() => setCopiedId(null), 1600);
                        }}
                      >
                        {copiedId === fav.id ? (
                          <Check className="w-4 h-4 text-[#3F6258]" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        aria-label="Eliminar favorito"
                        onClick={() => removeFavoriteSosScript(fav.id)}
                      >
                        <Trash2 className="w-4 h-4 text-[#B91C1C]" />
                      </Button>
                    </div>
                  </div>
                  <p className="font-display text-sm font-semibold text-[#292524] bg-[#EAF1EE] p-3 rounded-xl">
                    {fav.script}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
}
