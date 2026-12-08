"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GlassSurveyForm } from "@/components/glass/glass-survey-form";
import {
  AnimatedSectionHeading,
  ScrollReveal,
} from "@/components/glass/scroll-reveal";

interface MarketSurveySectionProps {
  selectedChallenges: string[];
  onToggleChallenge: (title: string) => void;
}

export function MarketSurveySection({
  selectedChallenges,
  onToggleChallenge,
}: MarketSurveySectionProps) {
  return (
    <section
      id="feedback"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <AnimatedSectionHeading
          badge={
            <Badge variant="default">
              <Sparkles className="h-3.5 w-3.5 text-[#34D399]" />
              <span>Market Validation &amp; Customer Feedback</span>
            </Badge>
          }
          title="Don't Just Use the Future. Help Us Build It."
          subtitle="A brief, conversational 5-step walkthrough to capture your priorities and willingness-to-pay perspective. Anonymous mode supported."
        />

        <ScrollReveal>
          <GlassSurveyForm
            selectedChallenges={selectedChallenges}
            onToggleChallenge={onToggleChallenge}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
