import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Sun,
  PawPrint,
  Settings2,
  Check,
  AlertTriangle,
  ChevronRight,
  Stethoscope,
  Compass,
  BellRing,
  Heart,
  Calendar,
  ShieldCheck,
  ListChecks,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import {
  calculateExactAge,
  calculatePetExactAge,
  calculateSecondBabyStatus,
  getPetMonthlyFocus,
} from "@/lib/age";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Drawer } from "@/components/ui/drawer";

export function DashboardPage() {
  const { state, updateChild } = useFamily();
  const [editingBaby, setEditingBaby] = useState(false);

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

  const preventiveAlerts = useMemo(() => {
    const items: {
      id: string;
      tone: "urgent" | "info";
      text: string;
      href: string;
    }[] = [];

    const maraUrgent = state.pets
      .find((p) => p.id === "pet-mara")
      ?.activeAlerts.find((a) => a.urgentBanner);
    if (maraUrgent) {
      items.push({
        id: "alert-mara",
        tone: "urgent",
        text: `Mara: ${maraUrgent.title} — vigilar patas traseras, cola y tapetes antideslizantes.`,
        href: "/mascotas",
      });
    }

    const pendingPai18m = mariana?.healthProfile?.vaccines.filter(
      (v) => !v.applied && v.ageStage.includes("18 meses")
    );
    if (pendingPai18m && pendingPai18m.length > 0) {
      items.push({
        id: "alert-pai",
        tone: "info",
        text: `Mariana (${marianaAge.formattedShort}): ${pendingPai18m.length} vacuna(s) PAI de 18 meses por confirmar.`,
        href: "/salud",
      });
    }

    const totalPetPending = state.pets.reduce(
      (sum, p) => sum + p.pendingChecks.filter((c) => !c.completed).length,
      0
    );
    if (totalPetPending > 0) {
      items.push({
        id: "alert-pets",
        tone: "info",
        text: `Bienestar animal: ${totalPetPending} pendiente(s) clínicos por documentar.`,
        href: "/mascotas",
      });
    }
    return items;
  }, [state.pets, mariana?.healthProfile?.vaccines, marianaAge.formattedShort]);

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
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#3E6B5C] to-[#2F5347] text-white p-5 sm:p-6 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#EAF2EF] font-semibold">
              Hola, {state.activeParent}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold mt-1 leading-snug">
              Calma, evidencia y presencia hoy.
            </h1>
          </div>
          <span className="text-xs bg-white/15 px-3 py-1.5 rounded-full shrink-0 font-medium">
            {new Date().toLocaleDateString("es-CO", {
              day: "numeric",
              month: "short",
            })}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5">
          <Link
            to="/asesor"
            className="min-h-11 flex items-center justify-center gap-2 bg-white text-[#2F5347] font-semibold text-sm py-3 px-4 rounded-2xl shadow-xs active:scale-[0.98] transition"
          >
            <Sparkles className="w-4 h-4 text-[#C0503A]" />
            ¿Qué hago ahora?
          </Link>
          <Link
            to="/rutinas"
            className="min-h-11 flex items-center justify-center gap-2 bg-white/15 text-white border border-white/25 font-semibold text-sm py-3 px-4 rounded-2xl active:scale-[0.98] transition"
          >
            <Sun className="w-4 h-4 text-[#F2CC8F]" />
            Rutina flexible de hoy
          </Link>
        </div>
      </section>

      {/* Preventive Alerts */}
      {preventiveAlerts.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#536058] flex items-center gap-1.5">
            <BellRing className="w-3.5 h-3.5 text-[#C0503A]" />
            Alertas Preventivas Activas
          </h2>
          <div className="space-y-2">
            {preventiveAlerts.map((al) => (
              <Link
                key={al.id}
                to={al.href}
                className={`min-h-11 flex items-center justify-between gap-2 rounded-2xl px-4 py-3 text-xs border transition ${
                  al.tone === "urgent"
                    ? "bg-[#FFF3EF] border-[#F0C2B5] text-[#7D2414] font-semibold"
                    : "bg-white border-[#E7E2DA] text-[#36423B]"
                }`}
              >
                <span className="flex-1 leading-snug">{al.text}</span>
                <ChevronRight className="w-4 h-4 shrink-0 opacity-70" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Children Cards (2 columns on desktop) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Mariana */}
        <Card>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FDF3E7] flex items-center justify-center text-2xl shrink-0">
                {mariana?.avatarEmoji || "🌻"}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-bold">{mariana?.name}</h3>
                  <Badge>{marianaAge.formattedShort}</Badge>
                </div>
                <p className="text-xs text-[#536058] mt-0.5">
                  Edad exacta:{" "}
                  <strong className="text-[#1F2A24]">
                    {marianaAge.formattedFull}
                  </strong>
                </p>
                <p className="text-[11px] text-[#6D7871]">
                  29 ene 2025 · {marianaAge.stageLabel}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F1EDE6] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#3E6B5C]">
                  Foco del mes
                </p>
                <Link
                  to="/salud"
                  className="min-h-9 px-3 rounded-full bg-[#EAF2EF] text-[#2F5347] text-xs font-semibold flex items-center gap-1"
                >
                  <Stethoscope className="w-3.5 h-3.5" /> Salud & PAI
                </Link>
              </div>
              <ul className="space-y-1.5">
                {marianaAge.monthlyFocus.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-[#36423B] flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C0503A] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Segundo Bebé */}
        {secondBaby && secondBabyStatus && (
          <Card>
            <CardContent className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#EEF2F7] flex items-center justify-center text-2xl shrink-0">
                    {secondBaby.avatarEmoji || "🌙"}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold truncate">
                      {secondBaby.name}
                    </h3>
                    <p className="text-xs text-[#536058]">
                      {secondBabyStatus.formattedStatus}
                    </p>
                    <p className="text-[11px] text-[#6D7871]">
                      {secondBabyStatus.stageLabel}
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
                  <div className="rounded-2xl bg-[#F4F7FB] border border-[#DCE5F0] p-3.5 space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">
                        {secondBabyStatus.weekInfo.emoji}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#1F2A24] truncate">
                          Tamaño aprox.:{" "}
                          {secondBabyStatus.weekInfo.sizeComparison}
                        </p>
                        <p className="text-[11px] font-semibold text-[#3C5A78]">
                          ~{secondBabyStatus.weekInfo.lengthCm} · ~
                          {secondBabyStatus.weekInfo.weightGrams} · Sem{" "}
                          {secondBabyStatus.gestationalWeeks}/40
                        </p>
                      </div>
                    </div>
                    <div className="w-full h-1.5 bg-[#DCE5F0] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#3C5A78] rounded-full"
                        style={{ width: `${secondBabyStatus.progressPercent}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-[#36423B]">
                      <strong>Esta semana:</strong>{" "}
                      {secondBabyStatus.weekInfo.milestone}
                    </p>
                  </div>
                )}

              <ul className="space-y-1.5 pt-1">
                {secondBabyStatus.monthlyFocus.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-[#36423B] flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3C5A78] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Pets Summary */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#536058]">
            Bienestar Animal (Mara, Arya y Micaela)
          </h2>
          <Link
            to="/mascotas"
            className="min-h-11 px-2 text-xs font-semibold text-[#3E6B5C] flex items-center gap-0.5"
          >
            Ver fichas <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {state.pets.map((pet) => {
            const petAge = calculatePetExactAge(pet.birthDate);
            const openPending = pet.pendingChecks.filter(
              (c) => !c.completed
            ).length;
            const hasUrgent = pet.activeAlerts.some((a) => a.urgentBanner);
            return (
              <Link
                key={pet.id}
                to="/mascotas"
                className={`bg-white rounded-2xl p-4 border shadow-xs hover:border-[#3E6B5C]/40 transition block ${
                  hasUrgent ? "border-[#E08A74]" : "border-[#E7E2DA]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm font-bold flex items-center gap-1.5">
                    <PawPrint className="w-3.5 h-3.5 text-[#3E6B5C]" />
                    {pet.name}
                  </span>
                  <Badge variant={pet.isSenior ? "amber" : "default"}>
                    {petAge.formatted}
                  </Badge>
                </div>
                <p className="text-xs text-[#536058] mt-2 line-clamp-2">
                  {getPetMonthlyFocus(pet)}
                </p>
                {hasUrgent ? (
                  <p className="mt-2 text-[11px] font-semibold text-[#C0503A] flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    Alerta neurológica · {openPending} pend.
                  </p>
                ) : (
                  <p className="mt-2 text-[11px] text-[#6D7871]">
                    {openPending} pendiente(s) clínicos
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Shortcuts */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Link
          to="/rutinas?tab=protocolos"
          className="bg-[#FFF6F4] rounded-2xl p-4 border border-[#F0C2B5] flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C0503A]" />
            <div>
              <p className="text-sm font-bold">Protocolos SOS y Rutinas</p>
              <p className="text-xs text-[#536058]">
                10 protocolos rápidos y rutinas maestras
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#C0503A]" />
        </Link>

        <Link
          to="/plan?tab=habilidades"
          className="bg-gradient-to-r from-[#EAF2EF] to-[#FDF3E7] rounded-2xl p-4 border border-[#DCD6CB] flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-3">
            <ListChecks className="w-5 h-5 text-[#3E6B5C]" />
            <div>
              <p className="text-sm font-bold">Habilidades y Juegos</p>
              <p className="text-xs text-[#536058]">
                6 planes prácticos y 12 juegos con propósito
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#3E6B5C]" />
        </Link>

        <Link
          to="/plan?tab=ruta_hijos"
          className="bg-white rounded-2xl p-4 border border-[#E7E2DA] flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-3">
            <Compass className="w-5 h-5 text-[#3E6B5C]" />
            <div>
              <p className="text-sm font-bold">Ruta Hijos (0–24m y Medios)</p>
              <p className="text-xs text-[#536058]">
                Canciones, podcasts, libros y pantallas
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#3E6B5C]" />
        </Link>

        <Link
          to="/hogar"
          className="bg-white rounded-2xl p-4 border border-[#E7E2DA] flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#3E6B5C]" />
            <div>
              <p className="text-sm font-bold">Hogar (Tareas, Agenda y Compras)</p>
              <p className="text-xs text-[#536058]">
                Estilo Tody, TimeTree, Bring! y limpieza natural
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#536058]" />
        </Link>

        <Link
          to="/manual"
          className="bg-white rounded-2xl p-4 border border-[#E7E2DA] flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-[#C0503A]" />
            <div>
              <p className="text-sm font-bold">Manual y Cuidadores</p>
              <p className="text-xs text-[#536058]">
                Acuerdos compartibles por WhatsApp
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#536058]" />
        </Link>

        <Link
          to="/revision"
          className="bg-white rounded-2xl p-4 border border-[#E7E2DA] flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#3E6B5C]" />
            <div>
              <p className="text-sm font-bold">Revisión Trimestral</p>
              <p className="text-xs text-[#536058]">
                Checklist cada 3 meses en 4 pilares
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#536058]" />
        </Link>
      </section>

      {/* iPhone-friendly Drawer for Segundo Bebé config */}
      <Drawer
        open={editingBaby}
        onClose={() => setEditingBaby(false)}
        title="Configurar Segundo Bebé"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#536058] mb-1">
              Nombre
            </label>
            <input
              type="text"
              value={babyName}
              onChange={(e) => setBabyName(e.target.value)}
              className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-white px-3.5 py-2"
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
              <label className="block text-xs font-semibold text-[#536058] mb-1">
                Fecha probable de parto (FPP)
              </label>
              <input
                type="date"
                value={babyDueDate}
                onChange={(e) => setBabyDueDate(e.target.value)}
                className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-white px-3.5 py-2"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-[#536058] mb-1">
                Fecha real de nacimiento
              </label>
              <input
                type="date"
                value={babyBirthDate}
                onChange={(e) => setBabyBirthDate(e.target.value)}
                className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-white px-3.5 py-2"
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
