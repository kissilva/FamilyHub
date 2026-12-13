"use client";

import React, { useState } from "react";
import { FileText, Pencil, Check, X, Copy, Share2 } from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { ManualSectionSlug } from "@/types/family";
import { SimpleMarkdown } from "@/components/SimpleMarkdown";
import { CAREGIVER_GUIDE_SHARE_TEXT } from "@/data/notionContent";

const QUICK_SCRIPTS = [
  {
    label: "Besos o abrazos forzados",
    text: "Gracias por quererla tanto. En casa le estamos enseñando que ella decide cómo saludar; hoy prefiere chocar la mano.",
  },
  {
    label: "Amenazas («si no haces caso, te dejo»)",
    text: "Preferimos no usar amenazas de abandono porque le generan miedo innecesario; nosotros nos encargamos de acompañarla con calma.",
  },
  {
    label: "Comentarios sobre cuerpo o apariencia",
    text: "En casa evitamos opinar sobre el cuerpo de los demás para cuidar su autoestima; mejor celebremos lo curiosa o amable que está hoy.",
  },
  {
    label: "Regalos para comprar afecto",
    text: "Agradecemos el detalle, pero queremos que el cariño no dependa de regalos ni premios; si quiere dar un abrazo, que sea libre.",
  },
  {
    label: "Dulces / pantallas",
    text: "Agradecemos el detalle, pero acordamos mantenerla sin azúcar/pantallas por ahora. Trajimos su fruta/cuento favorito.",
  },
  {
    label: "Visitas posparto (Segundo Bebé)",
    text: "Estamos muy felices y les avisaremos cuando estemos listos para visitas cortas de 30 minutos. Lo que más nos sirve ahora es comida lista en la puerta.",
  },
];

export default function ManualPage() {
  const { state, updateManualSection } = useFamily();
  const [activeSlug, setActiveSlug] = useState<ManualSectionSlug>("filosofia_valores");
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [copiedCaregiverGuide, setCopiedCaregiverGuide] = useState(false);

  const activeSection =
    state.manualSections.find((s) => s.slug === activeSlug) ?? state.manualSections[0];

  const startEdit = () => {
    setDraft(activeSection.contentMarkdown);
    setIsEditing(true);
  };

  const saveEdit = () => {
    updateManualSection(activeSection.slug, draft);
    setIsEditing(false);
  };

  const copyQuickScript = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold text-[#1F2A24] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#3E6B5C]" />
            Manual Vivo de Acuerdos
          </h1>
          <p className="text-xs text-[#5A665F] mt-0.5">
            Constitución familiar editable en Markdown por Andrés y Viviana.
          </p>
        </div>

        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(CAREGIVER_GUIDE_SHARE_TEXT);
              setCopiedCaregiverGuide(true);
              setTimeout(() => setCopiedCaregiverGuide(false), 2000);
            } catch {}
          }}
          className="text-[11px] font-semibold bg-[#EAF2EF] text-[#2F5347] border border-[#CBE0D8] px-3 py-2 rounded-2xl flex items-center gap-1 shrink-0 active:scale-95 transition"
        >
          {copiedCaregiverGuide ? (
            <>
              <Check className="w-3.5 h-3.5" /> Copiada
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" /> Guía cuidadores
            </>
          )}
        </button>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {state.manualSections.map((sec) => {
          const selected = sec.slug === activeSection.slug;
          return (
            <button
              key={sec.slug}
              type="button"
              onClick={() => {
                setActiveSlug(sec.slug);
                setIsEditing(false);
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition ${
                selected
                  ? "bg-[#3E6B5C] text-white shadow-xs"
                  : "bg-white text-[#4A574F] border border-[#E7E2DA]"
              }`}
            >
              {sec.title.split(":")[0].split("(")[0].trim()}
            </button>
          );
        })}
      </div>

      {/* Active Section Card */}
      <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#1F2A24]">{activeSection.title}</h2>
            <p className="text-xs text-[#5A665F] mt-0.5">{activeSection.subtitle}</p>
            <p className="text-[11px] text-[#7B8780] mt-1">
              Última edición por <strong>{activeSection.updatedBy}</strong> ·{" "}
              {new Date(activeSection.updatedAt).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>

          {!isEditing ? (
            <button
              type="button"
              onClick={startEdit}
              className="flex items-center gap-1 text-xs font-semibold text-[#3E6B5C] bg-[#EAF2EF] px-3 py-2 rounded-xl shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" /> Editar
            </button>
          ) : (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-2 rounded-xl bg-[#FAF8F5] text-[#5A665F] border border-[#E7E2DA]"
                aria-label="Cancelar"
              >
                <X className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={saveEdit}
                className="flex items-center gap-1 text-xs font-semibold bg-[#3E6B5C] text-white px-3 py-2 rounded-xl"
              >
                <Check className="w-3.5 h-3.5" /> Guardar
              </button>
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-[#F1EDE6]">
          {isEditing ? (
            <div className="space-y-2">
              <p className="text-[11px] text-[#7B8780]">
                Soporta Markdown: <code className="font-mono">### Título</code>,{" "}
                <code className="font-mono">**negrita**</code>,{" "}
                <code className="font-mono">*cursiva*</code>, listas con{" "}
                <code className="font-mono">-</code> o <code className="font-mono">1.</code>
              </p>
              <textarea
                rows={12}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full rounded-2xl border border-[#DDD6CA] bg-[#FAF8F5] p-3.5 text-xs font-mono leading-relaxed text-[#1F2A24] focus:outline-none focus:border-[#3E6B5C]"
              />
            </div>
          ) : (
            <SimpleMarkdown content={activeSection.contentMarkdown} />
          )}
        </div>
      </section>

      {/* One-Tap Copyable Scripts for Extended Family */}
      {activeSection.slug === "familia_extensa" && (
        <section className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
            Guiones rápidos listos para copiar
          </h3>
          <div className="space-y-2">
            {QUICK_SCRIPTS.map((script, idx) => (
              <div
                key={script.label}
                className="bg-[#EAF2EF]/70 border border-[#CBE0D8] rounded-2xl p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#2F5347]">{script.label}</span>
                  <button
                    type="button"
                    onClick={() => copyQuickScript(script.text, idx)}
                    className="text-[11px] font-semibold bg-white text-[#2F5347] px-2.5 py-1 rounded-full flex items-center gap-1"
                  >
                    {copiedIdx === idx ? (
                      <>
                        <Check className="w-3 h-3" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copiar
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#1F2A24] italic">“{script.text}”</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
