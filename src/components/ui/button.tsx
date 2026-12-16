import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6B5C] disabled:pointer-events-none disabled:opacity-50 min-h-11 px-4 py-2.5",
  {
    variants: {
      variant: {
        default: "bg-[#3E6B5C] text-white shadow-xs hover:bg-[#32574B]",
        secondary:
          "bg-[#EAF2EF] text-[#2F5347] border border-[#CBE0D8] hover:bg-[#DCECE6]",
        outline:
          "bg-white text-[#1F2A24] border border-[#E7E2DA] hover:bg-[#FAF8F5]",
        ghost: "text-[#4A574F] hover:bg-[#EFECE6]",
        destructive: "bg-[#C0503A] text-white hover:bg-[#A6422E]",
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
