import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { FAMILY_CHARACTERS, type CharacterKey } from "@/styles/tokens";
import { FamilyIcon, type FamilyIconName } from "@/components/icons/FamilyIcons";

export function FamilyCard({
  className,
  tone = "surface",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  tone?: "surface" | "cream" | "sage" | "peach" | "rose";
}) {
  const tones = {
    surface: "bg-[var(--surface-card)] border-[var(--border-subtle)]",
    cream: "bg-[var(--surface-soft)] border-[var(--border-warm)]",
    sage: "bg-[var(--surface-tint-sage)] border-[var(--fh-sage)]/50",
    peach: "bg-[var(--surface-tint-peach)] border-[var(--fh-peach)]/70",
    rose: "bg-[var(--surface-tint-rose)] border-[var(--fh-rose)]/70",
  };
  return (
    <div
      className={cn(
        "rounded-3xl border shadow-[var(--shadow-card)] transition",
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function MemberAvatar({
  member,
  size = "md",
  className,
}: {
  member: "mariana" | "baby" | "andres" | "viviana";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims = {
    sm: "w-10 h-10 text-xs",
    md: "w-14 h-14 text-sm",
    lg: "w-20 h-20 text-base",
  }[size];

  if (member === "mariana" || member === "baby") {
    const meta = FAMILY_CHARACTERS[member];
    return (
      <div
        className={cn(
          "rounded-2xl overflow-hidden border shrink-0 bg-[#FAF4EE]",
          meta.accentBorder,
          dims,
          className
        )}
      >
        <img
          src={meta.src}
          alt={meta.alt}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  const initials = member === "andres" ? "AN" : "VI";
  const label = member === "andres" ? "Andrés" : "Viviana";
  return (
    <div
      aria-label={label}
      className={cn(
        "rounded-2xl border border-[var(--border-warm)] bg-[var(--fh-coffee-soft)] text-[var(--fh-coffee)] font-display font-bold flex items-center justify-center shrink-0",
        dims,
        className
      )}
    >
      {initials}
    </div>
  );
}

export function PetAvatar({
  pet,
  size = "md",
  proportional = false,
  className,
}: {
  pet: "mara" | "arya" | "micaela";
  size?: "sm" | "md" | "lg";
  /** Cuando es true, Mara se muestra ligeramente más grande que Arya/Micaela */
  proportional?: boolean;
  className?: string;
}) {
  const meta = FAMILY_CHARACTERS[pet];
  const baseDims = {
    sm: proportional && pet === "mara" ? "w-12 h-12" : "w-10 h-10",
    md: proportional && pet === "mara" ? "w-16 h-16" : "w-14 h-14",
    lg: proportional && pet === "mara" ? "w-24 h-24" : "w-20 h-20",
  }[size];

  return (
    <div
      className={cn(
        "rounded-2xl overflow-hidden border shrink-0 bg-[#FAF4EE]",
        meta.accentBorder,
        baseDims,
        className
      )}
    >
      <img
        src={meta.src}
        alt={meta.alt}
        className="w-full h-full object-contain"
        loading="lazy"
      />
    </div>
  );
}

export function CharacterIllustration({
  character,
  variant = "card",
  className,
}: {
  character: CharacterKey;
  variant?: "hero" | "card" | "emptyState";
  className?: string;
}) {
  const meta = FAMILY_CHARACTERS[character];
  const variantClasses = {
    hero: "w-full max-h-64 sm:max-h-72 rounded-3xl bg-[#FAF4EE] border border-[var(--border-warm)] p-2",
    card: "w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#FAF4EE] border border-[var(--border-subtle)] p-1",
    emptyState: "w-36 h-36 rounded-3xl bg-[#FAF4EE] border border-[var(--border-warm)] p-2 mx-auto",
  }[variant];

  return (
    <div className={cn("overflow-hidden flex items-center justify-center", variantClasses, className)}>
      <img
        src={meta.src}
        alt={meta.alt}
        className="w-full h-full object-contain rounded-2xl"
        loading={variant === "hero" ? "eager" : "lazy"}
      />
    </div>
  );
}

export function SectionHeader({
  title,
  subtitle,
  icon,
  action,
  className,
}: {
  title: string;
  subtitle?: string;
  icon?: FamilyIconName;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-3", className)}>
      <div className="min-w-0">
        <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
          {icon && (
            <span className="w-8 h-8 rounded-xl bg-[var(--fh-sage-soft)] text-[var(--fh-sage-deep)] flex items-center justify-center shrink-0">
              <FamilyIcon name={icon} className="w-4 h-4" />
            </span>
          )}
          <span className="truncate">{title}</span>
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function QuickActionCard({
  to,
  icon,
  title,
  subtitle,
  tone = "surface",
}: {
  to: string;
  icon: FamilyIconName;
  title: string;
  subtitle: string;
  tone?: "surface" | "sage" | "peach" | "rose";
}) {
  return (
    <Link
      to={to}
      className={cn(
        "group min-h-16 rounded-2xl border p-3.5 flex items-center justify-between gap-3 transition hover:shadow-[var(--shadow-card)]",
        tone === "sage" && "bg-[var(--surface-tint-sage)] border-[var(--fh-sage)]/60",
        tone === "peach" && "bg-[var(--surface-tint-peach)] border-[var(--fh-peach)]/70",
        tone === "rose" && "bg-[var(--surface-tint-rose)] border-[var(--fh-rose)]/70",
        tone === "surface" && "bg-[var(--surface-card)] border-[var(--border-subtle)]"
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-white/90 border border-[var(--border-subtle)] text-[var(--fh-coffee)] flex items-center justify-center shrink-0">
          <FamilyIcon name={icon} className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <p className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
            {title}
          </p>
          <p className="text-xs text-[var(--text-secondary)] truncate">{subtitle}</p>
        </div>
      </div>
      <ChevronRight className="w-4 h-4 text-[var(--fh-coffee)] shrink-0 transition group-hover:translate-x-0.5" />
    </Link>
  );
}

export function EmptyState({
  character = "family",
  title,
  description,
  action,
}: {
  character?: CharacterKey;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <FamilyCard tone="cream" className="p-6 text-center space-y-3">
      <CharacterIllustration character={character} variant="emptyState" />
      <div className="space-y-1 max-w-sm mx-auto">
        <p className="font-display text-base font-bold text-[var(--text-primary)]">
          {title}
        </p>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          {description}
        </p>
      </div>
      {action && <div className="pt-1">{action}</div>}
    </FamilyCard>
  );
}

export function NotificationBadge({
  count,
  tone = "mango",
}: {
  count: number;
  tone?: "mango" | "danger" | "sage";
}) {
  if (count <= 0) return null;
  const styles = {
    mango: "bg-[var(--fh-mango)] text-[var(--fh-charcoal)]",
    danger: "bg-[var(--status-danger)] text-white",
    sage: "bg-[var(--fh-sage-deep)] text-white",
  }[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[11px] font-bold font-clinical",
        styles
      )}
    >
      {count}
    </span>
  );
}

export function ProfileCard({
  avatar,
  name,
  subtitle,
  meta,
  footer,
  className,
}: {
  avatar: React.ReactNode;
  name: string;
  subtitle: string;
  meta?: string;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <FamilyCard className={cn("p-4 space-y-3", className)}>
      <div className="flex items-center gap-3.5">
        {avatar}
        <div className="min-w-0 flex-1">
          <p className="font-display text-base font-bold text-[var(--text-primary)] truncate">
            {name}
          </p>
          <p className="text-xs text-[var(--text-secondary)]">{subtitle}</p>
          {meta && (
            <p className="text-[11px] font-clinical text-[var(--fh-coffee)] mt-0.5">
              {meta}
            </p>
          )}
        </div>
      </div>
      {footer && <div className="pt-1 border-t border-[var(--border-subtle)]">{footer}</div>}
    </FamilyCard>
  );
}

export function ReminderCard({
  title,
  dateLabel,
  owner,
  category,
}: {
  title: string;
  dateLabel: string;
  owner?: string;
  category?: string;
}) {
  return (
    <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] px-3.5 py-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-9 h-9 rounded-xl bg-[var(--fh-mango-soft)] text-[var(--fh-coffee)] flex items-center justify-center shrink-0">
          <FamilyIcon name="recordatorios" className="w-4 h-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
            {title}
          </p>
          <p className="text-[11px] text-[var(--text-secondary)]">
            <span className="font-clinical">{dateLabel}</span>
            {owner ? ` · ${owner}` : ""}
          </p>
        </div>
      </div>
      {category && (
        <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[var(--surface-soft)] text-[var(--fh-coffee)] shrink-0">
          {category}
        </span>
      )}
    </div>
  );
}

export function FamilyCalendar({
  events,
}: {
  events: Array<{
    id: string;
    date: string;
    time?: string;
    title: string;
    category: string;
    owner: string;
  }>;
}) {
  if (events.length === 0) {
    return (
      <EmptyState
        character="family"
        title="Agenda familiar despejada"
        description="Agrega próximas citas médicas, veterinarias o espacios de pareja desde Hogar."
      />
    );
  }
  return (
    <div className="space-y-2">
      {events.map((ev) => (
        <ReminderCard
          key={ev.id}
          title={ev.title}
          dateLabel={ev.time ? `${ev.date} · ${ev.time}` : ev.date}
          owner={ev.owner}
          category={ev.category}
        />
      ))}
    </div>
  );
}

export function FinanceSummaryCard({
  title = "Finanzas y Provisiones Familiares",
  items,
  to = "/manual",
}: {
  title?: string;
  items: Array<{ label: string; value: string; hint?: string }>;
  to?: string;
}) {
  return (
    <FamilyCard className="p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-[var(--fh-coffee-soft)] text-[var(--fh-coffee)] flex items-center justify-center">
            <FamilyIcon name="finanzas" className="w-4 h-4" />
          </span>
          <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
            {title}
          </h3>
        </div>
        <Link
          to={to}
          className="text-xs font-semibold text-[var(--fh-sage-deep)] hover:underline"
        >
          Ver acuerdos
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3"
          >
            <p className="text-[11px] font-medium text-[var(--text-secondary)]">
              {item.label}
            </p>
            <p className="font-clinical text-sm font-bold text-[var(--text-primary)] mt-0.5">
              {item.value}
            </p>
            {item.hint && (
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                {item.hint}
              </p>
            )}
          </div>
        ))}
      </div>
    </FamilyCard>
  );
}

export function MedicalDisclaimer({ className }: { className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        "rounded-2xl bg-[var(--surface-soft)] border border-[var(--border-warm)] px-3.5 py-2.5 text-[11px] text-[var(--text-secondary)] flex items-start gap-2",
        className
      )}
    >
      <ShieldAlert className="w-4 h-4 text-[var(--fh-coffee)] shrink-0 mt-0.5" />
      <p>
        <strong className="text-[var(--text-primary)]">
          Orientación educativa y registro familiar privado:
        </strong>{" "}
        esta aplicación no diagnostica ni sustituye la valoración de tu pediatra,
        médico o veterinario. Ante cualquier urgencia, llama al <strong>123</strong>{" "}
        o a tu veterinaria 24h.
      </p>
    </div>
  );
}
