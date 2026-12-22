import { useState } from "react";
import { FileText, Pencil, Check, X, Share2, MessageCircle } from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import type { ManualSectionSlug } from "@/types/family";
import { SimpleMarkdown } from "@/components/SimpleMarkdown";
import { CAREGIVER_GUIDE_SHARE_TEXT } from "@/data/notionContent";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FenixNutritionCard } from "@/components/FenixNutritionCard";

export function ManualPage() {
  const { state, updateManualSection } = useFamily();
  const [activeSlug, setActiveSlug] =
    useState<ManualSectionSlug>("filosofia_valores");
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [copiedGuide, setCopiedGuide] = useState(false);

  const section =
    state.manualSections.find((s) => s.slug === activeSlug) ??
    state.manualSections[0];

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#3E6B5C]" />
            Manual Vivo y Cuidadores
          </h1>
          <p className="text-xs text-[#536058] mt-0.5">
            Acuerdos familiares, alimentación consciente y guía compartible offline.
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            type="button"
            size="sm"
            onClick={() => {
              const url = `https://wa.me/?text=${encodeURIComponent(CAREGIVER_GUIDE_SHARE_TEXT)}`;
              window.open(url, "_blank", "noopener,noreferrer");
            }}
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Cuidadores
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={async () => {
              await navigator.clipboard.writeText(CAREGIVER_GUIDE_SHARE_TEXT);
              setCopiedGuide(true);
              setTimeout(() => setCopiedGuide(false), 2000);
            }}
          >
            {copiedGuide ? (
              <>
                <Check className="w-4 h-4" /> Copiada
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" /> Copiar
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {state.manualSections.map((s) => (
          <Button
            key={s.slug}
            type="button"
            size="sm"
            variant={s.slug === section.slug ? "default" : "outline"}
            onClick={() => {
              setActiveSlug(s.slug);
              setIsEditing(false);
            }}
          >
            {s.title.split(":")[0].split("(")[0].trim()}
          </Button>
        ))}
      </div>

      <Card>
        <CardContent className="space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-bold">{section.title}</h2>
              <p className="text-xs text-[#536058]">{section.subtitle}</p>
            </div>
            {!isEditing ? (
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => {
                  setDraft(section.contentMarkdown);
                  setIsEditing(true);
                }}
              >
                <Pencil className="w-3.5 h-3.5" /> Editar
              </Button>
            ) : (
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  aria-label="Cancelar edición"
                  onClick={() => setIsEditing(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    updateManualSection(section.slug, draft);
                    setIsEditing(false);
                  }}
                >
                  <Check className="w-4 h-4" /> Guardar
                </Button>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-[#F1EDE6]">
            {isEditing ? (
              <textarea
                rows={12}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full rounded-2xl border border-[#DDD6CA] bg-[#FAF8F5] p-3.5 font-mono text-sm"
              />
            ) : (
              <SimpleMarkdown content={section.contentMarkdown} />
            )}
          </div>
        </CardContent>
      </Card>
      {section.slug === "alimentacion_sueno" && <FenixNutritionCard />}
    </div>
  );
}
