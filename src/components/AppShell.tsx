import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Sun,
  Sparkles,
  Compass,
  PawPrint,
  BookOpen,
  FileText,
  Cloud,
  HardDrive,
  WifiOff,
  Stethoscope,
  ClipboardCheck,
  ShieldCheck,
  ListChecks,
  PhoneCall,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import type { ParentAuthor } from "@/types/family";
import { cn } from "@/lib/utils";
import { EmergencyDrawer } from "./EmergencyDrawer";

const PRIMARY_NAV = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/rutinas", label: "Rutinas", icon: Sun },
  { href: "/asesor", label: "Asesor", icon: Sparkles },
  { href: "/plan", label: "Plan", icon: Compass },
  { href: "/mascotas", label: "Mascotas", icon: PawPrint },
  { href: "/bitacora", label: "Bitácora", icon: BookOpen },
];

const SECONDARY_NAV = [
  { href: "/rutinas?tab=protocolos", label: "Protocolos SOS", icon: ShieldCheck },
  { href: "/plan?tab=ruta_hijos", label: "Ruta Hijos (0–24m)", icon: Sparkles },
  { href: "/plan?tab=habilidades", label: "Habilidades y Juegos", icon: ListChecks },
  { href: "/hogar", label: "Hogar (Tareas/Compras)", icon: Home },
  { href: "/manual", label: "Manual y Cuidadores", icon: FileText },
  { href: "/salud", label: "Salud PAI", icon: Stethoscope },
  { href: "/revision", label: "Revisión Trimestral", icon: ClipboardCheck },
  { href: "/nube", label: "Sincronización Nube", icon: Cloud },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { pathname, search } = useLocation();
  const currentLocation = `${pathname}${search}`;
  const { state, cloudSyncStatus, setActiveParent } = useFamily();
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== "undefined" ? !navigator.onLine : false
  );
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  useEffect(() => {
    const update = () => setIsOffline(!navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  const toggleParent = () => {
    const next: ParentAuthor =
      state.activeParent === "Andrés" ? "Viviana" : "Andrés";
    setActiveParent(next);
  };

  return (
    <div className="min-h-dvh flex bg-[#FAF8F5] text-[#1F2A24]">
      {/* Calm Desktop Sidebar (lg+) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-[#E7E2DA] px-4 py-6 justify-between">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-2xl bg-[#3E6B5C] text-white flex items-center justify-center font-bold shadow-xs">
              NF
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">Núcleo Familiar</p>
              <p className="text-[11px] text-[#536058]">
                Andrés & Viviana · OS
              </p>
            </div>
          </Link>

          <nav aria-label="Navegación escritorio" className="space-y-1">
            {PRIMARY_NAV.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  to={href}
                  className={cn(
                    "flex items-center gap-3 px-3 min-h-11 rounded-2xl text-sm font-medium transition",
                    active
                      ? "bg-[#EAF2EF] text-[#2F5347] font-semibold"
                      : "text-[#536058] hover:bg-[#FAF8F5] hover:text-[#1F2A24]"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </Link>
              );
            })}

            <div className="pt-4 mt-4 border-t border-[#EFECE6] space-y-1">
              {SECONDARY_NAV.map(({ href, label, icon: Icon }) => {
                const active = href.includes("?")
                  ? currentLocation === href
                  : pathname === href;
                return (
                  <Link
                    key={href}
                    to={href}
                    className={cn(
                      "flex items-center gap-3 px-3 min-h-11 rounded-2xl text-xs font-medium transition",
                      active
                        ? "bg-[#EAF2EF] text-[#2F5347] font-semibold"
                        : "text-[#536058] hover:bg-[#FAF8F5] hover:text-[#1F2A24]"
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setEmergencyOpen(true)}
            className="w-full min-h-11 flex items-center justify-center gap-2 px-3.5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-xs font-bold hover:bg-[#FEE2E2] transition"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>Emergencias 1-Tap (Offline)</span>
          </button>

          <button
            type="button"
            onClick={toggleParent}
            className="w-full min-h-11 flex items-center justify-between px-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] text-xs font-semibold hover:bg-[#EFECE6] transition"
          >
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3E6B5C]" />
              Perfil: {state.activeParent}
            </span>
            <span className="text-[11px] text-[#536058]">Cambiar</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Sticky Mobile/Tablet Header with safe-area-inset-top */}
        <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E7E2DA] px-4 pb-3 safe-top lg:hidden">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <Link
                to="/"
                className="w-10 h-10 rounded-xl bg-[#3E6B5C] text-white flex items-center justify-center font-bold shrink-0"
              >
                NF
              </Link>
              <div className="min-w-0">
                <Link
                  to="/"
                  className="text-sm font-bold text-[#1F2A24] leading-tight truncate block"
                >
                  Núcleo Familiar
                </Link>
                <Link
                  to="/nube"
                  className="text-[11px] text-[#536058] flex items-center gap-1 min-h-6"
                >
                  {cloudSyncStatus === "synced" ? (
                    <>
                      <Cloud className="w-3 h-3 text-[#3E6B5C]" /> Supabase en vivo
                    </>
                  ) : (
                    <>
                      <HardDrive className="w-3 h-3 text-[#8C7A6B]" /> Offline · Nube
                    </>
                  )}
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setEmergencyOpen(true)}
                aria-label="Ficha de Emergencias 1-Tap"
                className="min-h-11 px-3 rounded-2xl bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] text-xs font-bold flex items-center gap-1 active:scale-95 transition"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>SOS</span>
              </button>

              <Link
                to="/manual"
                aria-label="Manual y Guía para Cuidadores"
                className={cn(
                  "min-h-11 px-3 rounded-2xl text-xs font-semibold border flex items-center gap-1.5 transition",
                  pathname === "/manual"
                    ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                    : "bg-[#EAF2EF] text-[#2F5347] border-[#CBE0D8]"
                )}
              >
                <FileText className="w-4 h-4" />
                <span>Manual</span>
              </Link>

              <button
                type="button"
                onClick={toggleParent}
                className="min-h-11 px-3 rounded-2xl bg-white border border-[#E7E2DA] text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition"
              >
                <span className="w-2 h-2 rounded-full bg-[#3E6B5C]" />
                <span>{state.activeParent}</span>
              </button>
            </div>
          </div>

          {isOffline && (
            <div className="max-w-2xl mx-auto mt-2 rounded-xl bg-[#FDF3E7] border border-[#F0D4B2] px-3 py-2 text-xs font-medium text-[#8A4B16] flex items-center gap-2">
              <WifiOff className="w-4 h-4 shrink-0" />
              Modo sin conexión: tus guías y checklists funcionan 100% offline.
            </div>
          )}
        </header>

        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-4 lg:pt-8 safe-main-pb lg:pb-10">
          {isOffline && (
            <div className="hidden lg:flex mb-4 rounded-2xl bg-[#FDF3E7] border border-[#F0D4B2] px-4 py-2.5 text-xs font-medium text-[#8A4B16] items-center gap-2">
              <WifiOff className="w-4 h-4 shrink-0" />
              Modo sin conexión activo: los cambios se guardan en IndexedDB y se sincronizarán al reconectar.
            </div>
          )}
          {children}
        </main>
      </div>

      {/* Bottom Tab Bar for iPhone / Mobile (< lg) */}
      <nav
        aria-label="Navegación principal móvil"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E7E2DA] shadow-[0_-4px_20px_rgba(31,42,36,0.06)]"
      >
        <div className="max-w-2xl mx-auto grid grid-cols-6 px-1 pt-1 safe-bottom-nav">
          {PRIMARY_NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                to={href}
                className={cn(
                  "flex flex-col items-center justify-center min-h-12 py-1 rounded-xl transition",
                  active
                    ? "text-[#2F5347] bg-[#EAF2EF]/80 font-semibold"
                    : "text-[#5E6A63]"
                )}
              >
                <Icon className="w-5 h-5 mb-0.5" strokeWidth={active ? 2.3 : 1.8} />
                <span className="text-[10px] leading-none">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <EmergencyDrawer
        open={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
      />
    </div>
  );
}
