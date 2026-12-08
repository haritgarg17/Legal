"use client";

import * as React from "react";
import { AnimatedBentoGrid } from "@/components/glass/animated-bento-grid";
import { AnimatedSectionHeading } from "@/components/glass/scroll-reveal";
import { Badge } from "@/components/ui/badge";

export function EcosystemBentoSection() {
  return (
    <section
      id="solutions"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <AnimatedSectionHeading
          align="left"
          badge={<Badge variant="default">Proposed Product Architecture</Badge>}
          title="One Platform. Multiple Solutions. Endless Possibilities."
          subtitle="Explore our core concept modules alongside exploratory future enhancements — shaped directly through market validation."
        />

        <AnimatedBentoGrid />

        <p className="text-center text-xs font-mono text-ink-muted">
          Note: All module previews represent illustrative product concepts
          currently in pre-launch validation.
        </p>
      </div>
    </section>
  );
}
