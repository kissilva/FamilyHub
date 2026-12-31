import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sun,
  Compass,
  HeartPulse,
  LayoutGrid,
  Sparkles,
  FileText,
  BookOpen,
  ClipboardCheck,
  Cloud,
  WifiOff,
  CheckCircle2,
  HardDrive,
  ShieldCheck,
  ListChecks,
  Home,
  PhoneCall,
  GraduationCap,
  Smartphone,
  Laptop,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { useDeviceContext } from "@/hooks/useDeviceContext";
import type { ParentAuthor } from "@/types/family";
import { cn } from "@/lib/utils";
import { EmergencyDrawer } from "./EmergencyDrawer";
import { FAMILY_ASSETS } from "@/styles/tokens";

const MOBILE_TABS = [
  { href: "/", label: "Hoy", icon: Sun, match: ["/", "/rutinas"] },
  { href: "/plan", label: "Crianza", icon: Compass, match: ["/plan", "/crianza"] },
  {
    href: "/cuidados",
    label: "Cuidados",
    icon: HeartPulse,
    match: ["/cuidados", "/mascotas", "/salud"],
  },
  {
    href: "/mas",
    label: "Más",
    icon: LayoutGrid,
    match: ["/mas", "/hogar", "/asesor", "/manual", "/bitacora", "/revision", "/nube"],
  },
];

const DESKTOP_SECONDARY = [
  { href: "/academia", label: "Academia (Dummy → Experto)", icon: GraduationCap },
  { href: "/rutinas?tab=protocolos", label: "Protocolos SOS (17)", icon: ShieldCheck },
  { href: "/plan?tab=ruta_hijos", label: "Ruta Hijos (0–24m)", icon: Sparkles },
  { href: "/plan?tab=habilidades", label: "Habilidades y Juegos", icon: ListChecks },
  { href: "/hogar", label: "Hogar (Tareas/Compras)", icon: Home },
  { href: "/asesor", label: "¿Qué hago ahora? (IA)", icon: Sparkles },
  { href: "/manual", label: "Acuerdos y Cuidadores", icon: FileText },
  { href: "/bitacora", label: "Bitácora Familiar", icon: BookOpen },
  { href: "/revision", label: "Revisión Trimestral", icon: ClipboardCheck },
  { href: "/nube", label: "Sincronización Nube", icon: Cloud },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { pathname, search } = useLocation();
  const currentLocation = `${pathname}${search}`;
  const { state, cloudSyncStatus, setActiveParent } = useFamily();
  const { isIphone, toggleDeviceMode } = useDeviceContext();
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
    <div className="min-h-dvh flex bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Calm Desktop Sidebar (lg+) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[var(--surface-card)] border-r border-[var(--border-subtle)] px-4 py-5 justify-between overflow-y-auto">
        <div className="space-y-5">
          <Link to="/" className="flex items-center gap-3 px-2">
            <img
              src={FAMILY_ASSETS.familyHero}
              alt="Family Hub"
              className="w-11 h-11 rounded-2xl object-cover border border-[var(--border-warm)] bg-[var(--surface-soft)] shadow-[var(--shadow-card)] shrink-0"
            />
            <div>
              <p className="font-display text-sm font-bold leading-tight text-[var(--text-primary)]">
                Family Hub
              </p>
              <p className="text-xs text-[var(--fh-coffee)]">Andrés & Viviana</p>
            </div>
          </Link>

          <nav aria-label="Navegación escritorio" className="space-y-1">
            {MOBILE_TABS.map(({ href, label, icon: Icon, match }) => {
              const active =
                href === "/"
                  ? pathname === "/" && !search
                  : match.some((m) => pathname === m && !search);
              return (
                <Link
                  key={href}
                  to={href}
                  className={cn(
                    "flex items-center gap-3 px-3.5 min-h-11 rounded-2xl text-sm font-semibold transition",
                    active
                      ? "bg-[var(--surface-tint-sage)] text-[var(--brand-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-soft)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </Link>
              );
            })}

            <div className="pt-3 mt-3 border-t border-[#E6DFD3] space-y-1">
              {DESKTOP_SECONDARY.map(({ href, label, icon: Icon }) => {
                const active = href.includes("?")
                  ? currentLocation === href
                  : pathname === href;
                return (
                  <Link
                    key={href}
                    to={href}
                    className={cn(
                      "flex items-center gap-3 px-3.5 min-h-10 rounded-2xl text-xs font-medium transition",
                      active
                        ? "bg-[#EAF1EE] text-[#2F4B43] font-semibold"
                        : "text-[#57534E] hover:bg-[#F3EFE6] hover:text-[#292524]"
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        <div className="space-y-2 pt-4">
          <button
            type="button"
            onClick={toggleDeviceMode}
            className="w-full min-h-10 flex items-center justify-between px-3.5 rounded-2xl bg-[#F3EFE6] text-xs font-semibold text-[#292524] hover:bg-[#EAE3D7] transition"
          >
            <span className="flex items-center gap-2">
              {isIphone ? (
                <Smartphone className="w-3.5 h-3.5 text-[#B45339]" />
              ) : (
                <Laptop className="w-3.5 h-3.5 text-[#3F6258]" />
              )}
              {isIphone ? "Modo iPhone" : "Modo Mac"}
            </span>
            <span className="text-[11px] text-[#57534E]">Cambiar</span>
          </button>

          <button
            type="button"
            onClick={() => setEmergencyOpen(true)}
            className="w-full min-h-11 flex items-center justify-center gap-2 px-3.5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-xs font-bold hover:bg-[#FEE2E2] transition"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>Emergencias 1-Tap</span>
          </button>

          <Link
            to="/nube"
            className="min-h-10 flex items-center gap-2 px-3.5 rounded-2xl bg-[#F3EFE6] text-xs font-medium text-[#57534E] hover:text-[#292524] transition"
          >
            {isOffline ? (
              <>
                <WifiOff className="w-3.5 h-3.5 text-[#B45339] shrink-0" />
                <span>Sin red · Local</span>
              </>
            ) : cloudSyncStatus === "synced" ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3F6258] shrink-0" />
                <span>Sincronizado · Offline</span>
              </>
            ) : (
              <>
                <HardDrive className="w-3.5 h-3.5 text-[#3F6258] shrink-0" />
                <span>Offline listo · Nube</span>
              </>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleParent}
            className="w-full min-h-11 flex items-center justify-between px-3.5 rounded-2xl bg-white border border-[#E6DFD3] text-xs font-semibold hover:bg-[#F3EFE6] transition"
          >
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3F6258]" />
              Perfil: {state.activeParent}
            </span>
            <span className="text-[11px] text-[#57534E]">Cambiar</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Sticky Mobile Header */}
        <header className="sticky top-0 z-30 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E6DFD3] px-4 pb-3 safe-top lg:hidden">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-[#3F6258] text-white flex items-center justify-center font-display font-bold shrink-0">
                NF
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#292524] leading-tight truncate">
                  Núcleo Familiar
                </p>
                <span className="inline-flex items-center gap-1 text-xs text-[#57534E]">
                  {isOffline ? (
                    <>
                      <WifiOff className="w-3 h-3 text-[#B45339]" /> Sin red
                    </>
                  ) : cloudSyncStatus === "synced" ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-[#3F6258]" /> Nube + Offline
                    </>
                  ) : (
                    <>
                      <HardDrive className="w-3 h-3 text-[#3F6258]" /> Offline listo
                    </>
                  )}
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleDeviceMode}
                aria-label="Cambiar modo iPhone o Mac"
                className="min-h-11 min-w-11 px-2.5 rounded-2xl bg-white border border-[#E6DFD3] text-xs font-semibold flex items-center justify-center gap-1 active:scale-95 transition"
              >
                {isIphone ? (
                  <Smartphone className="w-4 h-4 text-[#B45339]" />
                ) : (
                  <Laptop className="w-4 h-4 text-[#3F6258]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setEmergencyOpen(true)}
                aria-label="Ficha de Emergencias 1-Tap"
                className="min-h-11 px-3 rounded-2xl bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] text-xs font-bold flex items-center gap-1 active:scale-95 transition"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>SOS</span>
              </button>

              <button
                type="button"
                onClick={toggleParent}
                aria-label="Cambiar perfil activo"
                className="min-h-11 px-3 rounded-2xl bg-white border border-[#E6DFD3] text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition"
              >
                <span className="w-2 h-2 rounded-full bg-[#3F6258]" />
                <span>{state.activeParent}</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-5 lg:pt-8 safe-main-pb lg:pb-12">
          {children}
        </main>
      </div>

      {/* Bottom Tab Bar — 4 Clean Tabs (Hoy | Crianza | Cuidados | Más) */}
      <nav
        aria-label="Navegación principal móvil"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E6DFD3] shadow-[0_-4px_20px_rgba(41,37,36,0.06)]"
      >
        <div className="max-w-2xl mx-auto grid grid-cols-4 gap-1 px-2 pt-1.5 safe-bottom-nav">
          {MOBILE_TABS.map(({ href, label, icon: Icon, match }) => {
            const active = match.includes(pathname);
            return (
              <Link
                key={href}
                to={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center justify-center min-h-12 py-1.5 rounded-2xl transition",
                  active
                    ? "text-[#3F6258] bg-[#EAF1EE] font-semibold"
                    : "text-[#57534E] hover:bg-[#F3EFE6]"
                )}
              >
                <Icon className="w-5 h-5 mb-0.5" strokeWidth={active ? 2.2 : 1.8} />
                <span className="text-xs leading-none">{label}</span>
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
