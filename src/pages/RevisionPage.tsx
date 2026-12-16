import { ClipboardCheck, CheckCircle2, Circle } from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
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
    </div>
  );
}
