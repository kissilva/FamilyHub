import { useMemo, useState } from "react";
import {
  PawPrint,
  AlertTriangle,
  Clock,
  ClipboardList,
  ShieldCheck,
  Dumbbell,
  CheckCircle2,
  Circle,
  Siren,
  Copy,
  Check,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { calculatePetExactAge } from "@/lib/age";
import {
  PET_VISITOR_RULES_TEXT,
  PET_WEEKLY_ROUTINE_TABLE,
} from "@/data/notionContent";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type PetTab = "alertas" | "timeline" | "pendientes" | "convivencia" | "entreno";

export function PetsPage() {
  const {
    state,
    togglePetPendingCheck,
    updatePetPendingCheckNote,
    toggleSeniorPainItem,
    cyclePetGoalStatus,
    togglePetGroomingTask,
  } = useFamily();

  const [selectedPetId, setSelectedPetId] = useState(
    state.pets[0]?.id || "pet-mara"
  );
  const [tab, setTab] = useState<PetTab>("alertas");
  const [copiedRules, setCopiedRules] = useState(false);

  const pet = state.pets.find((p) => p.id === selectedPetId) ?? state.pets[0];
  const petAge = useMemo(
    () => (pet ? calculatePetExactAge(pet.birthDate) : null),
    [pet]
  );

  const urgentAlert = pet?.activeAlerts.find((a) => a.urgentBanner);
  const openPending =
    pet?.pendingChecks.filter((c) => !c.completed).length ?? 0;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <PawPrint className="w-5 h-5 text-[#3E6B5C]" />
          Bienestar Animal
        </h1>
        <p className="text-xs text-[#536058] mt-0.5">
          Historial clínico real, 16 pendientes, cepillado y convivencia segura.
        </p>
      </div>

      {/* Pet Selector */}
      <div className="grid grid-cols-3 gap-2">
        {state.pets.map((p) => {
          const active = p.id === pet?.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPetId(p.id)}
              className={`min-h-16 p-3 rounded-2xl border text-left transition ${
                active
                  ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                  : "bg-white text-[#1F2A24] border-[#E7E2DA]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">{p.name}</span>
                <span>{p.species === "dog" ? "🐶" : "🐱"}</span>
              </div>
              <p
                className={`text-[11px] mt-0.5 ${
                  active ? "text-white/85" : "text-[#536058]"
                }`}
              >
                {calculatePetExactAge(p.birthDate).formatted}
              </p>
            </button>
          );
        })}
      </div>

      {pet && petAge && (
        <>
          <Card>
            <CardContent className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-base font-bold">
                  {pet.name} · {pet.breedOrType}
                </h2>
                <Badge>{pet.weightDisplay}</Badge>
              </div>
              <p className="text-xs text-[#536058]">
                Nac. {pet.birthDate} ({petAge.formatted}) · {pet.temperament}
              </p>
            </CardContent>
          </Card>

          {urgentAlert && (
            <div className="rounded-3xl bg-[#FFF2EE] border-2 border-[#D96B52] p-4 space-y-2">
              <div className="flex items-start gap-2.5">
                <Siren className="w-5 h-5 text-[#C0503A] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-[#8E2A17]">
                    {urgentAlert.dateLabel} · {urgentAlert.category}
                  </p>
                  <h3 className="text-sm font-bold text-[#5C1A0E]">
                    {urgentAlert.title}
                  </h3>
                  <p className="text-xs text-[#6E2B1F] mt-1">
                    {urgentAlert.summary}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 5 Inner Tabs */}
          <div className="grid grid-cols-5 gap-1 bg-[#EFECE6] p-1 rounded-2xl">
            {(
              [
                { id: "alertas", label: "Alertas", icon: AlertTriangle },
                { id: "timeline", label: "Historial", icon: Clock },
                { id: "pendientes", label: `Pend.(${openPending})`, icon: ClipboardList },
                { id: "convivencia", label: "Niños", icon: ShieldCheck },
                { id: "entreno", label: "Rutina", icon: Dumbbell },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`min-h-12 flex flex-col items-center justify-center gap-0.5 px-1 rounded-xl text-[10px] font-semibold ${
                  tab === id
                    ? "bg-white text-[#1F2A24] shadow-2xs"
                    : "text-[#536058]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="truncate max-w-full">{label}</span>
              </button>
            ))}
          </div>

          {tab === "alertas" && (
            <div className="space-y-3">
              {pet.activeAlerts.map((a) => (
                <Card key={a.id}>
                  <CardContent className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase text-[#3E6B5C]">
                        {a.category}
                      </span>
                      <Badge variant={a.priority === "high" ? "urgent" : "amber"}>
                        {a.priority === "high" ? "Prioridad Alta" : "Seguimiento"}
                      </Badge>
                    </div>
                    <h3 className="text-sm font-bold">{a.title}</h3>
                    <p className="text-xs text-[#36423B]">{a.summary}</p>
                  </CardContent>
                </Card>
              ))}
              {pet.seniorPainChecklist && (
                <Card className="bg-[#FDF8F2] border-[#F0D4B2]">
                  <CardContent className="space-y-2">
                    <h3 className="text-sm font-bold text-[#8A4B16]">
                      Semáforo de movilidad y dolor — {pet.name}
                    </h3>
                    {pet.seniorPainChecklist.map((ind) => (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => toggleSeniorPainItem(pet.id, ind.id)}
                        className="w-full min-h-12 text-left p-3 rounded-2xl bg-white border border-[#EFE2D2] flex items-start gap-2.5"
                      >
                        {ind.checked ? (
                          <CheckCircle2 className="w-5 h-5 text-[#C0503A] shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-[#9AA69F] shrink-0" />
                        )}
                        <div>
                          <p className="text-xs font-bold">{ind.label}</p>
                          <p className="text-[11px] text-[#536058]">
                            {ind.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {tab === "timeline" && (
            <div className="space-y-2.5">
              {pet.clinicalTimeline.map((tl) => (
                <Card key={tl.id}>
                  <CardContent className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Badge>{tl.date}</Badge>
                      {tl.weightAtDate && (
                        <Badge variant="neutral">{tl.weightAtDate}</Badge>
                      )}
                    </div>
                    <h4 className="text-sm font-bold">{tl.title}</h4>
                    <p className="text-xs text-[#36423B]">{tl.summary}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {tab === "pendientes" && (
            <div className="space-y-2.5">
              {pet.pendingChecks.map((check) => (
                <Card key={check.id}>
                  <CardContent className="space-y-2">
                    <button
                      type="button"
                      onClick={() => togglePetPendingCheck(pet.id, check.id)}
                      className="w-full min-h-11 text-left flex items-start gap-2.5"
                    >
                      {check.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#9AA69F] shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm font-semibold ${
                          check.completed
                            ? "line-through text-[#536058]"
                            : "text-[#1F2A24]"
                        }`}
                      >
                        {check.prompt}
                      </span>
                    </button>
                    <input
                      type="text"
                      value={check.answerNote}
                      onChange={(e) =>
                        updatePetPendingCheckNote(pet.id, check.id, e.target.value)
                      }
                      placeholder="Anota aquí la respuesta, medicamento o fecha..."
                      className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {tab === "convivencia" && (
            <Card>
              <CardContent className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase text-[#3E6B5C]">
                  Convivencia segura — {pet.name} con Mariana y Segundo Bebé
                </h3>
                {pet.coexistenceProtocol.points.map((pt) => (
                  <div
                    key={pt.title}
                    className="rounded-2xl bg-[#FAF8F5] p-3.5 border border-[#EFECE6]"
                  >
                    <p className="text-xs font-bold">{pt.title}</p>
                    <p className="text-xs text-[#536058] mt-1">{pt.detail}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {tab === "entreno" && (
            <div className="space-y-3">
              <Card className="bg-[#EAF2EF]/75 border-[#CBE0D8]">
                <CardContent className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#2F5347]">
                      Reglas para visitas (WhatsApp)
                    </p>
                    <p className="text-[11px] text-[#536058]">
                      Ignorar 30–60 s al entrar y proteger descanso de Mara.
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={async () => {
                      await navigator.clipboard.writeText(PET_VISITOR_RULES_TEXT);
                      setCopiedRules(true);
                      setTimeout(() => setCopiedRules(false), 1800);
                    }}
                  >
                    {copiedRules ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copiar
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-2">
                  <h3 className="text-xs font-bold uppercase text-[#3E6B5C]">
                    Cepillado e higiene — {pet.name}
                  </h3>
                  {state.petTraining.groomingTasks
                    .filter((t) => t.petId === pet.id)
                    .map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => togglePetGroomingTask(task.id)}
                        className="w-full min-h-12 text-left p-3 rounded-2xl bg-[#FAF8F5] border border-[#EFECE6] flex items-center gap-2.5"
                      >
                        {task.doneThisWeek ? (
                          <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-[#9AA69F] shrink-0" />
                        )}
                        <div>
                          <p className="text-xs font-bold">{task.label}</p>
                          <p className="text-[11px] text-[#536058]">
                            {task.frequency}
                          </p>
                        </div>
                      </button>
                    ))}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-2">
                  <h3 className="text-xs font-bold uppercase text-[#536058]">
                    Objetivos de entrenamiento
                  </h3>
                  {state.petTraining.goals.map((g) => (
                    <div
                      key={g.id}
                      className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#EFECE6] flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs font-bold">
                          {g.petNames}: {g.objective}
                        </p>
                        <p className="text-[11px] text-[#536058]">
                          {g.technique}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => cyclePetGoalStatus(g.id)}
                      >
                        {g.status}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-1.5">
                  <h3 className="text-xs font-bold uppercase text-[#536058]">
                    Rutina semanal (Lun–Dom)
                  </h3>
                  {PET_WEEKLY_ROUTINE_TABLE.map((row) => (
                    <p key={row.day} className="text-xs text-[#36423B]">
                      <strong className="text-[#3E6B5C]">{row.day}:</strong>{" "}
                      {row.morning} · {row.afternoon} · {row.extra}
                    </p>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}
        </>
      )}
    </div>
  );
}
