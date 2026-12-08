import type { Metadata } from "next";
import Link from "next/link";
import { brandConfig } from "@/config/brand";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AuroraBackground } from "@/components/glass/aurora-background";
import { GlassCard } from "@/components/glass/glass-card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Privacy Policy (Pre-Launch Draft)",
  description: `Draft privacy disclosures for ${brandConfig.name} during pre-launch market validation and customer research.`,
};

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <AuroraBackground fixed className="opacity-70" />
      <Navbar />
      <main className="relative z-10 flex-1 pt-32 pb-24">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <Badge variant="amber">{brandConfig.draftPolicyNotice}</Badge>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-5xl">
              Privacy Policy (Pre-Launch Draft)
            </h1>
            <p className="text-sm text-ink-muted font-mono">
              Data Controller Placeholder: {brandConfig.legalEntityPlaceholder}
            </p>
          </div>

          <GlassCard variant="spatial" className="p-6 sm:p-10 space-y-6 text-sm leading-relaxed text-ink-secondary">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                1. Purpose of Pre-Launch Collection
              </h2>
              <p>
                {brandConfig.name} is currently under active development at the
                concept validation and market research stage. Information
                submitted through the readiness assessment, feedback survey,
                early-access waiting list, community collaboration form, or
                contact page is used solely to understand business compliance
                needs, prioritise product capabilities, and coordinate optional
                pilot or research conversations.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                2. Voluntary Information &amp; Sensitive Document Notice
              </h2>
              <p>
                You may explore the interactive concept demonstration and
                Business Legal Readiness Assessment without creating an account.
                The Market Validation Survey also supports fully anonymous
                submissions. Please do not enter confidential contracts,
                employee personal records, Aadhaar/PAN identifiers, or active
                legal dispute details into any field on this pre-launch site.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                3. Communication Consent Control
              </h2>
              <p>
                Follow-up emails, pilot invitations, and research interviews are
                only sent when you explicitly grant communication consent on the
                relevant form. Early-access registration is completely free and
                does not create a commercial contract or paid subscription.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                4. Privacy-Conscious Analytics
              </h2>
              <p>
                We record aggregated session and conversion funnel events (such
                as CTA interactions, survey step progress, and optional UTM
                campaign parameters) using ephemeral session identifiers to
                understand product demand without third-party advertising
                trackers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                5. Right to Request Deletion
              </h2>
              <p>
                You may request deletion or export of any personal contact
                details you have submitted at any time through our{" "}
                <Link
                  href="/contact?type=data_deletion_request"
                  className="text-[#6EE7B7] underline"
                >
                  Data Deletion Request form
                </Link>{" "}
                or via the configured privacy contact ({brandConfig.privacyEmail}).
              </p>
            </section>

            <section className="rounded-2xl glass-subtle border-amber-400/30 p-4 text-xs text-ink-secondary">
              <strong>Legal Review Requirement:</strong>{" "}
              {brandConfig.draftPolicyNotice} Entity details (
              {brandConfig.legalEntityPlaceholder}) and registered jurisdiction (
              {brandConfig.jurisdictionPlaceholder}) must be configured before
              collecting production public submissions.
            </section>
          </GlassCard>
        </article>
      </main>
      <Footer />
    </div>
  );
}
