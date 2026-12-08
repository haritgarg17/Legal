import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const glassCardVariants = cva("relative overflow-hidden transition-all duration-300", {
  variants: {
    variant: {
      subtle: "glass-subtle rounded-2xl",
      surface: "glass-panel rounded-[22px]",
      elevated: "glass-elevated glass-refraction-ring rounded-[24px]",
      spatial:
        "glass-elevated glass-refraction-ring rounded-[28px] shadow-[0_32px_90px_-28px_rgba(2,10,6,0.9)]",
    },
    interactive: {
      true: "hover:-translate-y-0.5 hover:border-emerald-300/35",
      false: "",
    },
  },
  defaultVariants: {
    variant: "surface",
    interactive: false,
  },
});

export interface GlassCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof glassCardVariants> {
  reflection?: boolean;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant, interactive, reflection = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(glassCardVariants({ variant, interactive }), className)}
        {...props}
      >
        {reflection && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-200/25 to-transparent"
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";
