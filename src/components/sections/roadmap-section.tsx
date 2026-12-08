"use client";

import * as React from "react";
import { motion } from "motion/react";
import { CheckCircle2, Compass, Sparkles } from "lucide-react";
import { ROADMAP_STAGES } from "@/config/catalog";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { ScrollReveal } from "@/components/glass/scroll-reveal";

export function RoadmapSection() {
  const [selectedStep, setSelectedStep] = React.useState<number>(4);
  const activeStage =
    ROADMAP_STAGES.find((s) => s.step === selectedStep) || ROADMAP_STAGES[3];

  return (
    <section
      id="roadmap"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <Badge variant="default">Development Journey</Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Transparent Product Roadmap
            </h2>
            <p className="text-base text-ink-secondary sm:text-lg">
              We are currently in{" "}
              <strong className="text-ink">
                Concept Validation &amp; Market Research
              </strong>
              . Click any milestone to see how customer research determines
              what ships next.
            </p>
          </div>
          <Badge variant="emerald" className="self-start">
            <Compass className="h-3.5 w-3.5 text-[#34D399]" />
            <span>Current Stage: Concept Validation &amp; Research</span>
          </Badge>
        </ScrollReveal>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP_STAGES.map((stage, idx) => {
            const isSelected = selectedStep === stage.step;
            const isCurrent = stage.status === "current";
            const isCompleted = stage.status === "completed";

            return (
              <motion.button
                key={stage.step}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => setSelectedStep(stage.step)}
                className={`group rounded-[22px] border p-5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "glass-elevated glass-refraction-ring border-[#34D399]/50 shadow-[0_0_28px_-12px_rgba(16,185,129,0.4)]"
                    : isCurrent
                      ? "glass-panel border-[#6EE7B7]/30"
                      : "glass-subtle hover:border-[#6EE7B7]/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-muted">
                    Stage 0{stage.step}
                  </span>
                  {isCompleted && (
                    <Badge variant="neutral">
                      <CheckCircle2 className="h-3 w-3 text-[#34D399]" />
                      Foundation
                    </Badge>
                  )}
                  {isCurrent && (
                    <Badge variant="emerald">
                      <Sparkles className="h-3 w-3" />
                      Active Now
                    </Badge>
                  )}
                  {stage.status === "upcoming" && (
                    <Badge variant="neutral">Planned</Badge>
                  )}
                </div>

                <h3 className="mt-3.5 font-display text-base font-bold text-ink">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {stage.summary}
                </p>
              </motion.button>
            );
          })}
        </div>

        <GlassCard
          variant="elevated"
          className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-xs text-[#6EE7B7]">
              <span>STAGE 0{activeStage.step} FOCUS</span>
              <span>•</span>
              <span className="uppercase">{activeStage.status}</span>
            </div>
            <h4 className="font-display text-xl font-bold text-ink">
              {activeStage.title}
            </h4>
            <p className="text-sm text-ink-secondary">{activeStage.detail}</p>
          </div>
          <p className="text-xs font-mono text-ink-muted shrink-0 sm:max-w-[270px] sm:text-right">
            Timelines remain unconfirmed until validation benchmarks and pilot
            readiness are verified.
          </p>
        </GlassCard>
      </div>
    </section>
  );
}
