import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  MapPin,
  Pencil,
  Check,
  ShieldAlert,
  ChevronRight,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import type { EmergencyContact } from "@/types/family";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { CANINE_CPR_PROTOCOL } from "@/data/curatedResources";
import { CARE_RED_FLAGS } from "@/data/operationalDepth";

const COLOMBIA_LINES = [
  { label: "Emergencias", number: "123" },
  { label: "ICBF Protección", number: "141" },
  { label: "Salud / Orientación", number: "106" },
];

export function EmergencyDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { state, updateEmergencyContact } = useFamily();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<
    Pick<EmergencyContact, "name" | "phone" | "address" | "notes">
  >({ name: "", phone: "", address: "", notes: "" });

  const contacts = state.emergencyContacts ?? [];

  const startEdit = (contact: EmergencyContact) => {
    setEditingId(contact.id);
    setDraft({
      name: contact.name === "Por configurar" ? "" : contact.name,
      phone: contact.phone,
      address: contact.address,
      notes: contact.notes ?? "",
    });
  };

  const saveEdit = (contactId: string) => {
    updateEmergencyContact(contactId, {
      name: draft.name.trim() || "Por configurar",
      phone: draft.phone.trim(),
      address: draft.address.trim(),
      notes: draft.notes?.trim() || undefined,
    });
    setEditingId(null);
  };

  return (
    <Drawer open={open} onClose={onClose} title="Ficha de Emergencias (Offline)">
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-[#B91C1C] flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" />
            Líneas directas Colombia (1 tap)
          </p>
          <div className="grid grid-cols-3 gap-2">
            {COLOMBIA_LINES.map((line) => (
              <a
                key={line.number}
                href={`tel:${line.number}`}
                className="min-h-11 rounded-xl bg-white border border-[#FECACA] px-2 py-2 flex flex-col items-center justify-center text-center hover:bg-[#FEE2E2] transition"
              >
                <span className="font-mono text-sm font-bold text-[#B91C1C]">
                  {line.number}
                </span>
                <span className="text-[10px] font-medium text-[#7F1D1D] leading-tight">
                  {line.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {contacts.map((contact) => {
            const isEditing = editingId === contact.id;
            return (
              <div
                key={contact.id}
                className="rounded-2xl bg-white border border-[#E7E2DA] p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#3E6B5C]">
                      {contact.label}
                    </p>
                    <p className="text-sm font-bold text-[#1F2A24] truncate">
                      {contact.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {contact.phone && !isEditing && (
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                        className="min-h-11 px-3 rounded-xl bg-[#B91C1C] text-white text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5" /> Llamar
                      </a>
                    )}
                    {!isEditing && (
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        aria-label={`Editar ${contact.label}`}
                        onClick={() => startEdit(contact)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>

                {!isEditing ? (
                  <div className="space-y-1 text-xs text-[#536058]">
                    <p className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 shrink-0 text-[#3E6B5C]" />
                      <span className="font-mono">
                        {contact.phone || "Sin teléfono guardado"}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-[#3E6B5C]" />
                      <span>{contact.address || "Sin dirección guardada"}</span>
                    </p>
                    {contact.notes && (
                      <p className="text-[11px] text-[#6D7871]">{contact.notes}</p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2.5 pt-1">
                    <input
                      type="text"
                      value={draft.name}
                      onChange={(e) =>
                        setDraft((d) => ({ ...d, name: e.target.value }))
                      }
                      placeholder="Nombre del médico o clínica"
                      className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                    />
                    <input
                      type="tel"
                      value={draft.phone}
                      onChange={(e) =>
                        setDraft((d) => ({ ...d, phone: e.target.value }))
                      }
                      placeholder="Teléfono (ej. 601... o 300...)"
                      className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 font-mono"
                    />
                    <input
                      type="text"
                      value={draft.address}
                      onChange={(e) =>
                        setDraft((d) => ({ ...d, address: e.target.value }))
                      }
                      placeholder="Dirección de urgencias o consultorio"
                      className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                    />
                    <input
                      type="text"
                      value={draft.notes ?? ""}
                      onChange={(e) =>
                        setDraft((d) => ({ ...d, notes: e.target.value }))
                      }
                      placeholder="Nota breve (ej. contrato, sede, horario)"
                      className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                    />
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        size="sm"
                        className="flex-1"
                        onClick={() => saveEdit(contact.id)}
                      >
                        <Check className="w-4 h-4" /> Guardar
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setEditingId(null)}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-[var(--surface-soft)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-[11px] text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Aviso:</strong>{" "}
          Registro familiar y líneas directas. No sustituye valoración pediátrica, médica ni veterinaria. Las fichas paso a paso de RCP/atragantamiento permanecen bloqueadas hasta validación presencial con pediatra/veterinario.
        </div>

        <details className="rounded-2xl bg-[var(--status-danger-soft)] border border-[#FECACA] p-3.5">
          <summary className="min-h-11 cursor-pointer text-xs font-bold text-[var(--status-danger)] flex items-center justify-between">
            <span>Señales de Alerta Roja (Cuándo llamar al 123 / Vet 24h)</span>
          </summary>
          <div className="mt-2.5 space-y-3 text-xs text-[var(--text-primary)]">
            {CARE_RED_FLAGS.map((group) => (
              <div key={group.id} className="space-y-1">
                <p className="font-bold text-[var(--status-danger)]">
                  {group.title} — {group.callTarget}
                </p>
                <ul className="list-disc pl-4 space-y-1">
                  {group.signals.map((sig) => (
                    <li key={sig}>{sig}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>

        <details className="rounded-2xl bg-[var(--status-danger-soft)] border border-[#FECACA] p-3.5">
          <summary className="min-h-11 cursor-pointer text-xs font-bold text-[var(--status-danger)] flex items-center justify-between">
            <span>Activación de Urgencia Veterinaria (4 pasos · Offline)</span>
          </summary>
          <ol className="mt-2.5 space-y-2 text-xs text-[var(--text-primary)]">
            {CANINE_CPR_PROTOCOL.map((item) => (
              <li key={item.step}>
                <strong className="text-[var(--status-danger)]">
                  {item.step}. {item.title}:
                </strong>{" "}
                {item.detail}
              </li>
            ))}
          </ol>
        </details>

        <Link
          to="/rutinas?tab=protocolos"
          onClick={onClose}
          className="min-h-11 w-full rounded-2xl bg-[#EAF2EF] border border-[#CBE0D8] px-4 py-3 text-xs font-semibold text-[#2F5347] flex items-center justify-between"
        >
          <span>Abrir Protocolos SOS y Matriz de Batallas</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </Drawer>
  );
}
