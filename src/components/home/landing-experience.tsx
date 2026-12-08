"use client";

import * as React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemAwarenessSection } from "@/components/sections/problem-awareness-section";
import { EcosystemBentoSection } from "@/components/sections/ecosystem-bento-section";
import { InteractiveExperienceSection } from "@/components/sections/interactive-experience-section";
import { ReadinessAssessmentSection } from "@/components/sections/readiness-assessment-section";
import { MarketSurveySection } from "@/components/sections/market-survey-section";
import { EarlyAccessSection } from "@/components/sections/early-access-section";
import { CommunitySection } from "@/components/sections/community-section";
import { RoadmapSection } from "@/components/sections/roadmap-section";
import { VisionSection } from "@/components/sections/vision-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalConversionSection } from "@/components/sections/final-conversion-section";
import { trackEvent } from "@/lib/client/analytics";

export function LandingExperience() {
  const [selectedChallenges, setSelectedChallenges] = React.useState<string[]>([
    "Expensive legal consultations",
  ]);

  React.useEffect(() => {
    trackEvent("page_view", "landing");
  }, []);

  const toggleChallenge = (title: string) => {
    setSelectedChallenges((prev) =>
      prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title]
    );
  };

  const handleContinueToSurvey = () => {
    const el = document.getElementById("feedback");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProblemAwarenessSection
          selectedChallenges={selectedChallenges}
          onToggleChallenge={toggleChallenge}
          onContinueToSurvey={handleContinueToSurvey}
        />
        <EcosystemBentoSection />
        <InteractiveExperienceSection />
        <ReadinessAssessmentSection />
        <MarketSurveySection
          selectedChallenges={selectedChallenges}
          onToggleChallenge={toggleChallenge}
        />
        <EarlyAccessSection />
        <CommunitySection />
        <RoadmapSection />
        <VisionSection />
        <FaqSection />
        <FinalConversionSection />
      </main>
      <Footer />
    </div>
  );
}
