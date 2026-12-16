import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border",
  {
    variants: {
      variant: {
        default: "bg-[#EAF2EF] text-[#2F5347] border-[#CBE0D8]",
        amber: "bg-[#FDF3E7] text-[#9A4E16] border-[#F0D4B2]",
        urgent: "bg-[#C0503A] text-white border-[#C0503A]",
        neutral: "bg-[#FAF8F5] text-[#5A665F] border-[#E7E2DA]",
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
