"use client";

import React, { useMemo, useState } from "react";
import {
  Stethoscope,
  Syringe,
  TrendingUp,
  ShieldAlert,
  CheckCircle2,
  Circle,
  Plus,
  X,
  Trash2,
  Pencil,
  Check,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { calculateExactAge, calculateSecondBabyStatus } from "@/lib/age";
import { ChildAllergy } from "@/types/family";

type HealthTab = "vacunas" | "crecimiento" | "alergias";

export default function SaludPediatricaPage() {
  const {
    state,
    updateChildHealthMeta,
    toggleChildVaccine,
    updateChildVaccineDetails,
    addChildGrowthLog,
    addChildAllergy,
    deleteChildAllergy,
  } = useFamily();

  const [selectedChildId, setSelectedChildId] = useState(
    state.children[0]?.id || "child-mariana"
  );
  const [activeTab, setActiveTab] = useState<HealthTab>("vacunas");

  // Edit header meta
  const [editingMeta, setEditingMeta] = useState(false);
  const [bloodType, setBloodType] = useState("");
  const [eps, setEps] = useState("");
  const [pediatrician, setPediatrician] = useState("");
  const [emergencyNotes, setEmergencyNotes] = useState("");

  // Growth log form
  const [showGrowthForm, setShowGrowthForm] = useState(false);
  const [grDate, setGrDate] = useState(new Date().toISOString().slice(0, 10));
  const [grAgeLabel, setGrAgeLabel] = useState("");
  const [grWeight, setGrWeight] = useState("");
  const [grHeight, setGrHeight] = useState("");
  const [grHead, setGrHead] = useState("");
  const [grWeightPct, setGrWeightPct] = useState("");
  const [grHeightPct, setGrHeightPct] = useState("");
  const [grNotes, setGrNotes] = useState("");

  // Allergy form
  const [showAllergyForm, setShowAllergyForm] = useState(false);
  const [algName, setAlgName] = useState("");
  const [algCat, setAlgCat] = useState<ChildAllergy["category"]>("alimento");
  const [algSev, setAlgSev] = useState<ChildAllergy["severity"]>("leve");
  const [algNotes, setAlgNotes] = useState("");

  const child =
    state.children.find((c) => c.id === selectedChildId) ?? state.children[0];
  const profile = child?.healthProfile;

  const appliedVaccinesCount = useMemo(
    () => profile?.vaccines.filter((v) => v.applied).length ?? 0,
    [profile?.vaccines]
  );
  const totalVaccinesCount = profile?.vaccines.length ?? 0;

  const openMetaEdit = () => {
    setBloodType(profile?.bloodType || "");
    setEps(profile?.epsOrInsurance || "");
    setPediatrician(profile?.pediatrician || "");
    setEmergencyNotes(profile?.emergencyNotes || "");
    setEditingMeta(true);
  };

  const saveMetaEdit = () => {
    if (!child) return;
    updateChildHealthMeta(child.id, {
      bloodType: bloodType.trim() || "Por confirmar",
      epsOrInsurance: eps.trim(),
      pediatrician: pediatrician.trim(),
      emergencyNotes: emergencyNotes.trim(),
    });
    setEditingMeta(false);
  };

  const handleAddGrowth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!child || !grAgeLabel.trim()) return;
    addChildGrowthLog(child.id, {
      date: grDate,
      ageLabel: grAgeLabel.trim(),
      weightKg: grWeight ? parseFloat(grWeight.replace(",", ".")) : undefined,
      heightCm: grHeight ? parseFloat(grHeight.replace(",", ".")) : undefined,
      headCircumferenceCm: grHead ? parseFloat(grHead.replace(",", ".")) : undefined,
      weightPercentile: grWeightPct.trim() || undefined,
      heightPercentile: grHeightPct.trim() || undefined,
      notes: grNotes.trim() || undefined,
    });
    setGrAgeLabel("");
    setGrWeight("");
    setGrHeight("");
    setGrHead("");
    setGrWeightPct("");
    setGrHeightPct("");
    setGrNotes("");
    setShowGrowthForm(false);
  };

  const handleAddAllergy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!child || !algName.trim()) return;
    addChildAllergy(child.id, {
      allergen: algName.trim(),
      category: algCat,
      severity: algSev,
      reactionNotes: algNotes.trim() || "Sin notas adicionales",
    });
    setAlgName("");
    setAlgNotes("");
    setShowAllergyForm(false);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-[#1F2A24] flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-[#3E6B5C]" />
          Salud Pediátrica (PAI Colombia)
        </h1>
        <p className="text-xs text-[#5A665F] mt-0.5">
          Esquema de vacunación PAI, controles de crecimiento OMS y alergias.
        </p>
      </div>

      {/* Child Switcher */}
      <div className="grid grid-cols-2 gap-2">
        {state.children.map((c) => {
          const active = c.id === child?.id;
          const subtitle =
            c.status === "born" && c.birthDate
              ? calculateExactAge(c.birthDate).formattedShort
              : calculateSecondBabyStatus(c).formattedStatus;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSelectedChildId(c.id);
                setEditingMeta(false);
                setShowGrowthForm(false);
                setShowAllergyForm(false);
              }}
              className={`p-3 rounded-2xl border text-left transition ${
                active
                  ? "bg-[#3E6B5C] text-white border-[#3E6B5C] shadow-xs"
                  : "bg-white text-[#1F2A24] border-[#E7E2DA]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">{c.name}</span>
                <span className="text-lg">{c.avatarEmoji}</span>
              </div>
              <p
                className={`text-[11px] mt-0.5 truncate ${
                  active ? "text-white/85" : "text-[#5A665F]"
                }`}
              >
                {subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {child && profile && (
        <>
          {/* Clinical Header Card */}
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <h2 className="text-sm font-bold text-[#1F2A24]">
                  Ficha médica de {child.name}
                </h2>
                <p className="text-xs text-[#5A665F]">
                  RH / Grupo: <strong className="text-[#1F2A24]">{profile.bloodType || "Por confirmar"}</strong> ·{" "}
                  EPS: <strong className="text-[#1F2A24]">{profile.epsOrInsurance || "Por definir"}</strong>
                </p>
                {profile.pediatrician && (
                  <p className="text-xs text-[#5A665F]">
                    Pediatra: <strong className="text-[#1F2A24]">{profile.pediatrician}</strong>
                  </p>
                )}
              </div>

              {!editingMeta ? (
                <button
                  type="button"
                  onClick={openMetaEdit}
                  className="p-2 rounded-xl bg-[#FAF8F5] text-[#3E6B5C] border border-[#E7E2DA]"
                  aria-label="Editar datos médicos"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={saveMetaEdit}
                  className="flex items-center gap-1 text-xs font-semibold bg-[#3E6B5C] text-white px-3 py-1.5 rounded-xl"
                >
                  <Check className="w-3.5 h-3.5" /> Guardar
                </button>
              )}
            </div>

            {editingMeta && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#F1EDE6]">
                <input
                  type="text"
                  value={bloodType}
                  onChange={(e) => setBloodType(e.target.value)}
                  placeholder="Grupo sanguíneo (ej. O+)"
                  className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={eps}
                  onChange={(e) => setEps(e.target.value)}
                  placeholder="EPS / Medicina Prepagada"
                  className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={pediatrician}
                  onChange={(e) => setPediatrician(e.target.value)}
                  placeholder="Nombre y contacto del pediatra"
                  className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs sm:col-span-2"
                />
                <input
                  type="text"
                  value={emergencyNotes}
                  onChange={(e) => setEmergencyNotes(e.target.value)}
                  placeholder="Notas de emergencia o antecedentes"
                  className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs sm:col-span-2"
                />
              </div>
            )}
          </section>

          {/* Inner Tabs */}
          <div className="grid grid-cols-3 gap-1.5 bg-[#EFECE6] p-1 rounded-2xl">
            {(
              [
                {
                  id: "vacunas",
                  label: `PAI (${appliedVaccinesCount}/${totalVaccinesCount})`,
                  icon: Syringe,
                },
                {
                  id: "crecimiento",
                  label: `Crecimiento (${profile.growthLogs.length})`,
                  icon: TrendingUp,
                },
                {
                  id: "alergias",
                  label: `Alergias (${profile.allergies.length})`,
                  icon: ShieldAlert,
                },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex items-center justify-center gap-1 py-2 px-1 rounded-xl text-[11px] font-semibold transition ${
                  activeTab === id
                    ? "bg-white text-[#1F2A24] shadow-2xs"
                    : "text-[#5A665F]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </div>

          {/* TAB 1: Vacunas PAI Colombia */}
          {activeTab === "vacunas" && (
            <div className="space-y-2.5">
              {profile.vaccines.map((vac) => (
                <div
                  key={vac.id}
                  className={`rounded-2xl p-3.5 border transition space-y-2 ${
                    vac.applied
                      ? "bg-[#F6FAF8] border-[#CBE0D8]"
                      : "bg-white border-[#E7E2DA]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleChildVaccine(child.id, vac.id)}
                    className="w-full flex items-start gap-2.5 text-left"
                  >
                    {vac.applied ? (
                      <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wide bg-[#EAF2EF] text-[#2F5347] px-2 py-0.5 rounded-full">
                          {vac.ageStage}
                        </span>
                        {vac.appliedDate && (
                          <span className="text-[11px] font-mono text-[#5A665F]">
                            {vac.appliedDate}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-[#1F2A24] mt-1">{vac.name}</p>
                      <p className="text-[11px] text-[#5A665F]">{vac.protectsAgainst}</p>
                    </div>
                  </button>

                  <div className="pl-7 grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={vac.appliedDate || ""}
                      onChange={(e) =>
                        updateChildVaccineDetails(child.id, vac.id, {
                          appliedDate: e.target.value,
                        })
                      }
                      className="rounded-xl border border-[#E2DDD4] bg-white px-2.5 py-1.5 text-[11px]"
                    />
                    <input
                      type="text"
                      value={vac.notes || ""}
                      onChange={(e) =>
                        updateChildVaccineDetails(child.id, vac.id, {
                          notes: e.target.value,
                        })
                      }
                      placeholder="Lote / reacción / nota"
                      className="rounded-xl border border-[#E2DDD4] bg-white px-2.5 py-1.5 text-[11px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: Controles de Crecimiento y Percentiles OMS */}
          {activeTab === "crecimiento" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
                  Controles pediátricos (OMS)
                </p>
                <button
                  type="button"
                  onClick={() => setShowGrowthForm((v) => !v)}
                  className="text-xs font-semibold text-white bg-[#3E6B5C] px-3 py-1.5 rounded-full flex items-center gap-1"
                >
                  {showGrowthForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  {showGrowthForm ? "Cerrar" : "Nuevo control"}
                </button>
              </div>

              {showGrowthForm && (
                <form
                  onSubmit={handleAddGrowth}
                  className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2.5"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={grDate}
                      onChange={(e) => setGrDate(e.target.value)}
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={grAgeLabel}
                      onChange={(e) => setGrAgeLabel(e.target.value)}
                      placeholder="Edad (ej. 22 meses)"
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={grWeight}
                      onChange={(e) => setGrWeight(e.target.value)}
                      placeholder="Peso (kg)"
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={grHeight}
                      onChange={(e) => setGrHeight(e.target.value)}
                      placeholder="Talla (cm)"
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={grHead}
                      onChange={(e) => setGrHead(e.target.value)}
                      placeholder="PC (cm)"
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-2 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={grWeightPct}
                      onChange={(e) => setGrWeightPct(e.target.value)}
                      placeholder="Percentil peso (ej. P50)"
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={grHeightPct}
                      onChange={(e) => setGrHeightPct(e.target.value)}
                      placeholder="Percentil talla (ej. P60)"
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={grNotes}
                    onChange={(e) => setGrNotes(e.target.value)}
                    placeholder="Observaciones del pediatra, hitos o recomendaciones"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#3E6B5C] text-white text-xs font-semibold py-2.5 rounded-xl"
                  >
                    Guardar control de crecimiento
                  </button>
                </form>
              )}

              <div className="space-y-2.5">
                {profile.growthLogs.length === 0 ? (
                  <p className="bg-white rounded-2xl p-4 border border-[#E7E2DA] text-xs text-[#5A665F] text-center">
                    Aún no hay controles de crecimiento registrados para {child.name}.
                  </p>
                ) : (
                  profile.growthLogs.map((log) => (
                    <article
                      key={log.id}
                      className="bg-white rounded-2xl p-3.5 border border-[#E7E2DA] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#1F2A24]">
                          Control · {log.ageLabel}
                        </span>
                        <span className="text-[11px] font-mono text-[#7B8780]">
                          {log.date}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {log.weightKg && (
                          <span className="text-[11px] font-semibold bg-[#EAF2EF] text-[#2F5347] px-2.5 py-0.5 rounded-full">
                            Peso: {log.weightKg} kg {log.weightPercentile ? `(${log.weightPercentile})` : ""}
                          </span>
                        )}
                        {log.heightCm && (
                          <span className="text-[11px] font-semibold bg-[#EEF2F7] text-[#3C5A78] px-2.5 py-0.5 rounded-full">
                            Talla: {log.heightCm} cm {log.heightPercentile ? `(${log.heightPercentile})` : ""}
                          </span>
                        )}
                        {log.headCircumferenceCm && (
                          <span className="text-[11px] font-semibold bg-[#FAF8F5] text-[#5A665F] border border-[#E2DDD4] px-2.5 py-0.5 rounded-full">
                            PC: {log.headCircumferenceCm} cm
                          </span>
                        )}
                      </div>

                      {log.notes && (
                        <p className="text-xs text-[#36423B] leading-relaxed">{log.notes}</p>
                      )}
                    </article>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: Alergias y Alertas */}
          {activeTab === "alergias" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
                  Alergias y alertas médicas
                </p>
                <button
                  type="button"
                  onClick={() => setShowAllergyForm((v) => !v)}
                  className="text-xs font-semibold text-white bg-[#3E6B5C] px-3 py-1.5 rounded-full flex items-center gap-1"
                >
                  {showAllergyForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  {showAllergyForm ? "Cerrar" : "Agregar"}
                </button>
              </div>

              {showAllergyForm && (
                <form
                  onSubmit={handleAddAllergy}
                  className="bg-white rounded-3xl p-4 border border-[#E7E2DA] space-y-2.5"
                >
                  <input
                    type="text"
                    required
                    value={algName}
                    onChange={(e) => setAlgName(e.target.value)}
                    placeholder="Alérgeno (ej. huevo, penicilina, ácaros)"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={algCat}
                      onChange={(e) =>
                        setAlgCat(e.target.value as ChildAllergy["category"])
                      }
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-2 text-xs"
                    >
                      <option value="alimento">Alimento</option>
                      <option value="medicamento">Medicamento</option>
                      <option value="ambiental">Ambiental</option>
                      <option value="otro">Otro</option>
                    </select>
                    <select
                      value={algSev}
                      onChange={(e) =>
                        setAlgSev(e.target.value as ChildAllergy["severity"])
                      }
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-2 text-xs"
                    >
                      <option value="leve">Leve</option>
                      <option value="moderada">Moderada</option>
                      <option value="severa">Severa</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={algNotes}
                    onChange={(e) => setAlgNotes(e.target.value)}
                    placeholder="Síntomas / protocolo indicado por pediatra"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#3E6B5C] text-white text-xs font-semibold py-2.5 rounded-xl"
                  >
                    Registrar alergia
                  </button>
                </form>
              )}

              {profile.allergies.length === 0 ? (
                <div className="bg-white rounded-2xl p-4 border border-[#E7E2DA] text-xs text-[#5A665F] text-center">
                  Sin alergias registradas para {child.name}.
                </div>
              ) : (
                profile.allergies.map((alg) => (
                  <div
                    key={alg.id}
                    className="bg-[#FFF9F7] rounded-2xl p-3.5 border border-[#F0C9BF] flex items-start justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#1F2A24]">
                          {alg.allergen}
                        </span>
                        <span className="text-[10px] font-bold uppercase bg-[#C0503A] text-white px-2 py-0.5 rounded-full">
                          {alg.severity}
                        </span>
                        <span className="text-[10px] text-[#5A665F]">{alg.category}</span>
                      </div>
                      <p className="text-xs text-[#6E2B1F] mt-1">{alg.reactionNotes}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteChildAllergy(child.id, alg.id)}
                      className="p-1 text-[#A3ACA6] hover:text-red-500"
                      aria-label="Eliminar alergia"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
