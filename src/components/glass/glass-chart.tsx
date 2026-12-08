import * as React from "react";
import { GlassCard } from "@/components/glass/glass-card";

export function GlassChart({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <GlassCard variant="surface" className="p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-bold text-ink">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-ink-secondary">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </GlassCard>
  );
}
