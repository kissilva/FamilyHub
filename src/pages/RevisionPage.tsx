import { useState } from "react";
import {
  ClipboardCheck,
  CheckCircle2,
  Circle,
  HeartHandshake,
  Plus,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import {
  COUPLE_QUARTERLY_QUESTIONS,
  GOTTMAN_CONNECTION_NOTE,
  PARENTAL_CALM_MICRO_TOOLS,
} from "@/data/curatedResources";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function RevisionPage() {
  const {
    state,
    toggleQuarterlyItem,
    updateQuarterlyItemDetails,
    updateQuarterlyAgreements,
    createQuarterlyReview,
  } = useFamily();

  const [selectedReviewId, setSelectedReviewId] = useState(
    state.quarterlyReviews[0]?.id || ""
  );
  const [newQuarterLabel, setNewQuarterLabel] = useState("");
  const [showNewForm, setShowNewForm] = useState(false);

  const review =
    state.quarterlyReviews.find((r) => r.id === selectedReviewId) ??
    state.quarterlyReviews[0];

  if (!review) return null;
  const done = review.items.filter((i) => i.completed).length;

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div>
          <h1 className="font-display text-xl font-bold text-[#292524] flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-[#3F6258]" />
            Revisión Trimestral
          </h1>
          <p className="text-sm text-[#57534E] mt-0.5">
            <span className="font-clinical">{review.quarterLabel}</span> ·{" "}
            {done}/{review.items.length} completados.
          </p>
        </div>

        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setShowNewForm((v) => !v)}
        >
          <Plus className="w-4 h-4" /> Nuevo trimestre
        </Button>
      </div>

      {showNewForm && (
        <Card>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const label = newQuarterLabel.trim();
                if (!label) return;
                createQuarterlyReview(label);
                setNewQuarterLabel("");
                setShowNewForm(false);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={newQuarterLabel}
                onChange={(e) => setNewQuarterLabel(e.target.value)}
                placeholder="Ej. 2027 Q1"
                className="flex-1 min-h-11 rounded-xl border border-[#E6DFD3] bg-[#FBF8F3] px-3"
              />
              <Button type="submit" size="sm">
                Crear
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {state.quarterlyReviews.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {state.quarterlyReviews.map((r) => (
            <Button
              key={r.id}
              type="button"
              size="sm"
              variant={r.id === review.id ? "default" : "outline"}
              onClick={() => setSelectedReviewId(r.id)}
              className="shrink-0 font-clinical"
            >
              {r.quarterLabel}
            </Button>
          ))}
        </div>
      )}

      <div className="space-y-2.5">
        {review.items.map((item) => (
          <Card key={item.id}>
            <CardContent className="space-y-2.5">
              <button
                type="button"
                onClick={() => toggleQuarterlyItem(review.id, item.id)}
                className="w-full min-h-11 text-left flex items-start gap-3"
              >
                {item.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3F6258] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-[#A8A29E] shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="neutral">{item.pillar}</Badge>
                    {item.score && (
                      <Badge className="font-clinical">{item.score}/5</Badge>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#292524] mt-1">
                    {item.prompt}
                  </p>
                </div>
              </button>

              <div className="pl-8 space-y-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-[#57534E] mr-1">Puntaje:</span>
                  {([1, 2, 3, 4, 5] as const).map((score) => (
                    <button
                      key={score}
                      type="button"
                      onClick={() =>
                        updateQuarterlyItemDetails(review.id, item.id, { score })
                      }
                      className={`min-h-9 min-w-9 rounded-xl text-xs font-clinical font-bold border transition ${
                        item.score === score
                          ? "bg-[#3F6258] text-white border-[#3F6258]"
                          : "bg-[#FBF8F3] text-[#57534E] border-[#E6DFD3]"
                      }`}
                    >
                      {score}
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
                  placeholder="Nota breve o ajuste para este pilar..."
                  className="w-full min-h-11 rounded-xl border border-[#E6DFD3] bg-[#FBF8F3] px-3 text-sm"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="space-y-2">
          <h2 className="font-display text-sm font-bold text-[#292524]">
            Acuerdos clave para el próximo trimestre
          </h2>
          <textarea
            rows={4}
            value={review.nextQuarterAgreements}
            onChange={(e) =>
              updateQuarterlyAgreements(review.id, e.target.value)
            }
            className="w-full rounded-2xl border border-[#E6DFD3] bg-[#FBF8F3] p-3.5"
          />
        </CardContent>
      </Card>

      {/* 7 Preguntas de Pareja + Llamados de Unión (Gottman) */}
      <Card className="border-[#C7DBD3] bg-[#EAF1EE]/50">
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-[#3F6258]" />
            <div>
              <h2 className="font-display text-sm font-bold text-[#292524]">
                7 preguntas clave de pareja (conversación trimestral)
              </h2>
              <p className="text-xs text-[#57534E]">
                Sin prisa ni pantallas, para cuidar el vínculo y prevenir burnout.
              </p>
            </div>
          </div>

          <p className="rounded-xl bg-white border border-[#C7DBD3] p-3 text-xs text-[#2F4B43] leading-relaxed">
            {GOTTMAN_CONNECTION_NOTE}
          </p>

          <ol className="space-y-2">
            {COUPLE_QUARTERLY_QUESTIONS.map((item, idx) => (
              <li
                key={item.id}
                className="rounded-xl bg-white border border-[#E6DFD3] p-3 text-xs space-y-0.5"
              >
                <p className="font-semibold text-[#292524]">
                  {idx + 1}. {item.question}
                </p>
                <p className="text-[11px] text-[#3F6258]">{item.focus}</p>
              </li>
            ))}
          </ol>

          <div className="rounded-xl bg-[#FBF8F3] border border-[#E6DFD3] p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase text-[#57534E]">
              Micro-herramientas de calma parental
            </p>
            <ul className="space-y-1 text-xs text-[#292524]">
              {PARENTAL_CALM_MICRO_TOOLS.map((tool, i) => (
                <li key={i}>• {tool}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
