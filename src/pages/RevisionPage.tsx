import { ClipboardCheck, CheckCircle2, Circle, HeartHandshake } from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import {
  COUPLE_QUARTERLY_QUESTIONS,
  GOTTMAN_CONNECTION_NOTE,
  PARENTAL_CALM_MICRO_TOOLS,
} from "@/data/curatedResources";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function RevisionPage() {
  const { state, toggleQuarterlyItem, updateQuarterlyAgreements } = useFamily();
  const review = state.quarterlyReviews[0];

  if (!review) return null;
  const done = review.items.filter((i) => i.completed).length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-[#3E6B5C]" />
            Revisión Trimestral
          </h1>
          <p className="text-xs text-[#536058] mt-0.5">
            {review.quarterLabel} · Hijos, padres, pareja y mascotas.
          </p>
        </div>
        <Badge>
          {done}/{review.items.length}
        </Badge>
      </div>

      <div className="space-y-2.5">
        {review.items.map((item) => (
          <Card key={item.id}>
            <CardContent>
              <button
                type="button"
                onClick={() => toggleQuarterlyItem(review.id, item.id)}
                className="w-full min-h-11 text-left flex items-start gap-3"
              >
                {item.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                )}
                <div>
                  <Badge variant="neutral">{item.pillar}</Badge>
                  <p className="text-sm font-semibold mt-1">{item.prompt}</p>
                </div>
              </button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="space-y-2">
          <h2 className="text-sm font-bold">
            Acuerdos clave para el próximo trimestre
          </h2>
          <textarea
            rows={4}
            value={review.nextQuarterAgreements}
            onChange={(e) =>
              updateQuarterlyAgreements(review.id, e.target.value)
            }
            className="w-full rounded-2xl border border-[#DDD6CA] bg-[#FAF8F5] p-3.5"
          />
        </CardContent>
      </Card>

      {/* 7 Preguntas de Pareja + Llamados de Unión (Gottman) */}
      <Card className="border-[#CBE0D8] bg-[#F6FAF8]">
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-[#3E6B5C]" />
            <div>
              <h2 className="text-sm font-bold text-[#1F2A24]">
                7 preguntas clave de pareja (conversación trimestral)
              </h2>
              <p className="text-xs text-[#536058]">
                Sin prisa ni pantallas, para cuidar el vínculo y prevenir burnout.
              </p>
            </div>
          </div>

          <p className="rounded-xl bg-white border border-[#CBE0D8] p-3 text-xs text-[#2F5347] leading-relaxed">
            {GOTTMAN_CONNECTION_NOTE}
          </p>

          <ol className="space-y-2">
            {COUPLE_QUARTERLY_QUESTIONS.map((item, idx) => (
              <li
                key={item.id}
                className="rounded-xl bg-white border border-[#E7E2DA] p-3 text-xs space-y-0.5"
              >
                <p className="font-semibold text-[#1F2A24]">
                  {idx + 1}. {item.question}
                </p>
                <p className="text-[11px] text-[#3E6B5C]">{item.focus}</p>
              </li>
            ))}
          </ol>

          <div className="rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase text-[#536058]">
              Micro-herramientas de calma parental
            </p>
            <ul className="space-y-1 text-xs text-[#36423B]">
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
