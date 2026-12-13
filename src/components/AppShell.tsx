"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { ParentAuthor } from "@/types/family";

const NAV_ITEMS = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/rutinas", label: "Rutinas", icon: Sun },
  { href: "/asesor", label: "Asesor", icon: Sparkles },
  { href: "/plan", label: "Plan", icon: Compass },
  { href: "/mascotas", label: "Mascotas", icon: PawPrint },
  { href: "/bitacora", label: "Bitácora", icon: BookOpen },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state, cloudSyncStatus, setActiveParent } = useFamily();
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const updateOnline = () => setIsOffline(!navigator.onLine);
    updateOnline();
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);
    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  const toggleParent = () => {
    const next: ParentAuthor = state.activeParent === "Andrés" ? "Viviana" : "Andrés";
    setActiveParent(next);
  };

  return (
    <div className="min-h-screen flex flex-col max-w-2xl mx-auto relative">
      {/* Top Bar — calm, compact, single-hand friendly */}
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E7E2DA] px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/"
              className="w-9 h-9 rounded-xl bg-[#3E6B5C] text-white flex items-center justify-center shadow-sm shrink-0"
            >
              <span className="text-base font-bold tracking-tight">NF</span>
            </Link>
            <div className="min-w-0">
              <Link
                href="/"
                className="text-sm font-bold text-[#1F2A24] leading-tight truncate block"
              >
                Núcleo Familiar
              </Link>
              <Link
                href="/nube"
                className="text-[11px] text-[#5A665F] hover:text-[#3E6B5C] flex items-center gap-1"
              >
                {cloudSyncStatus === "synced" ? (
                  <>
                    <Cloud className="w-3 h-3 text-[#3E6B5C]" /> Supabase en vivo
                  </>
                ) : cloudSyncStatus === "syncing" ? (
                  <>
                    <Cloud className="w-3 h-3 text-[#D46A4E]" /> Sincronizando...
                  </>
                ) : (
                  <>
                    <HardDrive className="w-3 h-3 text-[#8C7A6B]" /> Conectar Supabase
                  </>
                )}
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href="/manual"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                pathname === "/manual"
                  ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                  : "bg-[#EAF2EF] text-[#2F5347] border-[#CBE0D8]"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Manual</span>
            </Link>

            <button
              type="button"
              onClick={toggleParent}
              title="Cambiar perfil activo entre Andrés y Viviana"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E2DA] text-xs font-semibold text-[#1F2A24] shadow-xs active:scale-95 transition"
            >
              <span className="w-2 h-2 rounded-full bg-[#3E6B5C]" />
              <span>{state.activeParent}</span>
            </button>
          </div>
        </div>

        {isOffline && (
          <div className="mt-2 rounded-xl bg-[#FDF3E7] border border-[#F0D4B2] px-3 py-1.5 text-[11px] font-medium text-[#8A4B16] flex items-center gap-1.5">
            <WifiOff className="w-3.5 h-3.5 shrink-0" />
            Modo sin conexión: puedes consultar guías y checklists; tus cambios se guardan localmente.
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 pb-safe-nav">{children}</main>

      {/* Bottom Tab Navigation — designed for thumb reach */}
      <nav
        aria-label="Navegación principal"
        className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E7E2DA] shadow-[0_-4px_20px_rgba(31,42,36,0.05)]"
      >
        <div className="max-w-2xl mx-auto grid grid-cols-6 px-1 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                  active
                    ? "text-[#3E6B5C] bg-[#EAF2EF]/70 font-semibold"
                    : "text-[#6D7871] hover:text-[#1F2A24]"
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" strokeWidth={active ? 2.3 : 1.8} />
                <span className="text-[10px] leading-none">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
