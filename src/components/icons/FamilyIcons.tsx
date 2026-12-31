import {
  Home,
  CalendarDays,
  Users,
  Baby,
  Sparkles,
  HeartPulse,
  PawPrint,
  Wallet,
  PiggyBank,
  ShoppingBasket,
  CheckSquare,
  Bell,
  FileText,
  CalendarHeart,
  Image,
  Settings,
  UserCircle2,
  type LucideProps,
} from "lucide-react";

export type FamilyIconName =
  | "inicio"
  | "calendario"
  | "familia"
  | "hijos"
  | "embarazo"
  | "salud"
  | "mascotas"
  | "finanzas"
  | "presupuesto"
  | "compras"
  | "tareas"
  | "recordatorios"
  | "documentos"
  | "eventos"
  | "fotografias"
  | "configuracion"
  | "perfil";

const ICON_MAP = {
  inicio: Home,
  calendario: CalendarDays,
  familia: Users,
  hijos: Baby,
  embarazo: Sparkles,
  salud: HeartPulse,
  mascotas: PawPrint,
  finanzas: Wallet,
  presupuesto: PiggyBank,
  compras: ShoppingBasket,
  tareas: CheckSquare,
  recordatorios: Bell,
  documentos: FileText,
  eventos: CalendarHeart,
  fotografias: Image,
  configuracion: Settings,
  perfil: UserCircle2,
} as const;

export interface FamilyIconProps extends Omit<LucideProps, "ref"> {
  name: FamilyIconName;
}

/**
 * Biblioteca de iconos consistente con la identidad visual de Family Hub:
 * esquinas redondeadas, trazo suave (1.85) y coloración por tokens globales.
 */
export function FamilyIcon({
  name,
  strokeWidth = 1.85,
  className,
  ...props
}: FamilyIconProps) {
  const Component = ICON_MAP[name];
  return (
    <Component
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
      {...props}
    />
  );
}
