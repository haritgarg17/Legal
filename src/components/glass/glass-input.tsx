import * as React from "react";
import { cn } from "@/lib/utils";

export const GlassInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    ref={ref}
    className={cn(
      "flex h-11 w-full rounded-2xl border border-[var(--border-glass)] bg-white/[0.04] dark:bg-[#0B2119]/60 px-4 py-2 text-sm text-ink placeholder:text-ink-muted/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all focus:border-[#34D399]/60 focus:bg-white/[0.07] dark:focus:bg-[#142A22]/80 focus:outline-none focus:ring-2 focus:ring-[#10B981]/25 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  />
));
GlassInput.displayName = "GlassInput";

export const GlassTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[115px] w-full rounded-2xl border border-[var(--border-glass)] bg-white/[0.04] dark:bg-[#0B2119]/60 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all focus:border-[#34D399]/60 focus:bg-white/[0.07] dark:focus:bg-[#142A22]/80 focus:outline-none focus:ring-2 focus:ring-[#10B981]/25 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  />
));
GlassTextarea.displayName = "GlassTextarea";

export const GlassSelect = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "flex h-11 w-full rounded-2xl border border-[var(--border-glass)] bg-surface/95 dark:bg-[#0B2119]/90 px-4 text-sm text-ink backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all focus:border-[#34D399]/60 focus:outline-none focus:ring-2 focus:ring-[#10B981]/25 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
GlassSelect.displayName = "GlassSelect";

export const GlassLabel = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-ink-secondary",
      className
    )}
    {...props}
  />
));
GlassLabel.displayName = "GlassLabel";
