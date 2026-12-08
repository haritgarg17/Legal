import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AuroraBackground } from "@/components/glass/aurora-background";
import { GlassCard } from "@/components/glass/glass-card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Legal Disclaimer",
  description: `Important informational and pre-launch disclaimer for ${brandConfig.name}.`,
};

export default function DisclaimerPage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <AuroraBackground fixed className="opacity-70" />
      <Navbar />
      <main className="relative z-10 flex-1 pt-32 pb-24">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <Badge variant="amber">Important Notice</Badge>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-5xl">
              Legal Disclaimer
            </h1>
          </div>

          <GlassCard variant="spatial" className="p-6 sm:p-10 space-y-6 text-sm leading-relaxed text-ink-secondary">
            <p className="text-base font-medium text-ink">
              {brandConfig.preLaunchDisclaimer}
            </p>
            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                Not Legal Advice or Certification
              </h2>
              <p>
                The Free Business Legal Readiness Assessment uses a transparent,
                rule-based self-reporting model to highlight general operational
                patterns. The resulting score and improvement suggestions are
                strictly informational and educational—they do not constitute
                legal advice, a statutory compliance audit, or regulatory
                certification under Indian law.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                Illustrative Simulated Interfaces
              </h2>
              <p>
                All interface mockups, compliance timelines, sample clauses, and
                simulated assistant outputs presented across this website are
                demonstration data crafted to gather customer validation
                feedback.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                Independent Pre-Launch Concept
              </h2>
              <p>
                {brandConfig.identityNotice}. Configurable legal entity and
                controller fields ({brandConfig.legalEntityPlaceholder}) must be
                finalised prior to general public launch.
              </p>
            </section>
          </GlassCard>
        </article>
      </main>
      <Footer />
    </div>
  );
}
