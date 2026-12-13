"use client";

import React, { useMemo, useState } from "react";
import {
  PawPrint,
  AlertTriangle,
  ShieldCheck,
  Plus,
  Scale,
  Syringe,
  Bug,
  Stethoscope,
  X,
  Clock,
  ClipboardList,
  CheckCircle2,
  Circle,
  FlaskConical,
  Scan,
  Microscope,
  Scissors,
  FileSearch,
  Siren,
  Dumbbell,
  Copy,
  Check,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { ClinicalTimelineType, PetHealthRecord } from "@/types/family";
import { calculatePetExactAge } from "@/lib/age";
import {
  PET_VISITOR_RULES_TEXT,
  PET_WEEKLY_ROUTINE_TABLE,
} from "@/data/notionContent";

type PetInnerTab = "alertas" | "timeline" | "pendientes" | "convivencia" | "entreno";

const TRAINING_STATUS_META = {
  pendiente: { label: "Pendiente", cls: "bg-[#FAF8F5] text-[#5A665F] border-[#E2DDD4]" },
  en_curso: { label: "En curso", cls: "bg-[#FDF3E7] text-[#9A4E16] border-[#F0D4B2]" },
  logrado: { label: "Logrado", cls: "bg-[#EAF2EF] text-[#2F5347] border-[#CBE0D8]" },
} as const;

const TIMELINE_TYPE_META: Record<
  ClinicalTimelineType,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  lab: { label: "Laboratorio", icon: FlaskConical },
  imaging: { label: "Imagen (Eco/Rx)", icon: Scan },
  histopathology: { label: "Histopatología", icon: Microscope },
  surgery: { label: "Cirugía", icon: Scissors },
  exam: { label: "Examen clínico", icon: FileSearch },
  vet_visit: { label: "Consulta vet", icon: Stethoscope },
};

const RECORD_TYPE_META: Record<
  PetHealthRecord["type"],
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  weight: { label: "Peso", icon: Scale },
  vaccine: { label: "Vacuna", icon: Syringe },
  deworming: { label: "Desparasitación", icon: Bug },
  vet_visit: { label: "Consulta vet", icon: Stethoscope },
  pain_check: { label: "Chequeo dolor", icon: AlertTriangle },
};

const MARA_EMERGENCY_SIGNS = [
  "Pérdida súbita de control urinario o incapacidad para orinar.",
  "Arrastre continuo de patas traseras o imposibilidad de incorporarse.",
  "Dolor agudo al tocar la base de la cola/zona lumbosacra, vocalización o temblor persistente.",
  "Sangrado oral, dificultad para masticar o crecimiento visible en encía (borde comprometido).",
];

export default function MascotasPage() {
  const {
    state,
    addPetHealthRecord,
    addPetTimelineEntry,
    togglePetPendingCheck,
    updatePetPendingCheckNote,
    toggleSeniorPainItem,
    cyclePetCommandStatus,
    cyclePetGoalStatus,
    togglePetGroomingTask,
  } = useFamily();

  const [selectedPetId, setSelectedPetId] = useState(state.pets[0]?.id || "pet-mara");
  const [activeTab, setActiveTab] = useState<PetInnerTab>("alertas");
  const [copiedVisitorRules, setCopiedVisitorRules] = useState(false);

  // New timeline entry form
  const [showTimelineForm, setShowTimelineForm] = useState(false);
  const [tlDate, setTlDate] = useState(new Date().toISOString().slice(0, 10));
  const [tlType, setTlType] = useState<ClinicalTimelineType>("lab");
  const [tlTitle, setTlTitle] = useState("");
  const [tlSummary, setTlSummary] = useState("");
  const [tlMetricsRaw, setTlMetricsRaw] = useState("");
  const [tlWeight, setTlWeight] = useState("");

  // New preventive log form
  const [showPreventiveForm, setShowPreventiveForm] = useState(false);
  const [recType, setRecType] = useState<PetHealthRecord["type"]>("weight");
  const [recDate, setRecDate] = useState(new Date().toISOString().slice(0, 10));
  const [recTitle, setRecTitle] = useState("");
  const [recValue, setRecValue] = useState("");
  const [recNextDue, setRecNextDue] = useState("");
  const [recNotes, setRecNotes] = useState("");

  const pet = state.pets.find((p) => p.id === selectedPetId) ?? state.pets[0];

  const totalPendingAllPets = useMemo(
    () =>
      state.pets.reduce(
        (sum, p) => sum + p.pendingChecks.filter((c) => !c.completed).length,
        0
      ),
    [state.pets]
  );

  const totalChecksAllPets = useMemo(
    () => state.pets.reduce((sum, p) => sum + p.pendingChecks.length, 0),
    [state.pets]
  );

  const petExactAge = useMemo(
    () => (pet ? calculatePetExactAge(pet.birthDate) : null),
    [pet]
  );

  const petCompletedChecks =
    pet?.pendingChecks.filter((c) => c.completed).length ?? 0;
  const petTotalChecks = pet?.pendingChecks.length ?? 0;

  const urgentAlert = pet?.activeAlerts.find((a) => a.urgentBanner);
  const painCheckedCount =
    pet?.seniorPainChecklist?.filter((i) => i.checked).length ?? 0;

  const handleAddTimeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pet || !tlTitle.trim() || !tlSummary.trim()) return;

    const keyMetrics = tlMetricsRaw
      .split(",")
      .map((m) => m.trim())
      .filter(Boolean);

    addPetTimelineEntry(pet.id, {
      date: tlDate,
      type: tlType,
      title: tlTitle.trim(),
      summary: tlSummary.trim(),
      keyMetrics: keyMetrics.length ? keyMetrics : undefined,
      weightAtDate: tlWeight.trim() || undefined,
    });

    setTlTitle("");
    setTlSummary("");
    setTlMetricsRaw("");
    setTlWeight("");
    setShowTimelineForm(false);
  };

  const handleAddPreventive = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pet || !recTitle.trim()) return;

    addPetHealthRecord(pet.id, {
      type: recType,
      date: recDate,
      title: recTitle.trim(),
      value: recValue.trim() || undefined,
      nextDueDate: recNextDue || undefined,
      notes: recNotes.trim() || undefined,
    });

    setRecTitle("");
    setRecValue("");
    setRecNextDue("");
    setRecNotes("");
    setShowPreventiveForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold text-[#1F2A24] flex items-center gap-2">
            <PawPrint className="w-5 h-5 text-[#3E6B5C]" />
            Bienestar Animal
          </h1>
          <p className="text-xs text-[#5A665F] mt-0.5">
            Historial clínico real, pendientes por documentar y convivencia segura.
          </p>
        </div>
        <span className="text-[11px] font-semibold bg-[#FDF3E7] text-[#9A4E16] border border-[#F0D4B2] px-2.5 py-1 rounded-full shrink-0">
          {totalPendingAllPets}/{totalChecksAllPets} pendientes
        </span>
      </div>

      {/* Pet Selector Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {state.pets.map((p) => {
          const active = p.id === pet?.id;
          const age = calculatePetExactAge(p.birthDate);
          const openPending = p.pendingChecks.filter((c) => !c.completed).length;
          const hasUrgent = p.activeAlerts.some((a) => a.urgentBanner);

          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedPetId(p.id);
                setShowTimelineForm(false);
                setShowPreventiveForm(false);
              }}
              className={`p-3 rounded-2xl border text-left transition relative ${
                active
                  ? "bg-[#3E6B5C] text-white border-[#3E6B5C] shadow-xs"
                  : "bg-white text-[#1F2A24] border-[#E7E2DA]"
              }`}
            >
              {hasUrgent && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#C0503A] border-2 border-[#FAF8F5]"
                  title="Alerta prioritaria activa"
                />
              )}
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">{p.name}</span>
                <span className="text-base">{p.species === "dog" ? "🐶" : "🐱"}</span>
              </div>
              <p
                className={`text-[11px] mt-0.5 ${
                  active ? "text-white/85" : "text-[#5A665F]"
                }`}
              >
                {age.formatted} {p.isSenior ? "· Senior" : ""}
              </p>
              <p
                className={`text-[10px] mt-1 font-medium ${
                  active ? "text-white/75" : "text-[#8A4B16]"
                }`}
              >
                {openPending} pend.
              </p>
            </button>
          );
        })}
      </div>

      {pet && petExactAge && (
        <>
          {/* Compact Clinical Identity Header */}
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#1F2A24]">
                  {pet.name} · {pet.species === "dog" ? "Canina" : "Felina"} · {pet.sex}
                </h2>
                <p className="text-xs text-[#5A665F] mt-0.5">
                  Nac. {pet.birthDate} ({petExactAge.formatted}) · Esterilización:{" "}
                  <strong className="text-[#1F2A24]">
                    {pet.sterilized === "si"
                      ? "Sí"
                      : pet.sterilized === "no"
                      ? "No"
                      : "Por confirmar"}
                  </strong>
                </p>
              </div>
              <span className="text-[11px] font-bold bg-[#EAF2EF] text-[#2F5347] px-2.5 py-1 rounded-full shrink-0">
                {pet.weightDisplay}
              </span>
            </div>
            <p className="text-xs text-[#36423B] leading-relaxed">{pet.temperament}</p>
          </section>

          {/* Prominent Urgent Banner (Mara Neurological / Tail Alert) */}
          {urgentAlert && (
            <section className="rounded-3xl bg-[#FFF2EE] border-2 border-[#D96B52] p-4 space-y-2.5 shadow-xs">
              <div className="flex items-start gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-[#C0503A] text-white flex items-center justify-center shrink-0">
                  <Siren className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#C0503A] text-white px-2 py-0.5 rounded-full">
                      {urgentAlert.dateLabel || "Prioridad Alta"}
                    </span>
                    <span className="text-xs font-bold text-[#8E2A17]">
                      {urgentAlert.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#5C1A0E] mt-1">
                    {urgentAlert.title}
                  </h3>
                  <p className="text-xs text-[#6E2B1F] mt-1 leading-relaxed">
                    {urgentAlert.summary}
                  </p>
                  {urgentAlert.actionRequired && (
                    <p className="text-xs font-semibold text-[#8E2A17] mt-1.5 bg-white/80 rounded-xl p-2.5 border border-[#F3C5BA]">
                      Acción prioritaria: {urgentAlert.actionRequired}
                    </p>
                  )}
                </div>
              </div>

              {pet.id === "pet-mara" && (
                <div className="pt-2 border-t border-[#F3C5BA]">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#8E2A17] mb-1">
                    Signos de urgencia veterinaria inmediata
                  </p>
                  <ul className="space-y-1">
                    {MARA_EMERGENCY_SIGNS.map((sign, i) => (
                      <li key={i} className="text-[11px] text-[#6E2B1F] flex items-start gap-1.5">
                        <span className="font-bold text-[#C0503A]">!</span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Inner Module Tabs */}
          <div className="grid grid-cols-5 gap-1 bg-[#EFECE6] p-1 rounded-2xl">
            {(
              [
                { id: "alertas", label: "Alertas", icon: AlertTriangle },
                { id: "timeline", label: "Historial", icon: Clock },
                {
                  id: "pendientes",
                  label: `Pend.(${petTotalChecks - petCompletedChecks})`,
                  icon: ClipboardList,
                },
                { id: "convivencia", label: "Niños", icon: ShieldCheck },
                { id: "entreno", label: "Entreno", icon: Dumbbell },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex flex-col items-center justify-center gap-0.5 py-2 px-0.5 rounded-xl text-[10px] font-semibold transition ${
                    active
                      ? "bg-white text-[#1F2A24] shadow-2xs"
                      : "text-[#5A665F]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="truncate max-w-full">{label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Active Alerts & Senior Pain Checklist */}
          {activeTab === "alertas" && (
            <div className="space-y-3">
              {pet.activeAlerts.map((alert) => (
                <article
                  key={alert.id}
                  className={`rounded-3xl p-4 border space-y-2 ${
                    alert.priority === "high"
                      ? "bg-[#FFF9F7] border-[#F0C9BF]"
                      : "bg-white border-[#E7E2DA]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#3E6B5C]">
                      {alert.category}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        alert.priority === "high"
                          ? "bg-[#C0503A] text-white"
                          : alert.priority === "medium"
                          ? "bg-[#FDF3E7] text-[#9A4E16]"
                          : "bg-[#EAF2EF] text-[#2F5347]"
                      }`}
                    >
                      {alert.priority === "high"
                        ? "Prioridad Alta"
                        : alert.priority === "medium"
                        ? "Seguimiento"
                        : "Preventivo"}
                      {alert.dateLabel ? ` · ${alert.dateLabel}` : ""}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#1F2A24]">{alert.title}</h3>
                  <p className="text-xs text-[#36423B] leading-relaxed">{alert.summary}</p>
                  {alert.actionRequired && (
                    <p className="text-xs text-[#2F5347] bg-[#EAF2EF]/70 rounded-xl p-2.5">
                      <strong>Qué vigilar:</strong> {alert.actionRequired}
                    </p>
                  )}
                </article>
              ))}

              {/* Senior Pain Checklist (Mara) */}
              {pet.isSenior && pet.seniorPainChecklist && (
                <section className="bg-[#FDF8F2] rounded-3xl p-4 border border-[#F0D4B2] space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#8A4B16]">
                        Semáforo semanal de movilidad y dolor — {pet.name}
                      </h3>
                      <p className="text-[11px] text-[#7A5636]">
                        Guía WSAVA/AAHA para seguimiento en casa.
                      </p>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#C0503A] text-white shrink-0">
                      {painCheckedCount}/{pet.seniorPainChecklist.length}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {pet.seniorPainChecklist.map((item) => (
                      <label
                        key={item.id}
                        className={`flex items-start gap-3 p-3 rounded-2xl border cursor-pointer transition ${
                          item.checked
                            ? "bg-white border-[#D46A4E]"
                            : "bg-white/70 border-[#EFE2D2]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={() => toggleSeniorPainItem(pet.id, item.id)}
                          className="mt-0.5 w-4 h-4 accent-[#D46A4E]"
                        />
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-[#1F2A24]">{item.label}</p>
                          <p className="text-[11px] text-[#5A665F]">{item.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {/* TAB 2: Clinical Timeline + Preventive Logs */}
          {activeTab === "timeline" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
                  Línea de tiempo clínica ({pet.clinicalTimeline.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setShowTimelineForm((v) => !v)}
                  className="text-xs font-semibold text-white bg-[#3E6B5C] px-3 py-1.5 rounded-full flex items-center gap-1"
                >
                  {showTimelineForm ? (
                    <X className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                  {showTimelineForm ? "Cerrar" : "Nuevo examen"}
                </button>
              </div>

              {showTimelineForm && (
                <form
                  onSubmit={handleAddTimeline}
                  className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-3"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#5A665F] mb-1">
                        Tipo
                      </label>
                      <select
                        value={tlType}
                        onChange={(e) =>
                          setTlType(e.target.value as ClinicalTimelineType)
                        }
                        className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-2 text-xs"
                      >
                        {Object.entries(TIMELINE_TYPE_META).map(([k, meta]) => (
                          <option key={k} value={k}>
                            {meta.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#5A665F] mb-1">
                        Fecha
                      </label>
                      <input
                        type="date"
                        value={tlDate}
                        onChange={(e) => setTlDate(e.target.value)}
                        className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    required
                    value={tlTitle}
                    onChange={(e) => setTlTitle(e.target.value)}
                    placeholder="Título (ej. Eco abdominal de control / Valoración neurológica)"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                  />

                  <textarea
                    rows={3}
                    required
                    value={tlSummary}
                    onChange={(e) => setTlSummary(e.target.value)}
                    placeholder="Hallazgos principales y recomendaciones del veterinario"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={tlMetricsRaw}
                      onChange={(e) => setTlMetricsRaw(e.target.value)}
                      placeholder="Valores clave separados por coma"
                      className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={tlWeight}
                      onChange={(e) => setTlWeight(e.target.value)}
                      placeholder="Peso ese día (ej. 26 kg)"
                      className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#3E6B5C] text-white text-xs font-semibold py-2.5 rounded-xl"
                  >
                    Agregar a línea de tiempo de {pet.name}
                  </button>
                </form>
              )}

              {/* Chronological Clinical Timeline */}
              <div className="space-y-2.5 relative pl-3 border-l-2 border-[#E2DDD4]">
                {pet.clinicalTimeline.map((entry) => {
                  const Meta = TIMELINE_TYPE_META[entry.type];
                  const Icon = Meta.icon;
                  return (
                    <article
                      key={entry.id}
                      className="bg-white rounded-2xl p-3.5 border border-[#E7E2DA] shadow-2xs space-y-2 relative"
                    >
                      <span className="absolute -left-[19px] top-4 w-3 h-3 rounded-full bg-[#3E6B5C] border-2 border-[#FAF8F5]" />
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3E6B5C] bg-[#EAF2EF] px-2.5 py-0.5 rounded-full">
                          <Icon className="w-3 h-3" />
                          {Meta.label}
                        </span>
                        <div className="flex items-center gap-1.5 text-[11px] text-[#7B8780]">
                          {entry.weightAtDate && (
                            <span className="bg-[#FAF8F5] px-2 py-0.5 rounded-full border border-[#EFECE6] font-medium text-[#1F2A24]">
                              {entry.weightAtDate}
                            </span>
                          )}
                          <span className="font-mono font-semibold text-[#5A665F]">
                            {entry.date}
                          </span>
                        </div>
                      </div>

                      <h4 className="text-xs font-bold text-[#1F2A24]">{entry.title}</h4>
                      <p className="text-xs text-[#36423B] leading-relaxed">
                        {entry.summary}
                      </p>

                      {entry.keyMetrics && entry.keyMetrics.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {entry.keyMetrics.map((metric, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-semibold bg-[#FAF8F5] text-[#2F5347] border border-[#E2DDD4] px-2 py-0.5 rounded-lg"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {/* Preventive Health Records (Weight, Vaccines, Deworming) */}
              <div className="pt-2 border-t border-[#E7E2DA] space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
                    Control preventivo (peso, vacunas, desparasitación)
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowPreventiveForm((v) => !v)}
                    className="text-xs font-semibold text-[#3E6B5C] bg-[#EAF2EF] px-3 py-1 rounded-full flex items-center gap-1"
                  >
                    {showPreventiveForm ? (
                      <X className="w-3 h-3" />
                    ) : (
                      <Plus className="w-3 h-3" />
                    )}
                    {showPreventiveForm ? "Cerrar" : "Registrar"}
                  </button>
                </div>

                {showPreventiveForm && (
                  <form
                    onSubmit={handleAddPreventive}
                    className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2.5"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={recType}
                        onChange={(e) =>
                          setRecType(e.target.value as PetHealthRecord["type"])
                        }
                        className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-2 text-xs"
                      >
                        {Object.entries(RECORD_TYPE_META).map(([k, meta]) => (
                          <option key={k} value={k}>
                            {meta.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="date"
                        value={recDate}
                        onChange={(e) => setRecDate(e.target.value)}
                        className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-2 text-xs"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      value={recTitle}
                      onChange={(e) => setRecTitle(e.target.value)}
                      placeholder="Ej. Vacuna anual / Control peso / Desparasitación"
                      className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={recValue}
                        onChange={(e) => setRecValue(e.target.value)}
                        placeholder="Valor (ej. 26 kg)"
                        className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                      />
                      <input
                        type="date"
                        value={recNextDue}
                        onChange={(e) => setRecNextDue(e.target.value)}
                        className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                      />
                    </div>
                    <input
                      type="text"
                      value={recNotes}
                      onChange={(e) => setRecNotes(e.target.value)}
                      placeholder="Notas opcionales"
                      className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="w-full bg-[#3E6B5C] text-white text-xs font-semibold py-2.5 rounded-xl"
                    >
                      Guardar registro preventivo
                    </button>
                  </form>
                )}

                {pet.healthRecords.map((rec) => {
                  const Meta = RECORD_TYPE_META[rec.type];
                  const Icon = Meta.icon;
                  return (
                    <div
                      key={rec.id}
                      className="bg-white rounded-2xl p-3 border border-[#E7E2DA] flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-xl bg-[#EAF2EF] text-[#3E6B5C] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-[#1F2A24] truncate">
                            {rec.title}
                          </p>
                          <span className="text-[11px] text-[#7B8780] shrink-0">
                            {rec.date}
                          </span>
                        </div>
                        {rec.value && (
                          <p className="text-xs font-semibold text-[#3E6B5C]">
                            {rec.value}
                          </p>
                        )}
                        {rec.notes && (
                          <p className="text-[11px] text-[#5A665F] mt-0.5">{rec.notes}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: Interactive Pending Clinical Checks */}
          {activeTab === "pendientes" && (
            <section className="space-y-3">
              <div className="bg-white rounded-2xl p-3.5 border border-[#E7E2DA] flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#1F2A24]">
                    Pendientes clínicos por documentar — {pet.name}
                  </p>
                  <p className="text-[11px] text-[#5A665F]">
                    Lo que anotes aquí se inyecta automáticamente en el Asesor IA.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#3E6B5C] bg-[#EAF2EF] px-2.5 py-1 rounded-full shrink-0">
                  {petCompletedChecks}/{petTotalChecks}
                </span>
              </div>

              <div className="space-y-2.5">
                {pet.pendingChecks.map((check) => (
                  <div
                    key={check.id}
                    className={`rounded-2xl p-3.5 border transition space-y-2 ${
                      check.completed
                        ? "bg-[#F6FAF8] border-[#CBE0D8]"
                        : "bg-white border-[#E7E2DA]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => togglePetPendingCheck(pet.id, check.id)}
                      className="w-full flex items-start gap-2.5 text-left"
                    >
                      {check.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-xs font-semibold leading-relaxed ${
                          check.completed
                            ? "text-[#2F5347] line-through decoration-[#3E6B5C]/50"
                            : "text-[#1F2A24]"
                        }`}
                      >
                        {check.prompt}
                      </span>
                    </button>

                    <div className="pl-7">
                      <input
                        type="text"
                        value={check.answerNote}
                        onChange={(e) =>
                          updatePetPendingCheckNote(pet.id, check.id, e.target.value)
                        }
                        placeholder="Anota aquí el dato, medicamento, fecha o resultado..."
                        className="w-full rounded-xl border border-[#E2DDD4] bg-[#FAF8F5] px-3 py-2 text-xs text-[#1F2A24] placeholder:text-[#8E9992] focus:outline-none focus:border-[#3E6B5C]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* TAB 4: Tailored Child-Pet Safe Coexistence Protocol */}
          {activeTab === "convivencia" && (
            <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-3">
              <div className="space-y-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  Protocolo personalizado para {pet.name} (Mariana y Segundo Bebé)
                </h3>
                <p className="text-xs text-[#5A665F] leading-relaxed">
                  {pet.coexistenceProtocol.summary}
                </p>
              </div>

              <div className="space-y-2.5">
                {pet.coexistenceProtocol.points.map((proto) => (
                  <div
                    key={proto.title}
                    className="rounded-2xl bg-[#FAF8F5] p-3.5 border border-[#EFECE6]"
                  >
                    <p className="text-xs font-bold text-[#1F2A24]">{proto.title}</p>
                    <p className="text-xs text-[#5A665F] mt-1 leading-relaxed">
                      {proto.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* TAB 5: Rutina, Cepillado, Entrenamiento y Reglas para Visitas (Notion Dashboard) */}
          {activeTab === "entreno" && (
            <div className="space-y-4">
              {/* Shareable Visitor Rules */}
              <section className="bg-[#EAF2EF]/75 rounded-3xl p-4 border border-[#CBE0D8] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#2F5347]">
                    Reglas para Visitas (WhatsApp)
                  </h3>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(PET_VISITOR_RULES_TEXT);
                        setCopiedVisitorRules(true);
                        setTimeout(() => setCopiedVisitorRules(false), 2000);
                      } catch {}
                    }}
                    className="text-[11px] font-semibold bg-white text-[#2F5347] px-3 py-1 rounded-full flex items-center gap-1 shadow-2xs"
                  >
                    {copiedVisitorRules ? (
                      <>
                        <Check className="w-3 h-3" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copiar reglas
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#1F2A24] leading-relaxed">
                  Ignorar a Arya y Mara los primeros 30–60 s al entrar, premiar solo 4 patas en el suelo, no dar comida sin preguntar y respetar el descanso de Mara y Micaela.
                </p>
              </section>

              {/* Grooming Checklist for Selected Pet */}
              <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C]">
                  Cepillado e higiene semanal — {pet.name}
                </h3>
                <div className="space-y-2">
                  {state.petTraining.groomingTasks
                    .filter((t) => t.petId === pet.id)
                    .map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => togglePetGroomingTask(task.id)}
                        className={`w-full text-left p-3 rounded-2xl border flex items-start gap-2.5 transition ${
                          task.doneThisWeek
                            ? "bg-[#F6FAF8] border-[#CBE0D8]"
                            : "bg-[#FAF8F5] border-[#EFECE6]"
                        }`}
                      >
                        {task.doneThisWeek ? (
                          <CheckCircle2 className="w-4 h-4 text-[#3E6B5C] shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#9AA69F] shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-[#1F2A24]">
                            {task.label}
                          </p>
                          <p className="text-[10px] text-[#5A665F]">
                            Frecuencia: {task.frequency}
                          </p>
                        </div>
                      </button>
                    ))}
                </div>
              </section>

              {/* Arya Over-excitement & Desensitization Protocol */}
              {pet.id === "pet-arya" && (
                <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#B85D19]">
                    Protocolo anti-sobreexcitación y desensibilización (Arya)
                  </h3>
                  <div className="space-y-2 text-xs text-[#36423B]">
                    <div className="rounded-2xl bg-[#FAF8F5] p-3 border border-[#EFECE6]">
                      <p className="font-bold text-[#1F2A24]">Al llegar a casa o con visitas</p>
                      <p className="mt-1">
                        Ignorar 30–60 s (no hablar, no mirar, no tocar). Saludar solo cuando tenga las 4 patas en el suelo. Con visitas: correa corta o comando «a tu cama» + «quieta» antes de abrir.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#FAF8F5] p-3 border border-[#EFECE6]">
                      <p className="font-bold text-[#1F2A24]">Desensibilización (celadores / restaurantes)</p>
                      <p className="mt-1">
                        1) Carro apagado → premiar calma. 2) Ver personas de lejos → premiar silencio. 3) Si ladra, aumentar distancia sin regaño y reintentar. 4) En restaurante: practicar «quieta» y «mira aquí» primero en casa.
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* Clinical Safety Note on Jumps/Obstacles */}
              {(pet.id === "pet-mara" || pet.id === "pet-micaela") && (
                <div className="rounded-2xl bg-[#FFF3EF] border border-[#F0C2B5] p-3 text-xs text-[#7D2414]">
                  <strong>Adaptación clínica importante:</strong> Evitar saltos, obstáculos altos o trucos de giro/rodar con{" "}
                  <strong>{pet.name}</strong> ({pet.id === "pet-mara" ? "alerta neurológica/cola y artrosis bilateral" : "antecedente de cirugía de ligamentos en pata trasera derecha"}). Priorizar olfato suave y calma.
                </div>
              )}

              {/* Training Goals Tracker */}
              <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C]">
                  Objetivos de entrenamiento (toca estado para cambiar)
                </h3>
                <div className="space-y-2">
                  {state.petTraining.goals.map((goal) => {
                    const st = TRAINING_STATUS_META[goal.status];
                    return (
                      <div
                        key={goal.id}
                        className="rounded-2xl bg-[#FAF8F5] p-3 border border-[#EFECE6] space-y-1"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold text-[#3E6B5C]">
                              {goal.petNames}
                            </span>
                            <p className="text-xs font-bold text-[#1F2A24]">
                              {goal.objective}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => cyclePetGoalStatus(goal.id)}
                            className={`text-[10px] font-bold px-2.5 py-1 rounded-full border shrink-0 ${st.cls}`}
                          >
                            {st.label}
                          </button>
                        </div>
                        <p className="text-[11px] text-[#5A665F]">{goal.technique}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 10 Commands Tracker */}
              <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
                  Comandos base (10 pasos — rutina 5–10 min/día)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {state.petTraining.commands.map((cmd) => {
                    const st = TRAINING_STATUS_META[cmd.status];
                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        onClick={() => cyclePetCommandStatus(cmd.id)}
                        className="text-left p-2.5 rounded-2xl bg-[#FAF8F5] border border-[#EFECE6] flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#1F2A24] truncate">
                            {cmd.name}
                          </p>
                          <p className="text-[10px] text-[#5A665F] truncate">
                            {cmd.purpose}
                          </p>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${st.cls}`}
                        >
                          {st.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Weekly Schedule Table */}
              <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
                  Rutina semanal orientativa (Lun–Dom)
                </h3>
                <div className="space-y-1.5">
                  {PET_WEEKLY_ROUTINE_TABLE.map((row) => (
                    <div
                      key={row.day}
                      className="rounded-xl bg-[#FAF8F5] border border-[#EFECE6] p-2.5 text-[11px]"
                    >
                      <span className="font-bold text-[#3E6B5C] mr-1.5">{row.day}:</span>
                      <span className="text-[#1F2A24]">{row.morning}</span> ·{" "}
                      <span className="text-[#5A665F]">{row.afternoon}</span> ·{" "}
                      <span className="text-[#8A4B16]">{row.extra}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </>
      )}
    </div>
  );
}
