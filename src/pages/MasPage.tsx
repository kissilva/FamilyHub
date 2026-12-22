import { Link } from "react-router-dom";
import {
  LayoutGrid,
  Sparkles,
  FileText,
  Sun,
  BookOpen,
  ClipboardCheck,
  Cloud,
  ChevronRight,
  Home,
  ShieldCheck,
  ListChecks,
  GraduationCap,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { Card } from "@/components/ui/card";

const ITEMS = [
  {
    href: "/academia",
    title: "Academia Familiar (Dummy → Experto)",
    subtitle: "8 módulos 24–36m, simulador de crisis, filosofía y tracker",
    icon: GraduationCap,
    accent: "bg-[#EAF1EE] text-[#3F6258]",
  },
  {
    href: "/rutinas?tab=protocolos",
    title: "Protocolos SOS y Batallas",
    subtitle: "17 protocolos 15s + Matriz de Batallas offline",
    icon: ShieldCheck,
    accent: "bg-[#FEF2F2] text-[#B91C1C]",
  },
  {
    href: "/hogar",
    title: "Hogar (Tareas, Agenda y Compras)",
    subtitle: "Estilo Tody, TimeTree, Bring!, limpieza natural y Fénix",
    icon: Home,
    accent: "bg-[#EAF1EE] text-[#3F6258]",
  },
  {
    href: "/asesor",
    title: "¿Qué hago ahora? (Asesor IA)",
    subtitle: "Plan en 5 bloques + historial guardado offline",
    icon: Sparkles,
    accent: "bg-[#FDF1ED] text-[#B45339]",
  },
  {
    href: "/manual",
    title: "Acuerdos y Guía Cuidadores",
    subtitle: "Compartible por WhatsApp + edición Markdown",
    icon: FileText,
    accent: "bg-[#EAF1EE] text-[#3F6258]",
  },
  {
    href: "/plan?tab=ruta_hijos",
    title: "Ruta Hijos (0–24m y Medios)",
    subtitle: "Libros, canciones, podcasts y lista blanca/alerta",
    icon: ListChecks,
    accent: "bg-[#FDF1ED] text-[#B45339]",
  },
  {
    href: "/rutinas",
    title: "Rutinas y Reflexión Semanal",
    subtitle: "Anclas con Mariana, hábitos y autocompasión",
    icon: Sun,
    accent: "bg-[#EAF1EE] text-[#3F6258]",
  },
  {
    href: "/bitacora",
    title: "Bitácora Familiar",
    subtitle: "Registro de hitos, calma y análisis de patrones",
    icon: BookOpen,
    accent: "bg-[#EBF5FB] text-[#0369A1]",
  },
  {
    href: "/revision",
    title: "Revisión Trimestral y Pareja",
    subtitle: "4 pilares, 7 preguntas de pareja y nuevos trimestres",
    icon: ClipboardCheck,
    accent: "bg-[#F3EFE6] text-[#292524]",
  },
  {
    href: "/nube",
    title: "Sincronización Supabase",
    subtitle: "Conectar dispositivos de Andrés y Viviana",
    icon: Cloud,
    accent: "bg-[#EBF5FB] text-[#0369A1]",
  },
];

export function MasPage() {
  const { state, cloudSyncStatus } = useFamily();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-bold text-[#292524] flex items-center gap-2">
          <LayoutGrid className="w-5 h-5 text-[#3F6258]" />
          Más herramientas
        </h1>
        <p className="text-sm text-[#57534E] mt-0.5">
          Perfil activo:{" "}
          <strong className="text-[#292524]">{state.activeParent}</strong> ·{" "}
          {cloudSyncStatus === "synced"
            ? "Sincronizado en Supabase"
            : "Modo offline listo"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {ITEMS.map(({ href, title, subtitle, icon: Icon, accent }) => (
          <Card key={href} className="hover:border-[#3F6258]/40 transition">
            <Link
              to={href}
              className="min-h-18 p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#292524] truncate">
                    {title}
                  </p>
                  <p className="text-xs text-[#57534E] truncate">{subtitle}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#57534E] shrink-0" />
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
