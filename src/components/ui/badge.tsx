import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide backdrop-blur-md transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[#6EE7B7]/25 bg-[#10B981]/10 text-emerald-900 dark:text-[#6EE7B7] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
        violet:
          "border-[#6EE7B7]/20 bg-[#142A22]/70 text-emerald-900 dark:text-[#A3BDB3] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]",
        emerald:
          "border-[#34D399]/35 bg-[#10B981]/15 text-emerald-950 dark:text-[#6EE7B7] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]",
        amber:
          "border-amber-400/35 bg-amber-500/10 text-amber-900 dark:text-amber-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]",
        neutral:
          "border-[var(--border-glass)] bg-white/[0.04] text-ink-secondary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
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
