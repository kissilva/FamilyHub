import React, { useState } from "react";
import {
  Stethoscope,
  CheckCircle2,
  Circle,
  Pencil,
  Plus,
  Check,
  Trash2,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import type { ChildVaccine } from "@/types/family";
import { calculateExactAge } from "@/lib/age";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Drawer } from "@/components/ui/drawer";
import { MedicalDisclaimer, MemberAvatar } from "@/components/family";

type SaludTab = "vacunas" | "crecimiento" | "ficha";

export function SaludPage({ embedded = false }: { embedded?: boolean }) {
  const {
    state,
    toggleChildVaccine,
    updateChildVaccineDetails,
    addChildGrowthLog,
    addChildAllergy,
    deleteChildAllergy,
    updateChildHealthMeta,
  } = useFamily();

  const [selectedId, setSelectedId] = useState(
    state.children[0]?.id || "child-mariana"
  );
  const [subTab, setSubTab] = useState<SaludTab>("vacunas");

  // Edit vaccine drawer
  const [editingVac, setEditingVac] = useState<ChildVaccine | null>(null);
  const [vacDate, setVacDate] = useState("");
  const [vacNotes, setVacNotes] = useState("");

  // Add growth log drawer
  const [openGrowthDrawer, setOpenGrowthDrawer] = useState(false);
  const [growthDate, setGrowthDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [growthWeight, setGrowthWeight] = useState("");
  const [growthHeight, setGrowthHeight] = useState("");
  const [growthNotes, setGrowthNotes] = useState("");

  // Add allergy form
  const [allergyName, setAllergyName] = useState("");
  const [allergyReaction, setAllergyReaction] = useState("");
  const [allergySeverity, setAllergySeverity] = useState<
    "leve" | "moderada" | "severa"
  >("leve");

  const child =
    state.children.find((c) => c.id === selectedId) ?? state.children[0];
  const profile = child?.healthProfile;
  const appliedCount = profile?.vaccines.filter((v) => v.applied).length ?? 0;

  const handleSaveGrowth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!child || (!growthWeight.trim() && !growthHeight.trim())) return;
    addChildGrowthLog(child.id, {
      date: growthDate,
      ageLabel: child.birthDate
        ? calculateExactAge(child.birthDate).formattedShort
        : "Control",
      weightKg: growthWeight ? Number(growthWeight) : undefined,
      heightCm: growthHeight ? Number(growthHeight) : undefined,
      notes: growthNotes.trim() || "Control de crecimiento registrado.",
    });
    setGrowthWeight("");
    setGrowthHeight("");
    setGrowthNotes("");
    setOpenGrowthDrawer(false);
  };

  const handleAddAllergy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!child || !allergyName.trim()) return;
    addChildAllergy(child.id, {
      allergen: allergyName.trim(),
      category: "alimento",
      reactionNotes: allergyReaction.trim() || "Por vigilar",
      severity: allergySeverity,
    });
    setAllergyName("");
    setAllergyReaction("");
  };

  return (
    <div className="space-y-4">
      {!embedded && (
        <div>
          <h1 className="font-display text-xl font-bold text-[#292524] flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-[#3F6258]" />
            Salud Pediátrica (PAI Colombia)
          </h1>
          <p className="text-sm text-[#57534E] mt-0.5">
            Vacunas PAI, controles de crecimiento OMS, ficha médica y alergias.
          </p>
        </div>
      )}

      <MedicalDisclaimer />

      <div className="grid grid-cols-2 gap-2.5">
        {state.children.map((c) => {
          const active = c.id === child?.id;
          const memberKey = c.id === "child-mariana" ? "mariana" : "baby";
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`min-h-14 p-2.5 rounded-2xl border flex items-center gap-2.5 text-left transition ${
                active
                  ? "bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-[var(--shadow-card)]"
                  : "bg-[var(--surface-card)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              <MemberAvatar member={memberKey} size="sm" />
              <span className="font-display text-sm font-bold truncate">
                {c.name}
              </span>
            </button>
          );
        })}
      </div>

      {child && profile && (
        <>
          <div className="grid grid-cols-3 gap-1.5 bg-[#F3EFE6] p-1 rounded-2xl">
            {(
              [
                {
                  id: "vacunas",
                  label: `PAI (${appliedCount}/${profile.vaccines.length})`,
                },
                {
                  id: "crecimiento",
                  label: `Crecimiento (${profile.growthLogs.length})`,
                },
                {
                  id: "ficha",
                  label: `Ficha y Alergias`,
                },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`min-h-11 rounded-xl px-2 text-xs font-semibold transition ${
                  subTab === t.id
                    ? "bg-white text-[#292524] shadow-2xs"
                    : "text-[#57534E]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {subTab === "vacunas" && (
            <div className="space-y-2">
              {profile.vaccines.map((vac) => (
                <Card key={vac.id}>
                  <CardContent className="flex items-start justify-between gap-2 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleChildVaccine(child.id, vac.id)}
                      className="flex-1 min-h-11 text-left flex items-start gap-3"
                    >
                      {vac.applied ? (
                        <CheckCircle2 className="w-5 h-5 text-[#3F6258] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#A8A29E] shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant={vac.applied ? "default" : "neutral"}>
                            {vac.ageStage}
                          </Badge>
                          {vac.appliedDate && (
                            <span className="text-xs font-clinical text-[#57534E]">
                              {vac.appliedDate}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-[#292524] mt-1">
                          {vac.name}
                        </p>
                        <p className="text-xs text-[#57534E]">
                          {vac.protectsAgainst}
                        </p>
                        {vac.notes && (
                          <p className="text-xs text-[#3F6258] mt-0.5">
                            Nota: {vac.notes}
                          </p>
                        )}
                      </div>
                    </button>

                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      aria-label="Editar fecha o lote de vacuna"
                      onClick={() => {
                        setEditingVac(vac);
                        setVacDate(vac.appliedDate || "");
                        setVacNotes(vac.notes || "");
                      }}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {subTab === "crecimiento" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-[#57534E] flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#3F6258]" />
                  Controles de peso y talla ({child.name})
                </p>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setOpenGrowthDrawer(true)}
                >
                  <Plus className="w-4 h-4" /> Registrar control
                </Button>
              </div>

              {profile.growthLogs.length === 0 ? (
                <Card>
                  <CardContent className="text-xs text-[#57534E]">
                    Aún no hay controles de peso/talla registrados. Toca “Registrar control”.
                  </CardContent>
                </Card>
              ) : (
                profile.growthLogs.map((log) => (
                  <Card key={log.id}>
                    <CardContent className="space-y-1.5 py-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge className="font-clinical">{log.date}</Badge>
                        <span className="text-xs font-clinical text-[#57534E]">
                          {log.ageLabel}
                        </span>
                      </div>
                      <p className="text-sm font-bold font-clinical text-[#292524]">
                        {log.weightKg !== undefined
                          ? `Peso: ${log.weightKg} kg`
                          : ""}
                        {log.weightKg !== undefined && log.heightCm !== undefined
                          ? " · "
                          : ""}
                        {log.heightCm !== undefined
                          ? `Talla: ${log.heightCm} cm`
                          : ""}
                      </p>
                      {log.notes && (
                        <p className="text-xs text-[#57534E]">{log.notes}</p>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}

          {subTab === "ficha" && (
            <div className="space-y-4">
              <Card>
                <CardContent className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#292524]">
                    Datos médicos básicos ({child.name})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label className="text-xs font-semibold text-[#57534E]">
                      Grupo sanguíneo y RH
                      <input
                        type="text"
                        value={profile.bloodType || ""}
                        onChange={(e) =>
                          updateChildHealthMeta(child.id, {
                            bloodType: e.target.value,
                          })
                        }
                        placeholder="Ej. O+"
                        className="mt-1 w-full min-h-11 rounded-xl border border-[#E6DFD3] bg-[#FBF8F3] px-3 font-clinical"
                      />
                    </label>
                    <label className="text-xs font-semibold text-[#57534E]">
                      EPS / Prepagada
                      <input
                        type="text"
                        value={profile.epsOrInsurance || ""}
                        onChange={(e) =>
                          updateChildHealthMeta(child.id, {
                            epsOrInsurance: e.target.value,
                          })
                        }
                        placeholder="Ej. Sura / Colsanitas"
                        className="mt-1 w-full min-h-11 rounded-xl border border-[#E6DFD3] bg-[#FBF8F3] px-3"
                      />
                    </label>
                    <label className="text-xs font-semibold text-[#57534E] sm:col-span-2">
                      Pediatra de cabecera
                      <input
                        type="text"
                        value={profile.pediatrician || ""}
                        onChange={(e) =>
                          updateChildHealthMeta(child.id, {
                            pediatrician: e.target.value,
                          })
                        }
                        placeholder="Nombre y consultorio"
                        className="mt-1 w-full min-h-11 rounded-xl border border-[#E6DFD3] bg-[#FBF8F3] px-3"
                      />
                    </label>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#292524] flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-[#B91C1C]" />
                    Alergias y alertas médicas ({profile.allergies.length})
                  </h3>

                  {profile.allergies.map((al) => (
                    <div
                      key={al.id}
                      className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3 flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#7F1D1D]">
                          {al.allergen}{" "}
                          <Badge variant="urgent">{al.severity}</Badge>
                        </p>
                        <p className="text-xs text-[#7F1D1D]/90">
                          {al.reactionNotes}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Eliminar alergia"
                        onClick={() => deleteChildAllergy(child.id, al.id)}
                        className="min-h-11 min-w-11 flex items-center justify-center text-[#B91C1C]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  <form onSubmit={handleAddAllergy} className="space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={allergyName}
                        onChange={(e) => setAllergyName(e.target.value)}
                        placeholder="Sustancia o alimento"
                        className="min-h-11 rounded-xl border border-[#E6DFD3] bg-[#FBF8F3] px-3"
                      />
                      <input
                        type="text"
                        value={allergyReaction}
                        onChange={(e) => setAllergyReaction(e.target.value)}
                        placeholder="Reacción observada"
                        className="min-h-11 rounded-xl border border-[#E6DFD3] bg-[#FBF8F3] px-3"
                      />
                      <select
                        value={allergySeverity}
                        onChange={(e) =>
                          setAllergySeverity(
                            e.target.value as "leve" | "moderada" | "severa"
                          )
                        }
                        className="min-h-11 rounded-xl border border-[#E6DFD3] bg-[#FBF8F3] px-3"
                      >
                        <option value="leve">Leve</option>
                        <option value="moderada">Moderada</option>
                        <option value="severa">Severa</option>
                      </select>
                    </div>
                    <Button type="submit" size="sm" variant="outline">
                      <Plus className="w-4 h-4" /> Añadir alergia
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </>
      )}

      {/* Drawer detalle vacuna */}
      <Drawer
        open={Boolean(editingVac)}
        onClose={() => setEditingVac(null)}
        title={editingVac?.name || "Detalle vacuna"}
      >
        {editingVac && child && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#57534E] mb-1">
                Fecha de aplicación
              </label>
              <input
                type="date"
                value={vacDate}
                onChange={(e) => setVacDate(e.target.value)}
                className="w-full min-h-11 rounded-2xl border border-[#E6DFD3] bg-white px-3.5 font-clinical"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#57534E] mb-1">
                Lote o nota pediátrica
              </label>
              <input
                type="text"
                value={vacNotes}
                onChange={(e) => setVacNotes(e.target.value)}
                placeholder="Ej. Lote ABC123, sin reacción"
                className="w-full min-h-11 rounded-2xl border border-[#E6DFD3] bg-white px-3.5"
              />
            </div>
            <Button
              type="button"
              className="w-full"
              onClick={() => {
                updateChildVaccineDetails(child.id, editingVac.id, {
                  appliedDate: vacDate || undefined,
                  notes: vacNotes.trim() || undefined,
                });
                setEditingVac(null);
              }}
            >
              <Check className="w-4 h-4" /> Guardar detalle
            </Button>
          </div>
        )}
      </Drawer>

      {/* Drawer control de crecimiento */}
      <Drawer
        open={openGrowthDrawer}
        onClose={() => setOpenGrowthDrawer(false)}
        title={`Control de crecimiento · ${child?.name || ""}`}
      >
        <form onSubmit={handleSaveGrowth} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#57534E] mb-1">
              Fecha
            </label>
            <input
              type="date"
              value={growthDate}
              onChange={(e) => setGrowthDate(e.target.value)}
              className="w-full min-h-11 rounded-2xl border border-[#E6DFD3] bg-white px-3.5 font-clinical"
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-sm font-semibold text-[#57534E] mb-1">
                Peso (kg)
              </label>
              <input
                type="number"
                step="0.1"
                value={growthWeight}
                onChange={(e) => setGrowthWeight(e.target.value)}
                placeholder="Ej. 11.4"
                className="w-full min-h-11 rounded-2xl border border-[#E6DFD3] bg-white px-3 font-clinical"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#57534E] mb-1">
                Talla (cm)
              </label>
              <input
                type="number"
                step="0.5"
                value={growthHeight}
                onChange={(e) => setGrowthHeight(e.target.value)}
                placeholder="Ej. 84"
                className="w-full min-h-11 rounded-2xl border border-[#E6DFD3] bg-white px-3 font-clinical"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#57534E] mb-1">
              Nota pediátrica (opcional)
            </label>
            <input
              type="text"
              value={growthNotes}
              onChange={(e) => setGrowthNotes(e.target.value)}
              placeholder="Ej. Percentiles estables, buen apetito"
              className="w-full min-h-11 rounded-2xl border border-[#E6DFD3] bg-white px-3.5"
            />
          </div>
          <Button type="submit" className="w-full">
            <Check className="w-4 h-4" /> Guardar control
          </Button>
        </form>
      </Drawer>
    </div>
  );
}
