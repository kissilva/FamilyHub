import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Drawer({ open, onClose, title, children }: DrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={cn(
          "w-full sm:max-w-lg bg-[#FAF8F5] rounded-t-3xl sm:rounded-3xl border border-[#E7E2DA] shadow-xl max-h-[88dvh] flex flex-col overflow-hidden",
          "pb-[max(1rem,env(safe-area-inset-bottom))]"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 px-5 pt-4 pb-3 border-b border-[#E7E2DA] bg-white">
          <h2 className="text-base font-bold text-[#1F2A24]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="min-h-11 min-w-11 flex items-center justify-center rounded-xl text-[#5A665F] hover:bg-[#FAF8F5]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
