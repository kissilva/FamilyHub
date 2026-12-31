import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  CheckCircle2,
  Circle,
  AlertTriangle,
  ChevronRight,
  Settings2,
  Check,
  ShieldCheck,
  RefreshCw,
  PawPrint,
  Home,
  ListChecks,
  Compass,
  Smartphone,
  Laptop,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { useDeviceContext } from "@/hooks/useDeviceContext";
import {
  calculateExactAge,
  calculatePetExactAge,
  calculateSecondBabyStatus,
} from "@/lib/age";
import { DAILY_AFFIRMATIONS } from "@/data/notionContent";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Drawer } from "@/components/ui/drawer";
import {
  CharacterIllustration,
  FamilyCalendar,
  MemberAvatar,
  PetAvatar,
  SectionHeader,
} from "@/components/family";
import { FinancialOsCard } from "@/components/FinancialOsCard";
import {
  buildCompassionateRecovery,
  buildDeviceContinuityPlan,
  detectJournalRecommendations,
} from "@/lib/continuityEngine";

type RoutineBlock = "Mañana" | "Día" | "Cierre";

function getDefaultBlock(): RoutineBlock {
  const hour = new Date().getHours();
  if (hour < 12) return "Mañana";
  if (hour < 18) return "Día";
  return "Cierre";
}

export function DashboardPage() {
  const { state, updateChild, toggleRoutineHabit } = useFamily();
  const { isIphone, toggleDeviceMode } = useDeviceContext();
  const [editingBaby, setEditingBaby] = useState(false);
  const [activeBlock, setActiveBlock] = useState<RoutineBlock>(getDefaultBlock);
  const [affirmationIdx, setAffirmationIdx] = useState(() => {
    const day = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    return day % DAILY_AFFIRMATIONS.length;
  });

  const mariana =
    state.children.find((c) => c.id === "child-mariana") ?? state.children[0];
  const secondBaby =
    state.children.find((c) => c.id === "child-segundo-bebe") ??
    state.children[1];

  const [babyDueDate, setBabyDueDate] = useState(
    secondBaby?.dueDate || "2027-04-15"
  );
  const [babyStatus, setBabyStatus] = useState<"expecting" | "born">(
    secondBaby?.status || "expecting"
  );
  const [babyBirthDate, setBabyBirthDate] = useState(
    secondBaby?.birthDate || new Date().toISOString().slice(0, 10)
  );
  const [babyName, setBabyName] = useState(secondBaby?.name || "Segundo Bebé");

  const marianaAge = useMemo(
    () => calculateExactAge(mariana?.birthDate || "2025-01-29"),
    [mariana?.birthDate]
  );

  const secondBabyStatus = useMemo(
    () => (secondBaby ? calculateSecondBabyStatus(secondBaby) : null),
    [secondBaby]
  );

  const maraUrgent = useMemo(
    () =>
      state.pets
        .find((p) => p.id === "pet-mara")
        ?.activeAlerts.find((a) => a.urgentBanner),
    [state.pets]
  );

  const blockHabits = useMemo(() => {
    const all = state.routines.dailyHabits;
    if (activeBlock === "Mañana") return all.slice(0, 4);
    if (activeBlock === "Día") return all.slice(4, 9);
    return all.slice(9, 13);
  }, [state.routines.dailyHabits, activeBlock]);

  const dailyDone = state.routines.dailyHabits.filter((h) => h.completed).length;

  const continuityPlan = useMemo(
    () => buildDeviceContinuityPlan(state, isIphone ? "iphone" : "mac"),
    [state, isIphone]
  );

  const journalRecommendations = useMemo(
    () => detectJournalRecommendations(state.journalEntries),
    [state.journalEntries]
  );

  const recovery = useMemo(() => buildCompassionateRecovery(state), [state]);

  const saveSecondBaby = () => {
    if (!secondBaby) return;
    updateChild(secondBaby.id, {
      name: babyName.trim() || "Segundo Bebé",
      status: babyStatus,
      dueDate: babyDueDate,
      birthDate: babyStatus === "born" ? babyBirthDate : undefined,
    });
    setEditingBaby(false);
  };

  return (
    <div className="space-y-6">
      {/* 1. Bienvenida Familiar con Ilustración Oficial + Afirmación */}
      <section className="rounded-3xl bg-[var(--surface-soft)] border border-[var(--border-warm)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
        <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-5 items-center">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--fh-coffee)]">
                Hola, {state.activeParent} ·{" "}
                <span className="font-clinical">
                  {new Date().toLocaleDateString("es-CO", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              </span>
              <button
                type="button"
                onClick={() =>
                  setAffirmationIdx((i) => (i + 1) % DAILY_AFFIRMATIONS.length)
                }
                aria-label="Cambiar afirmación diaria"
                className="min-h-11 px-3 rounded-2xl bg-white/80 hover:bg-white border border-[var(--border-subtle)] text-xs font-semibold text-[var(--fh-coffee)] flex items-center gap-1.5 transition"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Otra
              </button>
            </div>

            <h1 className="font-display text-xl sm:text-2xl font-bold leading-snug text-[var(--text-primary)]">
              “{DAILY_AFFIRMATIONS[affirmationIdx]}”
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              <Link
                to="/rutinas?tab=protocolos"
                className="min-h-11 flex items-center justify-center gap-2 bg-white text-[var(--text-primary)] border border-[var(--border-warm)] font-semibold text-xs sm:text-sm px-3.5 rounded-2xl shadow-2xs active:scale-[0.98] transition"
              >
                <ShieldCheck className="w-4 h-4 text-[var(--status-danger)]" />
                SOS 15s y Batallas
              </Link>
              <Link
                to="/asesor"
                className="min-h-11 flex items-center justify-center gap-2 bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold text-xs sm:text-sm px-3.5 rounded-2xl active:scale-[0.98] transition"
              >
                <Sparkles className="w-4 h-4" />
                ¿Qué hago ahora?
              </Link>
              <Link
                to="/hogar"
                className="min-h-11 flex items-center justify-center gap-2 bg-[var(--fh-peach-soft)] hover:bg-[var(--fh-peach)]/50 text-[var(--fh-coffee)] border border-[var(--fh-peach)] font-semibold text-xs sm:text-sm px-3.5 rounded-2xl active:scale-[0.98] transition"
              >
                <Home className="w-4 h-4" />
                Hogar y Compras
              </Link>
            </div>
          </div>

          <CharacterIllustration
            character="family"
            variant="hero"
            className="bg-white/80"
          />
        </div>
      </section>

      {/* 2. Continuidad Multi-Dispositivo (Bloques 5/10/15 min + Guardado para otro dispositivo) */}
      <Card
        className={
          isIphone
            ? "bg-[var(--surface-tint-peach)]/70 border-[var(--fh-peach)]"
            : "bg-[var(--surface-tint-sage)]/80 border-[var(--fh-sage)]/60"
        }
      >
        <CardContent className="space-y-3.5 py-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              {isIphone ? (
                <Smartphone className="w-4 h-4 text-[var(--fh-coffee)]" />
              ) : (
                <Laptop className="w-4 h-4 text-[var(--brand-primary)]" />
              )}
              <div>
                <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                  {isIphone
                    ? "Continúa ahora en iPhone (Acción rápida)"
                    : "Continúa ahora en Mac (Estudio y planeación)"}
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {recovery.gentleMessage}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleDeviceMode}
              className="min-h-10 px-3 rounded-xl bg-white border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)]"
            >
              Cambiar a {continuityPlan.otherDeviceLabel}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {continuityPlan.continueNow.map((item) => (
              <Link
                key={item.id}
                to={item.route}
                className="min-h-16 rounded-2xl bg-white border border-[var(--border-subtle)] p-3 flex flex-col justify-between gap-1.5 hover:border-[var(--brand-primary)]/50 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="amber" className="font-clinical">
                    {item.durationMin} min
                  </Badge>
                  <span className="text-[10px] font-semibold text-[var(--brand-primary)]">
                    {item.tag}
                  </span>
                </div>
                <div>
                  <p className="font-display text-xs font-bold text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="pt-1 border-t border-[var(--border-subtle)]/70 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--fh-coffee)]">
              Guardado para {continuityPlan.otherDeviceLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {continuityPlan.savedForOtherDevice.map((saved) => (
                <Link
                  key={saved.id}
                  to={saved.route}
                  className="min-h-11 rounded-xl bg-white/75 border border-[var(--border-subtle)] px-3 py-2 flex items-center justify-between gap-2 text-xs hover:bg-white transition"
                >
                  <span className="font-semibold text-[var(--text-primary)] truncate">
                    {saved.durationMin}m · {saved.title}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--fh-coffee)] shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {journalRecommendations.length > 0 && (
            <div className="pt-1 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">
                  Patrón de Bitácora:
                </strong>{" "}
                {journalRecommendations[0].patternLabel}
              </span>
              <div className="flex items-center gap-2">
                <Link
                  to={journalRecommendations[0].routeSos}
                  className="font-semibold text-[var(--status-danger)] hover:underline"
                >
                  SOS: {journalRecommendations[0].sosTitle}
                </Link>
                <span className="text-[var(--text-muted)]">·</span>
                <Link
                  to={journalRecommendations[0].routeAcademy}
                  className="font-semibold text-[var(--brand-primary)] hover:underline"
                >
                  Academia
                </Link>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 3. Alerta clínica real */}
      {maraUrgent && (
        <Link
          to="/cuidados?view=mascotas"
          className="min-h-12 flex items-center justify-between gap-3 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3.5 transition hover:bg-[#FEE2E2]"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wide text-[#B91C1C]">
                Alerta clínica · Mara
              </p>
              <p className="text-sm font-medium text-[#7F1D1D] leading-snug">
                {maraUrgent.title} — tapetes antideslizantes y valoración pronta.
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#B91C1C] shrink-0" />
        </Link>
      )}

      {/* 3. Rutina flexible de hoy (1 tap desde Hoy) */}
      <Card>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="font-display text-base font-bold text-[#292524]">
                Ritmo de hoy (sin culpa)
              </h2>
              <p className="text-xs text-[#57534E]">
                Lo que alcances hoy suma ·{" "}
                <span className="font-clinical font-semibold text-[#3F6258]">
                  {dailyDone}/{state.routines.dailyHabits.length}
                </span>
              </p>
            </div>
            <Link
              to="/rutinas"
              className="min-h-11 px-3 rounded-2xl text-xs font-semibold text-[#3F6258] hover:bg-[#EAF1EE] flex items-center gap-1 transition"
            >
              Anclas y Semana <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-1.5 bg-[#F3EFE6] p-1 rounded-2xl">
            {(["Mañana", "Día", "Cierre"] as const).map((blk) => (
              <button
                key={blk}
                type="button"
                onClick={() => setActiveBlock(blk)}
                className={`min-h-11 rounded-xl text-sm font-semibold transition ${
                  activeBlock === blk
                    ? "bg-white text-[#292524] shadow-2xs"
                    : "text-[#57534E]"
                }`}
              >
                {blk}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {blockHabits.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => toggleRoutineHabit("daily", h.id)}
                className={`w-full min-h-12 text-left rounded-2xl px-3.5 py-2.5 border flex items-center gap-3 transition ${
                  h.completed
                    ? "bg-[#EAF1EE]/70 border-[#C7DBD3]"
                    : "bg-[#FBF8F3] border-[#E6DFD3] hover:bg-[#F3EFE6]"
                }`}
              >
                {h.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3F6258] shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-[#A8A29E] shrink-0" />
                )}
                <span
                  className={`text-sm font-medium truncate ${
                    h.completed
                      ? "text-[#2F4B43] line-through decoration-[#3F6258]/40"
                      : "text-[#292524]"
                  }`}
                >
                  {h.title}
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 4. Pulso familiar: Mariana + Segundo Bebé */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <MemberAvatar member="mariana" size="md" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {mariana?.name}
                    </h3>
                    <Badge variant="amber" className="font-clinical">
                      {marianaAge.formattedShort}
                    </Badge>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] font-clinical mt-0.5">
                    {marianaAge.formattedFull}
                  </p>
                </div>
              </div>
              <Link
                to="/cuidados?view=salud"
                className="min-h-11 px-3 rounded-2xl bg-[var(--surface-tint-sage)] text-[var(--brand-primary)] text-xs font-semibold flex items-center gap-1 shrink-0"
              >
                Salud PAI <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {marianaAge.monthlyFocus[0]}
            </p>
          </CardContent>
        </Card>

        {secondBaby && secondBabyStatus && (
          <Card>
            <CardContent className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <MemberAvatar member="baby" size="md" />
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)] truncate">
                      {secondBaby.name}
                    </h3>
                    <p className="text-xs text-[var(--brand-primary)] font-clinical font-medium">
                      {secondBabyStatus.formattedStatus}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Configurar fecha probable de parto"
                  onClick={() => setEditingBaby(true)}
                >
                  <Settings2 className="w-4 h-4" />
                </Button>
              </div>

              {secondBabyStatus.mode === "countdown" &&
                secondBabyStatus.weekInfo && (
                  <div className="rounded-2xl bg-[#F3EFE6] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#292524] truncate">
                      Tamaño: {secondBabyStatus.weekInfo.sizeComparison}
                    </span>
                    <span className="font-clinical text-[#57534E] shrink-0">
                      {secondBabyStatus.weekInfo.lengthCm} ·{" "}
                      {secondBabyStatus.weekInfo.weightGrams}
                    </span>
                  </div>
                )}
            </CardContent>
          </Card>
        )}
      </section>

      {/* 5. Mascotas */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[#292524] flex items-center gap-2">
            <PawPrint className="w-4 h-4 text-[#0369A1]" />
            Mara, Arya y Micaela
          </h2>
          <Link
            to="/cuidados?view=mascotas"
            className="min-h-11 px-2 text-xs font-semibold text-[#0369A1] flex items-center gap-0.5"
          >
            Abrir fichas <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          {state.pets.map((pet) => {
            const petAge = calculatePetExactAge(pet.birthDate);
            const openPending = pet.pendingChecks.filter(
              (c) => !c.completed
            ).length;
            const hasUrgent = pet.activeAlerts.some((a) => a.urgentBanner);
            const petKey: "mara" | "arya" | "micaela" =
              pet.id === "pet-mara"
                ? "mara"
                : pet.id === "pet-arya"
                  ? "arya"
                  : "micaela";
            return (
              <Link
                key={pet.id}
                to="/cuidados?view=mascotas"
                className={`bg-[var(--surface-card)] rounded-3xl p-4 border shadow-[var(--shadow-card)] transition hover:border-[var(--brand-primary)]/50 block ${
                  hasUrgent
                    ? "border-[#FECACA]"
                    : "border-[var(--border-subtle)]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <PetAvatar pet={petKey} size="md" proportional />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {pet.name}
                      </span>
                      <Badge variant="neutral" className="font-clinical">
                        {petAge.formatted}
                      </Badge>
                    </div>
                    <p
                      className={`mt-1.5 text-xs font-medium ${
                        hasUrgent
                          ? "text-[var(--status-danger)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {hasUrgent
                        ? `Alerta neurológica · ${openPending} pend.`
                        : `${pet.weightDisplay} · ${openPending} pendientes`}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5b. Próximos eventos y resumen financiero familiar */}
      <section className="space-y-4">
        <SectionHeader
          title="Próximos eventos y recordatorios"
          subtitle="Agenda compartida de Andrés y Viviana"
          icon="calendario"
          action={
            <Link
              to="/hogar"
              className="text-xs font-semibold text-[var(--brand-primary)] hover:underline"
            >
              Ver agenda
            </Link>
          }
        />
        <FamilyCalendar events={(state.homeOps?.sharedEvents ?? []).slice(0, 3)} />

        <FinancialOsCard />
      </section>

      {/* 6. Accesos rápidos a Ruta Hijos y Habilidades */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link
          to="/plan?tab=ruta_hijos"
          className="bg-white rounded-2xl p-4 border border-[#E6DFD3] flex items-center justify-between gap-2 hover:border-[#B45339]/40 transition"
        >
          <div className="flex items-center gap-3">
            <Compass className="w-5 h-5 text-[#B45339]" />
            <div>
              <p className="font-display text-sm font-bold text-[#292524]">
                Ruta Hijos (0–24m y Medios)
              </p>
              <p className="text-xs text-[#57534E]">
                6 libros, 4 canciones, 5 podcasts y lista blanca
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#57534E]" />
        </Link>

        <Link
          to="/plan?tab=habilidades"
          className="bg-white rounded-2xl p-4 border border-[#E6DFD3] flex items-center justify-between gap-2 hover:border-[#3F6258]/40 transition"
        >
          <div className="flex items-center gap-3">
            <ListChecks className="w-5 h-5 text-[#3F6258]" />
            <div>
              <p className="font-display text-sm font-bold text-[#292524]">
                Habilidades y Juegos
              </p>
              <p className="text-xs text-[#57534E]">
                6 planes prácticos y 12 juegos sin pantallas
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#57534E]" />
        </Link>
      </section>

      <Drawer
        open={editingBaby}
        onClose={() => setEditingBaby(false)}
        title="Configurar Segundo Bebé"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#57534E] mb-1">
              Nombre
            </label>
            <input
              type="text"
              value={babyName}
              onChange={(e) => setBabyName(e.target.value)}
              className="w-full min-h-11 rounded-2xl border border-[#E6DFD3] bg-white px-3.5 py-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant={babyStatus === "expecting" ? "default" : "outline"}
              onClick={() => setBabyStatus("expecting")}
            >
              Cuenta regresiva
            </Button>
            <Button
              type="button"
              variant={babyStatus === "born" ? "default" : "outline"}
              onClick={() => setBabyStatus("born")}
            >
              Ya nació
            </Button>
          </div>

          {babyStatus === "expecting" ? (
            <div>
              <label className="block text-sm font-semibold text-[#57534E] mb-1">
                Fecha probable de parto (FPP)
              </label>
              <input
                type="date"
                value={babyDueDate}
                onChange={(e) => setBabyDueDate(e.target.value)}
                className="w-full min-h-11 rounded-2xl border border-[#E6DFD3] bg-white px-3.5 py-2 font-clinical"
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-semibold text-[#57534E] mb-1">
                Fecha real de nacimiento
              </label>
              <input
                type="date"
                value={babyBirthDate}
                onChange={(e) => setBabyBirthDate(e.target.value)}
                className="w-full min-h-11 rounded-2xl border border-[#E6DFD3] bg-white px-3.5 py-2 font-clinical"
              />
            </div>
          )}

          <Button type="button" className="w-full" onClick={saveSecondBaby}>
            <Check className="w-4 h-4" /> Guardar cambios
          </Button>
        </div>
      </Drawer>
    </div>
  );
}
