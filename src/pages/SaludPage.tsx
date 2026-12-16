import { useState } from "react";
import { Stethoscope, CheckCircle2, Circle } from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function SaludPage() {
  const { state, toggleChildVaccine, updateChildVaccineDetails } = useFamily();
  const [selectedId, setSelectedId] = useState(
    state.children[0]?.id || "child-mariana"
  );

  const child =
    state.children.find((c) => c.id === selectedId) ?? state.children[0];
  const profile = child?.healthProfile;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-[#3E6B5C]" />
          Salud Pediátrica (PAI Colombia)
        </h1>
        <p className="text-xs text-[#536058] mt-0.5">
          Esquema de vacunación PAI, controles de crecimiento OMS y alergias.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {state.children.map((c) => (
          <Button
            key={c.id}
            type="button"
            variant={c.id === child?.id ? "default" : "outline"}
            onClick={() => setSelectedId(c.id)}
          >
            {c.avatarEmoji} {c.name}
          </Button>
        ))}
      </div>

      {child && profile && (
        <div className="space-y-3">
          {profile.vaccines.map((vac) => (
            <Card key={vac.id}>
              <CardContent className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => toggleChildVaccine(child.id, vac.id)}
                  className="w-full min-h-11 text-left flex items-start gap-3"
                >
                  {vac.applied ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <Badge>{vac.ageStage}</Badge>
                    <p className="text-sm font-bold mt-1">{vac.name}</p>
                    <p className="text-xs text-[#536058]">
                      {vac.protectsAgainst}
                    </p>
                  </div>
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-8">
                  <input
                    type="date"
                    value={vac.appliedDate || ""}
                    onChange={(e) =>
                      updateChildVaccineDetails(child.id, vac.id, {
                        appliedDate: e.target.value,
                      })
                    }
                    className="min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                  />
                  <input
                    type="text"
                    value={vac.notes || ""}
                    onChange={(e) =>
                      updateChildVaccineDetails(child.id, vac.id, {
                        notes: e.target.value,
                      })
                    }
                    placeholder="Lote / nota pediátrica"
                    className="min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
