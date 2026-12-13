"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Calendar,
  Heart,
  PawPrint,
  BookOpen,
  Settings2,
  Check,
  AlertTriangle,
  ChevronRight,
  Stethoscope,
  Compass,
  BellRing,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import {
  calculateExactAge,
  calculatePetExactAge,
  calculateSecondBabyStatus,
  getPetMonthlyFocus,
} from "@/lib/age";

export default function DashboardPage() {
  const { state, updateChild } = useFamily();
  const [editingBaby, setEditingBaby] = useState(false);

  const mariana = state.children.find((c) => c.id === "child-mariana") ?? state.children[0];
  const secondBaby =
    state.children.find((c) => c.id === "child-segundo-bebe") ?? state.children[1];

  const [babyDueDate, setBabyDueDate] = useState(secondBaby?.dueDate || "2027-04-15");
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
    () =>
      secondBaby
        ? calculateSecondBabyStatus(secondBaby)
        : null,
    [secondBaby]
  );

  const preventiveAlerts = useMemo(() => {
    const items: { id: string; tone: "urgent" | "info"; text: string; href: string }[] = [];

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
        text: `Mariana (${marianaAge.formattedShort}): ${pendingPai18m.length} vacuna(s) PAI de 18 meses por confirmar en ficha.`,
        href: "/salud",
      });
    }

    const totalPetPending = state.pets.reduce(
      (sum, p) => sum + p.pendingChecks.filter((c) => !c.completed).length,
      0
    );
    if (totalPetPending > 0) {
      items.push({
        id: "alert-pets-pending",
        tone: "info",
        text: `Bienestar animal: ${totalPetPending} pendiente(s) clínicos por documentar entre Mara, Arya y Micaela.`,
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
    <div className="space-y-5">
      {/* Warm Greeting + Quick One-Hand Actions */}
      <section className="rounded-3xl bg-gradient-to-br from-[#3E6B5C] to-[#2F5347] text-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-white/75 font-medium">
              Hola, {state.activeParent}
            </p>
            <h1 className="text-xl font-bold mt-0.5 leading-snug">
              Calma, evidencia y presencia hoy.
            </h1>
          </div>
          <span className="text-xs bg-white/15 px-2.5 py-1 rounded-full shrink-0">
            {new Date().toLocaleDateString("es-ES", {
              day: "numeric",
              month: "short",
            })}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mt-4">
          <Link
            href="/asesor"
            className="flex items-center justify-center gap-2 bg-white text-[#2F5347] font-semibold text-sm py-3 px-3 rounded-2xl shadow-xs active:scale-[0.98] transition"
          >
            <Sparkles className="w-4 h-4 text-[#D46A4E]" />
            ¿Qué hago ahora?
          </Link>
          <Link
            href="/bitacora"
            className="flex items-center justify-center gap-2 bg-white/15 text-white border border-white/20 font-semibold text-sm py-3 px-3 rounded-2xl active:scale-[0.98] transition"
          >
            <BookOpen className="w-4 h-4" />
            Registrar evento
          </Link>
        </div>
      </section>

      {/* Preventive Alerts Strip */}
      {preventiveAlerts.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#5A665F] flex items-center gap-1.5">
            <BellRing className="w-3.5 h-3.5 text-[#D46A4E]" />
            Alertas Preventivas Activas
          </h2>
          <div className="space-y-1.5">
            {preventiveAlerts.map((al) => (
              <Link
                key={al.id}
                href={al.href}
                className={`flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-xs border transition ${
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

      {/* Children Dynamic Status Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
            Estado Evolutivo Exacto
          </h2>
          <span className="text-[11px] text-[#7B8780]">Actualizado automáticamente</span>
        </div>

        {/* Mariana Card */}
        <div className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FDF3E7] flex items-center justify-center text-2xl shrink-0">
                {mariana?.avatarEmoji || "🌻"}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-[#1F2A24]">{mariana?.name}</h3>
                  <span className="text-xs font-semibold text-[#3E6B5C] bg-[#EAF2EF] px-2.5 py-0.5 rounded-full">
                    {marianaAge.formattedShort}
                  </span>
                </div>
                <p className="text-xs text-[#5A665F] mt-0.5">
                  Edad exacta: <strong className="text-[#1F2A24]">{marianaAge.formattedFull}</strong>
                </p>
                <p className="text-[11px] text-[#7B8780]">
                  Nacida el 29 ene 2025 · {marianaAge.stageLabel}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-[#F1EDE6]">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#3E6B5C]">
                Foco del mes para Mariana
              </p>
              <Link
                href="/salud"
                className="text-[11px] font-semibold text-[#3E6B5C] bg-[#EAF2EF] px-2.5 py-0.5 rounded-full flex items-center gap-1"
              >
                <Stethoscope className="w-3 h-3" /> Salud & PAI
              </Link>
            </div>
            <ul className="space-y-1.5">
              {marianaAge.monthlyFocus.map((item, idx) => (
                <li key={idx} className="text-xs text-[#36423B] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D46A4E] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Segundo Bebé Card (Configurable FPP / Post-parto) */}
        {secondBaby && secondBabyStatus && (
          <div className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#EEF2F7] flex items-center justify-center text-2xl shrink-0">
                  {secondBaby.avatarEmoji || "🌙"}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-bold text-[#1F2A24]">{secondBaby.name}</h3>
                    <span className="text-xs font-semibold text-[#3C5A78] bg-[#EEF2F7] px-2.5 py-0.5 rounded-full">
                      {secondBabyStatus.mode === "countdown"
                        ? `Faltan ${secondBabyStatus.daysRemaining}d`
                        : secondBabyStatus.postpartumAge?.formattedShort}
                    </span>
                  </div>
                  <p className="text-xs text-[#5A665F] mt-0.5">
                    {secondBabyStatus.formattedStatus}
                  </p>
                  <p className="text-[11px] text-[#7B8780]">{secondBabyStatus.stageLabel}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setEditingBaby((v) => !v)}
                className="p-2 rounded-xl text-[#5A665F] hover:bg-[#FAF8F5] border border-transparent hover:border-[#E7E2DA] transition"
                aria-label="Configurar fecha del Segundo Bebé"
              >
                <Settings2 className="w-4 h-4" />
              </button>
            </div>

            {editingBaby && (
              <div className="mt-3 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#5A665F] mb-1">
                    Nombre (opcional)
                  </label>
                  <input
                    type="text"
                    value={babyName}
                    onChange={(e) => setBabyName(e.target.value)}
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBabyStatus("expecting")}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                      babyStatus === "expecting"
                        ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                        : "bg-white text-[#5A665F] border-[#DDD6CA]"
                    }`}
                  >
                    Cuenta regresiva (FPP)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBabyStatus("born")}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                      babyStatus === "born"
                        ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                        : "bg-white text-[#5A665F] border-[#DDD6CA]"
                    }`}
                  >
                    Ya nació (posparto)
                  </button>
                </div>

                {babyStatus === "expecting" ? (
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5A665F] mb-1">
                      Fecha probable de parto (FPP)
                    </label>
                    <input
                      type="date"
                      value={babyDueDate}
                      onChange={(e) => setBabyDueDate(e.target.value)}
                      className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5A665F] mb-1">
                      Fecha real de nacimiento
                    </label>
                    <input
                      type="date"
                      value={babyBirthDate}
                      onChange={(e) => setBabyBirthDate(e.target.value)}
                      className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={saveSecondBaby}
                  className="w-full flex items-center justify-center gap-1.5 bg-[#3E6B5C] text-white text-xs font-semibold py-2.5 rounded-xl"
                >
                  <Check className="w-4 h-4" /> Guardar cambios
                </button>
              </div>
            )}

            {secondBabyStatus.mode === "countdown" && secondBabyStatus.weekInfo && (
              <div className="mt-3 rounded-2xl bg-[#F4F7FB] border border-[#DCE5F0] p-3.5 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-[#DCE5F0] flex items-center justify-center text-2xl shrink-0">
                    {secondBabyStatus.weekInfo.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#1F2A24] truncate">
                        Tamaño aprox.: {secondBabyStatus.weekInfo.sizeComparison}
                      </p>
                      <span className="text-[10px] font-bold text-[#3C5A78] bg-white px-2 py-0.5 rounded-full shrink-0">
                        Sem {secondBabyStatus.gestationalWeeks}/40
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#3C5A78] mt-0.5">
                      ~{secondBabyStatus.weekInfo.lengthCm} · ~{secondBabyStatus.weekInfo.weightGrams}
                    </p>
                  </div>
                </div>

                <div className="w-full h-1.5 bg-[#DCE5F0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#3C5A78] rounded-full transition-all"
                    style={{ width: `${secondBabyStatus.progressPercent}%` }}
                  />
                </div>

                <p className="text-[11px] text-[#36423B] leading-snug">
                  <strong>Esta semana:</strong> {secondBabyStatus.weekInfo.milestone}
                </p>
              </div>
            )}

            <div className="mt-3 pt-3 border-t border-[#F1EDE6]">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#3C5A78] mb-1.5">
                Foco del mes — {secondBaby.name}
              </p>
              <ul className="space-y-1.5">
                {secondBabyStatus.monthlyFocus.map((item, idx) => (
                  <li key={idx} className="text-xs text-[#36423B] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3C5A78] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Pets Summary Card */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
            Bienestar Animal (Mara, Arya y Micaela)
          </h2>
          <Link
            href="/mascotas"
            className="text-xs font-semibold text-[#3E6B5C] flex items-center gap-0.5"
          >
            Ver fichas <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {state.pets.map((pet) => {
            const petAge = calculatePetExactAge(pet.birthDate);
            const openPending = pet.pendingChecks.filter((c) => !c.completed).length;
            const hasUrgent = pet.activeAlerts.some((a) => a.urgentBanner);
            return (
              <Link
                key={pet.id}
                href="/mascotas"
                className={`bg-white rounded-2xl p-3.5 border shadow-xs hover:border-[#3E6B5C]/40 transition block ${
                  hasUrgent ? "border-[#E08A74]" : "border-[#E7E2DA]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm font-bold text-[#1F2A24] flex items-center gap-1.5">
                    <PawPrint className="w-3.5 h-3.5 text-[#3E6B5C]" />
                    {pet.name}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      pet.isSenior
                        ? "bg-[#FDF3E7] text-[#B85D19]"
                        : "bg-[#EAF2EF] text-[#3E6B5C]"
                    }`}
                  >
                    {petAge.formatted} {pet.isSenior ? "Senior" : ""}
                  </span>
                </div>
                <p className="text-[11px] text-[#5A665F] mt-1.5 line-clamp-2">
                  {getPetMonthlyFocus(pet)}
                </p>
                {hasUrgent ? (
                  <p className="mt-2 text-[11px] font-semibold text-[#C0503A] flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    Alerta neurológica/cola · {openPending} pend.
                  </p>
                ) : (
                  <p className="mt-2 text-[11px] font-medium text-[#7B8780]">
                    {openPending} pendiente(s) clínico(s)
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Active Companion Banner -> /plan (6 Pillars, Stages, Activities & Guides) */}
      <Link
        href="/plan"
        className="block rounded-3xl bg-gradient-to-r from-[#EAF2EF] to-[#FDF3E7] border border-[#DCD6CB] p-4 shadow-xs active:scale-[0.99] transition"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#3E6B5C] text-white flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#1F2A24]">
                Plan 0–18 años, Actividades y Guías
              </p>
              <p className="text-xs text-[#4A574F] mt-0.5">
                Los 6 pilares: actividades sin pantallas, prevención de abuso (Colombia), finanzas y etapas.
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#3E6B5C] shrink-0" />
        </div>
      </Link>

      {/* Quick Shortcuts to Manual & Quarterly Review */}
      <section className="grid grid-cols-2 gap-3">
        <Link
          href="/manual"
          className="bg-white rounded-2xl p-4 border border-[#E7E2DA] shadow-xs flex flex-col justify-between gap-2 active:scale-[0.98] transition"
        >
          <Heart className="w-5 h-5 text-[#D46A4E]" />
          <div>
            <p className="text-sm font-bold text-[#1F2A24]">Manual Vivo</p>
            <p className="text-[11px] text-[#5A665F]">
              Acuerdos y guiones de familia extensa
            </p>
          </div>
        </Link>

        <Link
          href="/revision"
          className="bg-white rounded-2xl p-4 border border-[#E7E2DA] shadow-xs flex flex-col justify-between gap-2 active:scale-[0.98] transition"
        >
          <Calendar className="w-5 h-5 text-[#3E6B5C]" />
          <div>
            <p className="text-sm font-bold text-[#1F2A24]">Revisión Trimestral</p>
            <p className="text-[11px] text-[#5A665F]">
              Checklist de hijos, pareja y mascotas
            </p>
          </div>
        </Link>
      </section>
    </div>
  );
}
