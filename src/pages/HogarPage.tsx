import React, { useMemo, useState } from "react";
import {
  Home,
  CheckCircle2,
  Circle,
  Calendar,
  ShoppingCart,
  Sparkles,
  Plus,
  Trash2,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import {
  NATURAL_CLEANING_RECIPES,
  PARENTAL_CALM_MICRO_TOOLS,
} from "@/data/curatedResources";
import type {
  SharedEventCategory,
  ShoppingCategory,
} from "@/types/family";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FenixNutritionCard } from "@/components/FenixNutritionCard";

type HogarTab = "tareas" | "calendario" | "compras" | "limpieza";

function daysSince(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  const last = new Date(y, (m || 1) - 1, d || 1);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(
    0,
    Math.round((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24))
  );
}

export function HogarPage() {
  const {
    state,
    completeHomeChore,
    addHomeChore,
    addSharedEvent,
    deleteSharedEvent,
    addShoppingItem,
    toggleShoppingItem,
    clearBoughtShoppingItems,
  } = useFamily();

  const [tab, setTab] = useState<HogarTab>("tareas");

  // New chore (Tody)
  const [choreTitle, setChoreTitle] = useState("");
  const [choreArea, setChoreArea] = useState("Cocina");
  const [choreFreq, setChoreFreq] = useState("7");

  // New shared event (TimeTree)
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [eventTime, setEventTime] = useState("09:00");
  const [eventCategory, setEventCategory] =
    useState<SharedEventCategory>("Hogar");

  // New shopping item (Bring!)
  const [shopName, setShopName] = useState("");
  const [shopCategory, setShopCategory] = useState<ShoppingCategory>("Mercado");

  const homeOps = state.homeOps;
  const chores = useMemo(() => homeOps?.chores ?? [], [homeOps?.chores]);
  const sharedEvents = useMemo(
    () => homeOps?.sharedEvents ?? [],
    [homeOps?.sharedEvents]
  );
  const shoppingList = useMemo(
    () => homeOps?.shoppingList ?? [],
    [homeOps?.shoppingList]
  );

  const pendingShopCount = shoppingList.filter((i) => !i.bought).length;

  const handleAddChore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!choreTitle.trim()) return;
    addHomeChore({
      area: choreArea,
      title: choreTitle.trim(),
      frequencyDays: Math.max(1, Number(choreFreq) || 7),
      assignedTo: "Ambos",
    });
    setChoreTitle("");
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim()) return;
    addSharedEvent({
      date: eventDate,
      time: eventTime || undefined,
      category: eventCategory,
      title: eventTitle.trim(),
      owner: state.activeParent,
    });
    setEventTitle("");
  };

  const handleAddShop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName.trim()) return;
    addShoppingItem(shopName, shopCategory);
    setShopName("");
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Home className="w-5 h-5 text-[#3E6B5C]" />
          Hogar en Pareja
        </h1>
        <p className="text-xs text-[#536058] mt-0.5">
          Tareas rotativas (tipo Tody), calendario compartido (tipo TimeTree), lista de compras (tipo Bring!) y limpieza natural.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-1.5 bg-[#EFECE6] p-1 rounded-2xl">
        {(
          [
            { id: "tareas", label: "Tareas", icon: CheckCircle2 },
            { id: "calendario", label: "Agenda", icon: Calendar },
            { id: "compras", label: `Compras (${pendingShopCount})`, icon: ShoppingCart },
            { id: "limpieza", label: "Natural", icon: Sparkles },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`min-h-11 flex items-center justify-center gap-1 px-1.5 rounded-xl text-[11px] font-semibold transition ${
              tab === id ? "bg-white text-[#1F2A24] shadow-2xs" : "text-[#536058]"
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: Tody-inspired rotating chores */}
      {tab === "tareas" && (
        <div className="space-y-3">
          <div className="space-y-2">
            {chores.map((chore) => {
              const elapsed = daysSince(chore.lastDoneDate);
              const overdue = elapsed >= chore.frequencyDays;
              const soon = !overdue && elapsed >= Math.max(1, chore.frequencyDays - 1);
              return (
                <Card key={chore.id}>
                  <CardContent className="flex items-center justify-between gap-3 py-3.5">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Badge variant="neutral">{chore.area}</Badge>
                        <Badge
                          variant={
                            overdue ? "urgent" : soon ? "amber" : "default"
                          }
                        >
                          {overdue
                            ? `Toca hoy (hace ${elapsed}d)`
                            : soon
                              ? "Toca pronto"
                              : `Al día (cada ${chore.frequencyDays}d)`}
                        </Badge>
                      </div>
                      <p className="text-sm font-bold text-[#1F2A24]">
                        {chore.title}
                      </p>
                      <p className="text-[11px] text-[#536058]">
                        Última vez: {chore.lastDoneDate} · {chore.assignedTo}
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant={overdue ? "default" : "secondary"}
                      onClick={() => completeHomeChore(chore.id)}
                    >
                      Hecho hoy
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardContent>
              <form onSubmit={handleAddChore} className="space-y-2.5">
                <p className="text-xs font-bold text-[#3E6B5C]">
                  Agregar tarea rotativa
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={choreTitle}
                    onChange={(e) => setChoreTitle(e.target.value)}
                    placeholder="Ej. Lavar filtro purificador"
                    className="sm:col-span-2 min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                  />
                  <select
                    value={choreArea}
                    onChange={(e) => setChoreArea(e.target.value)}
                    className="min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                  >
                    <option value="Cocina">Cocina</option>
                    <option value="Baño">Baño</option>
                    <option value="Sala / Pisos">Sala / Pisos</option>
                    <option value="Habitaciones">Habitaciones</option>
                    <option value="Mascotas">Mascotas</option>
                    <option value="Bebé">Bebé</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-xs text-[#536058] flex items-center gap-2">
                    Cada (días):
                    <input
                      type="number"
                      min={1}
                      max={90}
                      value={choreFreq}
                      onChange={(e) => setChoreFreq(e.target.value)}
                      className="w-20 min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                    />
                  </label>
                  <Button type="submit" size="sm" className="ml-auto">
                    <Plus className="w-4 h-4" /> Añadir
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 2: TimeTree-inspired shared calendar */}
      {tab === "calendario" && (
        <div className="space-y-3">
          <div className="space-y-2">
            {sharedEvents.map((ev) => (
              <Card key={ev.id}>
                <CardContent className="flex items-start justify-between gap-2 py-3.5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Badge>{ev.category}</Badge>
                      <span className="text-xs font-mono font-semibold text-[#2F5347]">
                        {ev.date} {ev.time ? `· ${ev.time}` : ""}
                      </span>
                      <span className="text-[11px] text-[#536058]">
                        ({ev.owner})
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#1F2A24]">{ev.title}</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Eliminar evento"
                    onClick={() => deleteSharedEvent(ev.id)}
                    className="min-h-11 min-w-11 flex items-center justify-center text-[#9AA69F] hover:text-[#C0503A]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardContent>
              <form onSubmit={handleAddEvent} className="space-y-2.5">
                <p className="text-xs font-bold text-[#3E6B5C]">
                  Agendar cita o plan compartido
                </p>
                <input
                  type="text"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="Ej. Vacuna Mariana / Control Mara / Cita en pareja"
                  className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5"
                  />
                  <input
                    type="time"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5"
                  />
                  <select
                    value={eventCategory}
                    onChange={(e) =>
                      setEventCategory(e.target.value as SharedEventCategory)
                    }
                    className="min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5"
                  >
                    <option value="Pediatra">Pediatra</option>
                    <option value="Veterinaria">Veterinaria</option>
                    <option value="Pareja">Pareja</option>
                    <option value="Hogar">Hogar</option>
                    <option value="Trabajo">Trabajo</option>
                  </select>
                </div>
                <Button type="submit" size="sm" className="w-full">
                  <Plus className="w-4 h-4" /> Guardar en agenda compartida
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 3: Bring!-inspired shared shopping list + Fénix Nutrition */}
      {tab === "compras" && (
        <div className="space-y-3">
          <FenixNutritionCard />

          <Card>
            <CardContent>
              <form onSubmit={handleAddShop} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="Agregar producto al mercado..."
                  className="flex-1 min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                />
                <select
                  value={shopCategory}
                  onChange={(e) =>
                    setShopCategory(e.target.value as ShoppingCategory)
                  }
                  className="min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3"
                >
                  <option value="Mercado">Mercado</option>
                  <option value="Bebé">Bebé</option>
                  <option value="Mascotas">Mascotas</option>
                  <option value="Aseo natural">Aseo natural</option>
                  <option value="Otro">Otro</option>
                </select>
                <Button type="submit" size="sm">
                  <Plus className="w-4 h-4" /> Añadir
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-2">
            {shoppingList.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleShoppingItem(item.id)}
                className={`w-full min-h-12 text-left rounded-2xl p-3.5 border flex items-center justify-between gap-2 transition ${
                  item.bought
                    ? "bg-[#F6FAF8] border-[#CBE0D8]"
                    : "bg-white border-[#E7E2DA]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.bought ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3E6B5C] shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#9AA69F] shrink-0" />
                  )}
                  <span
                    className={`text-sm font-semibold truncate ${
                      item.bought ? "line-through text-[#536058]" : ""
                    }`}
                  >
                    {item.name}
                  </span>
                </div>
                <Badge variant="neutral">{item.category}</Badge>
              </button>
            ))}
          </div>

          {shoppingList.some((i) => i.bought) && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full"
              onClick={clearBoughtShoppingItems}
            >
              Limpiar productos comprados
            </Button>
          )}
        </div>
      )}

      {/* TAB 4: Rutina mínima + Limpieza natural */}
      {tab === "limpieza" && (
        <div className="space-y-3">
          <Card className="bg-[#F6FAF8] border-[#CBE0D8]">
            <CardContent className="space-y-1.5">
              <h2 className="text-sm font-bold text-[#2F5347]">
                Rutina mínima de la casa (anti-burnout)
              </h2>
              <ul className="space-y-1 text-xs text-[#36423B]">
                {PARENTAL_CALM_MICRO_TOOLS.map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {NATURAL_CLEANING_RECIPES.map((rec) => (
              <Card key={rec.id}>
                <CardContent className="space-y-1.5">
                  <h3 className="text-sm font-bold text-[#1F2A24]">
                    {rec.title}
                  </h3>
                  <p className="text-xs text-[#2F5347] font-medium">
                    {rec.ingredients}
                  </p>
                  <p className="text-xs text-[#536058]">{rec.useCase}</p>
                  <p className="text-[11px] text-[#8E2A17] bg-[#FFF6F4] p-2 rounded-xl">
                    <strong>Seguridad bebé/mascotas:</strong> {rec.safetyNote}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
