import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AuroraBackground } from "@/components/glass/aurora-background";
import { GlassCard } from "@/components/glass/glass-card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Terms of Use (Pre-Launch Draft)",
  description: `Draft terms of use for the ${brandConfig.name} pre-launch market validation website.`,
};

export default function TermsPage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <AuroraBackground fixed className="opacity-70" />
      <Navbar />
      <main className="relative z-10 flex-1 pt-32 pb-24">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <Badge variant="amber">{brandConfig.draftPolicyNotice}</Badge>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-5xl">
              Terms of Use (Pre-Launch Draft)
            </h1>
            <p className="text-sm text-ink-muted font-mono">
              Operating Entity Placeholder: {brandConfig.legalEntityPlaceholder}
            </p>
          </div>

          <GlassCard variant="spatial" className="p-6 sm:p-10 space-y-6 text-sm leading-relaxed text-ink-secondary">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                1. Pre-Launch Informational Scope
              </h2>
              <p>
                This website showcases an early-stage, pre-launch software
                concept ({brandConfig.name}) currently undergoing market
                validation. All dashboard previews, document previews, and
                simulated assistant outputs are illustrative concepts only and
                do not represent an active commercial service.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                2. Early Access &amp; Pricing Research
              </h2>
              <p>
                Joining the early-access waiting list is free of charge and does
                not create a paid subscription, service-level agreement, or
                guarantee of access timeline. Price ranges displayed within the
                Market Validation Survey represent exploratory market research
                questions rather than final commercial tariffs.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                3. No Legal Representation or Advice
              </h2>
              <p>
                Nothing on this website creates an advocate-client or
                professional advisory relationship. For statutory filings,
                POSH Internal Committee constitution, or contract negotiations,
                always consult a qualified advocate or company secretary.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                4. Feedback &amp; Acceptable Use
              </h2>
              <p>
                By submitting optional product suggestions or survey inputs, you
                permit our product team to evaluate and incorporate general
                workflow improvements without obligation. Automated scraping,
                spam submissions, or uploading confidential third-party data is
                prohibited.
              </p>
            </section>

            <section className="rounded-2xl glass-subtle border-amber-400/30 p-4 text-xs">
              <strong>Jurisdiction &amp; Entity Notice:</strong>{" "}
              {brandConfig.jurisdictionPlaceholder}. {brandConfig.draftPolicyNotice}
            </section>
          </GlassCard>
        </article>
      </main>
      <Footer />
    </div>
  );
}
