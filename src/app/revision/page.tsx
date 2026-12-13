"use client";

import React, { useState } from "react";
import {
  ClipboardCheck,
  Plus,
  Baby,
  UserCheck,
  Heart,
  PawPrint,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { ReviewPillar } from "@/types/family";

const PILLAR_META: Record<
  ReviewPillar,
  {
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  hijos: {
    label: "Desarrollo de los hijos",
    subtitle: "Mariana y preparación/llegada del Segundo Bebé",
    icon: Baby,
  },
  padres: {
    label: "Hábitos personales de los padres",
    subtitle: "Paciencia, uso de celular, salud y finanzas",
    icon: UserCheck,
  },
  pareja: {
    label: "Relación de pareja",
    subtitle: "Conexión, comunicación y equidad Andrés & Viviana",
    icon: Heart,
  },
  mascotas: {
    label: "Bienestar de las mascotas",
    subtitle: "Mara (senior), Arya y Micaela",
    icon: PawPrint,
  },
};

export default function RevisionPage() {
  const {
    state,
    toggleQuarterlyItem,
    updateQuarterlyItemDetails,
    updateQuarterlyAgreements,
    createQuarterlyReview,
  } = useFamily();

  const [selectedId, setSelectedId] = useState(
    state.quarterlyReviews[0]?.id || ""
  );
  const [newQuarterInput, setNewQuarterInput] = useState("");
  const [showNewQuarter, setShowNewQuarter] = useState(false);

  const review =
    state.quarterlyReviews.find((r) => r.id === selectedId) ??
    state.quarterlyReviews[0];

  const completedCount = review
    ? review.items.filter((i) => i.completed).length
    : 0;
  const totalCount = review?.items.length || 1;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  const handleCreateQuarter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuarterInput.trim()) return;
    createQuarterlyReview(newQuarterInput.trim());
    setNewQuarterInput("");
    setShowNewQuarter(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold text-[#1F2A24] flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-[#3E6B5C]" />
            Revisión Trimestral
          </h1>
          <p className="text-xs text-[#5A665F] mt-0.5">
            Pausa estratégica cada 3 meses para recalibrar familia, pareja y hábitos.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNewQuarter((v) => !v)}
          className="text-xs font-semibold text-[#3E6B5C] bg-[#EAF2EF] px-3 py-2 rounded-2xl flex items-center gap-1 shrink-0"
        >
          <Plus className="w-3.5 h-3.5" /> Trimestre
        </button>
      </div>

      {showNewQuarter && (
        <form
          onSubmit={handleCreateQuarter}
          className="bg-white rounded-2xl p-3.5 border border-[#E7E2DA] flex gap-2"
        >
          <input
            type="text"
            value={newQuarterInput}
            onChange={(e) => setNewQuarterInput(e.target.value)}
            placeholder="Ej. 2027 Q1"
            className="flex-1 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="bg-[#3E6B5C] text-white text-xs font-semibold px-4 py-2 rounded-xl"
          >
            Crear
          </button>
        </form>
      )}

      {/* Quarter Switcher + Progress */}
      {review && (
        <>
          <div className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex gap-1.5 overflow-x-auto">
                {state.quarterlyReviews.map((rev) => (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => setSelectedId(rev.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                      rev.id === review.id
                        ? "bg-[#3E6B5C] text-white"
                        : "bg-[#FAF8F5] text-[#5A665F]"
                    }`}
                  >
                    {rev.quarterLabel}
                  </button>
                ))}
              </div>
              <span className="text-xs font-bold text-[#3E6B5C]">
                {progressPct}% completado ({completedCount}/{totalCount})
              </span>
            </div>

            <div className="w-full h-2.5 bg-[#EFECE6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#3E6B5C] rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* 4 Pillars Checklist */}
          {(["hijos", "padres", "pareja", "mascotas"] as ReviewPillar[]).map(
            (pillar) => {
              const meta = PILLAR_META[pillar];
              const Icon = meta.icon;
              const pillarItems = review.items.filter((i) => i.pillar === pillar);

              return (
                <section
                  key={pillar}
                  className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#EAF2EF] text-[#3E6B5C] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-[#1F2A24]">{meta.label}</h2>
                      <p className="text-[11px] text-[#5A665F]">{meta.subtitle}</p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {pillarItems.map((item) => (
                      <div
                        key={item.id}
                        className={`rounded-2xl p-3 border transition ${
                          item.completed
                            ? "bg-[#F6FAF8] border-[#CBE0D8]"
                            : "bg-[#FAF8F5] border-[#EFECE6]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleQuarterlyItem(review.id, item.id)}
                          className="w-full flex items-start gap-2.5 text-left"
                        >
                          {item.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-xs font-medium leading-relaxed ${
                              item.completed
                                ? "text-[#2F5347]"
                                : "text-[#1F2A24]"
                            }`}
                          >
                            {item.prompt}
                          </span>
                        </button>

                        <div className="mt-2.5 pl-7 space-y-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-[#7B8780] mr-1">
                              Pulso:
                            </span>
                            {([1, 2, 3, 4, 5] as const).map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() =>
                                  updateQuarterlyItemDetails(review.id, item.id, {
                                    score: s,
                                  })
                                }
                                className={`w-6 h-6 rounded-lg text-[11px] font-bold transition ${
                                  item.score === s
                                    ? "bg-[#3E6B5C] text-white"
                                    : "bg-white text-[#5A665F] border border-[#E7E2DA]"
                                }`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>

                          <input
                            type="text"
                            value={item.note || ""}
                            onChange={(e) =>
                              updateQuarterlyItemDetails(review.id, item.id, {
                                note: e.target.value,
                              })
                            }
                            placeholder="Observación o micro-ajuste..."
                            className="w-full rounded-xl border border-[#E7E2DA] bg-white px-2.5 py-1.5 text-xs text-[#1F2A24]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }
          )}

          {/* Agreements for Next Quarter */}
          <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-2">
            <h2 className="text-sm font-bold text-[#1F2A24]">
              Acuerdos clave para el próximo trimestre
            </h2>
            <p className="text-[11px] text-[#5A665F]">
              Máximo 3 prioridades concretas entre Andrés y Viviana.
            </p>
            <textarea
              rows={4}
              value={review.nextQuarterAgreements}
              onChange={(e) =>
                updateQuarterlyAgreements(review.id, e.target.value)
              }
              placeholder="1) ... 2) ... 3) ..."
              className="w-full rounded-2xl border border-[#DDD6CA] bg-[#FAF8F5] p-3 text-xs leading-relaxed text-[#1F2A24] focus:outline-none focus:border-[#3E6B5C]"
            />
          </section>
        </>
      )}
    </div>
  );
}
