import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--surface-tint-sage)] text-[var(--brand-primary)] border-[var(--fh-sage)]/60",
        amber:
          "bg-[var(--fh-mango-soft)] text-[var(--fh-coffee)] border-[var(--fh-peach)]",
        rose:
          "bg-[var(--fh-rose-soft)] text-[var(--fh-coffee)] border-[var(--fh-rose)]",
        urgent:
          "bg-[var(--status-danger)] text-white border-[var(--status-danger)]",
        neutral:
          "bg-[var(--surface-soft)] text-[var(--text-secondary)] border-[var(--border-subtle)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
