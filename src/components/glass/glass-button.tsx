"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { MagneticWrap } from "@/components/effects/magnetic-wrap";

const glassButtonVariants = cva(
  "relative overflow-hidden inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold tracking-tight transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] active:scale-[0.985]",
  {
    variants: {
      variant: {
        primary:
          "glass-btn-shine bg-gradient-to-r from-[#059669] via-[#10B981] to-[#34D399] text-[#020A06] font-bold border border-[#6EE7B7]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_12px_32px_-10px_rgba(16,185,129,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_16px_38px_-8px_rgba(52,211,153,0.5)] hover:brightness-105",
        secondary:
          "glass-btn-shine glass-panel text-[#F0FDF4] hover:border-[#6EE7B7]/40 hover:bg-[#142A22]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]",
        emerald:
          "glass-btn-shine bg-gradient-to-r from-[#10B981] to-[#34D399] text-[#020A06] font-bold border border-[#6EE7B7]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_12px_30px_-10px_rgba(16,185,129,0.4)] hover:brightness-105",
        outline:
          "glass-subtle text-ink border-[rgba(110,231,183,0.18)] hover:border-[#34D399]/45 hover:bg-emerald-500/10",
        ghost:
          "text-ink-secondary hover:bg-white/[0.06] hover:text-ink",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-xl px-3.5 text-xs",
        lg: "h-12 rounded-2xl px-6 text-base",
        icon: "h-10 w-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {
  asChild?: boolean;
  magnetic?: boolean;
  loading?: boolean;
}

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      magnetic = false,
      loading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const btn = (
      <Comp
        ref={ref}
        disabled={disabled || loading}
        className={cn(glassButtonVariants({ variant, size, className }))}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {children}
          </>
        )}
      </Comp>
    );

    if (magnetic) {
      return <MagneticWrap>{btn}</MagneticWrap>;
    }
    return btn;
  }
);
GlassButton.displayName = "GlassButton";
