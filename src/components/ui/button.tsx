import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] disabled:pointer-events-none disabled:opacity-50 min-h-11 px-4 py-2.5",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--brand-primary)] text-white shadow-[var(--shadow-card)] hover:bg-[var(--brand-primary-hover)]",
        secondary:
          "bg-[var(--surface-tint-sage)] text-[var(--brand-primary)] border border-[var(--fh-sage)]/60 hover:bg-[var(--fh-sage)]/30",
        outline:
          "bg-[var(--surface-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-soft)]",
        ghost:
          "text-[var(--text-secondary)] hover:bg-[var(--surface-soft)]",
        destructive:
          "bg-[var(--status-danger)] text-white hover:bg-[#991B1B]",
      },
      size: {
        default: "min-h-11 px-4 text-sm",
        sm: "min-h-11 px-3 text-xs",
        icon: "min-h-11 min-w-11 p-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";
