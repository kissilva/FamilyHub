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
  Plus,
} from "lucide-react";
import { Drawer } from "@/components/ui/drawer";
import { useFamily } from "@/context/FamilyContext";
import { calculatePetExactAge } from "@/lib/age";
import {
  PET_VISITOR_RULES_TEXT,
  PET_WEEKLY_ROUTINE_TABLE,
} from "@/data/notionContent";
import {
  ARYA_LEASH_PULLING_PROTOCOL,
  CANINE_CPR_PROTOCOL,
  PET_TRAVEL_EMERGENCY_KIT,
} from "@/data/curatedResources";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MedicalDisclaimer, PetAvatar } from "@/components/family";

type PetTab = "alertas" | "timeline" | "pendientes" | "convivencia" | "entreno";

export function PetsPage({ embedded = false }: { embedded?: boolean }) {
  const {
    state,
    addPetTimelineEntry,
    togglePetPendingCheck,
    updatePetPendingCheckNote,
    toggleSeniorPainItem,
    cyclePetGoalStatus,
    togglePetGroomingTask,
    togglePetTravelKitItem,
  } = useFamily();

  const [selectedPetId, setSelectedPetId] = useState(
    state.pets[0]?.id || "pet-mara"
  );
  const [tab, setTab] = useState<PetTab>("alertas");
  const [copiedRules, setCopiedRules] = useState(false);
  const [openLogDrawer, setOpenLogDrawer] = useState(false);
  const [logTitle, setLogTitle] = useState("");
  const [logDate, setLogDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [logWeight, setLogWeight] = useState("");
  const [logSummary, setLogSummary] = useState("");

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
      {!embedded && (
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="font-display text-xl font-bold flex items-center gap-2">
              <PawPrint className="w-5 h-5 text-[#0369A1]" />
              Bienestar Animal
            </h1>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Historial clínico real, 16 pendientes, urgencia veterinaria y kit viajero.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => setOpenLogDrawer(true)}
          >
            <Plus className="w-4 h-4" /> Registrar
          </Button>
        </div>
      )}

      <MedicalDisclaimer />

      {/* Pet Selector */}
      <div className="grid grid-cols-3 gap-2 items-end">
        {state.pets.map((p) => {
          const active = p.id === pet?.id;
          const petKey: "mara" | "arya" | "micaela" =
            p.id === "pet-mara"
              ? "mara"
              : p.id === "pet-arya"
                ? "arya"
                : "micaela";
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPetId(p.id)}
              className={`min-h-16 p-2.5 sm:p-3 rounded-2xl border text-left transition flex items-center gap-2.5 ${
                active
                  ? "bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-[var(--shadow-card)]"
                  : "bg-[var(--surface-card)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              <PetAvatar pet={petKey} size="sm" proportional />
              <div className="min-w-0">
                <span className="text-sm font-bold block truncate">{p.name}</span>
                <p
                  className={`text-[11px] truncate ${
                    active ? "text-white/85" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {calculatePetExactAge(p.birthDate).formatted}
                </p>
              </div>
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
                <div className="flex items-center gap-2">
                  <Badge className="font-clinical">{pet.weightDisplay}</Badge>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => setOpenLogDrawer(true)}
                  >
                    <Plus className="w-4 h-4" /> Consulta / Examen
                  </Button>
                </div>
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

              {pet.species === "dog" && (
                <Card className="border-[#F0C2B5] bg-[#FFF6F4]">
                  <CardContent className="space-y-2.5">
                    <details>
                      <summary className="min-h-11 cursor-pointer text-sm font-bold text-[var(--status-danger)]">
                        Activación de Urgencia Veterinaria (4 pasos · Offline)
                      </summary>
                      <ol className="mt-2 space-y-2 text-xs text-[#36423B]">
                        {CANINE_CPR_PROTOCOL.map((s) => (
                          <li key={s.step}>
                            <strong className="text-[#8E2A17]">
                              {s.step}. {s.title}:
                            </strong>{" "}
                            {s.detail}
                          </li>
                        ))}
                      </ol>
                    </details>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardContent className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase text-[#3E6B5C]">
                      Kit viajero de emergencia (10 ítems)
                    </h3>
                    <Badge>
                      {
                        PET_TRAVEL_EMERGENCY_KIT.filter(
                          (it) => state.homeOps?.petTravelKitChecks[it.id]
                        ).length
                      }
                      /10
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {PET_TRAVEL_EMERGENCY_KIT.map((item) => {
                      const checked = Boolean(
                        state.homeOps?.petTravelKitChecks[item.id]
                      );
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => togglePetTravelKitItem(item.id)}
                          className={`min-h-12 text-left p-2.5 rounded-xl border flex items-start gap-2 transition ${
                            checked
                              ? "bg-[#F6FAF8] border-[#CBE0D8]"
                              : "bg-[#FAF8F5] border-[#EFECE6]"
                          }`}
                        >
                          {checked ? (
                            <CheckCircle2 className="w-4 h-4 text-[#3E6B5C] shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#9AA69F] shrink-0 mt-0.5" />
                          )}
                          <div>
                            <p
                              className={`text-xs font-semibold ${
                                checked ? "line-through text-[#536058]" : ""
                              }`}
                            >
                              {item.label}
                            </p>
                            <p className="text-[11px] text-[#536058]">
                              {item.purpose}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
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

              {pet.id === "pet-arya" && (
                <Card className="border-[#CBE0D8] bg-[#F6FAF8]">
                  <CardContent className="space-y-2">
                    <Badge>{ARYA_LEASH_PULLING_PROTOCOL.ageOrScope}</Badge>
                    <h3 className="text-sm font-bold text-[#1F2A24]">
                      {ARYA_LEASH_PULLING_PROTOCOL.title}
                    </h3>
                    <p className="text-xs text-[#536058]">
                      {ARYA_LEASH_PULLING_PROTOCOL.summary}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#2F5347]">
                      {ARYA_LEASH_PULLING_PROTOCOL.bullets.map((b, i) => (
                        <li key={i}>• {b}</li>
                      ))}
                    </ul>
                    <p className="text-[10px] text-[#536058]">
                      Fuente: {ARYA_LEASH_PULLING_PROTOCOL.source}
                    </p>
                  </CardContent>
                </Card>
              )}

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
      <Drawer
        open={openLogDrawer}
        onClose={() => setOpenLogDrawer(false)}
        title={`Registrar consulta o examen · ${pet?.name || ""}`}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!pet || !logTitle.trim()) return;
            addPetTimelineEntry(pet.id, {
              date: logDate,
              type: "vet_visit",
              title: logTitle.trim(),
              summary: logSummary.trim() || "Registro clínico añadido.",
              weightAtDate: logWeight.trim() || undefined,
            });
            setLogTitle("");
            setLogWeight("");
            setLogSummary("");
            setOpenLogDrawer(false);
            setTab("timeline");
          }}
          className="space-y-3.5"
        >
          <input
            type="text"
            required
            value={logTitle}
            onChange={(e) => setLogTitle(e.target.value)}
            placeholder="Ej. Control neurológico, creatinina, vacuna..."
            className="w-full min-h-11 rounded-xl border border-[#E6DFD3] bg-white px-3.5"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={logDate}
              onChange={(e) => setLogDate(e.target.value)}
              className="min-h-11 rounded-xl border border-[#E6DFD3] bg-white px-3 font-clinical"
            />
            <input
              type="text"
              value={logWeight}
              onChange={(e) => setLogWeight(e.target.value)}
              placeholder="Peso (ej. 26 kg)"
              className="min-h-11 rounded-xl border border-[#E6DFD3] bg-white px-3 font-clinical"
            />
          </div>
          <textarea
            rows={3}
            value={logSummary}
            onChange={(e) => setLogSummary(e.target.value)}
            placeholder="Hallazgos, medicamento o próximo paso..."
            className="w-full rounded-xl border border-[#E6DFD3] bg-white p-3.5"
          />
          <Button type="submit" className="w-full">
            <Check className="w-4 h-4" /> Guardar en historial
          </Button>
        </form>
      </Drawer>
    </div>
  );
}
