"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, HelpCircle } from "lucide-react";
import { BUSINESS_CHALLENGES } from "@/config/catalog";
import { SpotlightCard } from "@/components/glass/spotlight-card";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import { ScrollReveal } from "@/components/glass/scroll-reveal";
import { Badge } from "@/components/ui/badge";
import { trackEvent } from "@/lib/client/analytics";

interface ProblemAwarenessSectionProps {
  selectedChallenges: string[];
  onToggleChallenge: (title: string) => void;
  onContinueToSurvey: () => void;
}

export function ProblemAwarenessSection({
  selectedChallenges,
  onToggleChallenge,
  onContinueToSurvey,
}: ProblemAwarenessSectionProps) {
  return (
    <section
      id="challenges"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <ScrollReveal className="space-y-4">
              <Badge variant="amber">The Operational Reality</Badge>
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl lg:leading-[1.08]">
                Running a Business Is Hard Enough. Legal Compliance
                Shouldn&apos;t Make It Harder.
              </h2>
              <p className="text-base leading-relaxed text-ink-secondary">
                Indian startups and SMEs juggle statutory filings, agreements,
                and HR compliance across fragmented spreadsheets and costly
                ad-hoc calls.
              </p>
            </ScrollReveal>

            <GlassCard variant="elevated" className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#10B981]/15 border border-[#6EE7B7]/30 text-[#6EE7B7]">
                  <HelpCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">
                    Which of these challenges does your business face?
                  </p>
                  <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                    Select any cards on the right. We&apos;ll carry your
                    selections directly into Step 2 of the Market Validation
                    Survey.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <span className="font-mono text-xs text-[#6EE7B7]">
                  {selectedChallenges.length} selected
                </span>
                <GlassButton
                  size="sm"
                  variant="primary"
                  magnetic
                  onClick={() => {
                    trackEvent("challenges_continue_to_survey", "challenges", {
                      count: selectedChallenges.length,
                    });
                    onContinueToSurvey();
                  }}
                >
                  <span>Continue to Survey</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </GlassButton>
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {BUSINESS_CHALLENGES.map((item, idx) => {
              const isSelected = selectedChallenges.includes(item.title);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                >
                  <SpotlightCard
                    variant={isSelected ? "elevated" : "surface"}
                    glowAccent={isSelected ? "mint" : "emerald"}
                    className={`h-full transition-all ${
                      isSelected
                        ? "border-[#34D399]/50 shadow-[0_0_28px_-12px_rgba(16,185,129,0.4)]"
                        : ""
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onToggleChallenge(item.title)}
                      className="flex h-full w-full flex-col justify-between p-5 text-left cursor-pointer"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6EE7B7]">
                            {item.category}
                          </span>
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isSelected
                                ? "border-[#34D399] bg-[#10B981] text-[#020A06]"
                                : "border-[var(--border-glass)] bg-white/[0.04]"
                            }`}
                          >
                            {isSelected && <Check className="h-3.5 w-3.5" />}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-base font-bold text-ink leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs font-medium text-[#6EE7B7]">
                          {item.impact}
                        </p>
                      </div>
                      <p className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-ink-secondary">
                        {item.story}
                      </p>
                    </button>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
