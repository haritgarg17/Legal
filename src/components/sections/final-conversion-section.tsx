"use client";

import Link from "next/link";
import { ArrowRight, Handshake, MessageSquarePlus, Sparkles } from "lucide-react";
import { AuroraBackground } from "@/components/glass/aurora-background";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import { ScrollReveal } from "@/components/glass/scroll-reveal";
import { trackEvent } from "@/lib/client/analytics";

export function FinalConversionSection() {
  return (
    <section className="relative overflow-hidden border-t border-[var(--border-subtle)] py-24 sm:py-32">
      <AuroraBackground />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <GlassCard variant="spatial" className="p-8 sm:p-16">
            <div className="inline-flex items-center gap-2 rounded-full glass-subtle px-4 py-1.5 text-xs font-medium text-emerald-900 dark:text-[#6EE7B7] border-[#6EE7B7]/25">
              <Sparkles className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
              <span>Pre-Launch Research &amp; Early Community</span>
            </div>

            <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl lg:leading-[1.08]">
              The Future of Legal Compliance Is Being Built. Your Voice Matters.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Help us create a world where legal and compliance solutions are
              accessible, affordable and intelligently designed for every growing
              business.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <GlassButton asChild size="lg" variant="primary" magnetic>
                <Link
                  href="/#feedback"
                  onClick={() =>
                    trackEvent("cta_click", "final_cta", {
                      label: "Share Your Feedback",
                    })
                  }
                >
                  <MessageSquarePlus className="h-4 w-4" />
                  <span>Share Your Feedback</span>
                </Link>
              </GlassButton>

              <GlassButton asChild size="lg" variant="secondary" magnetic>
                <Link
                  href="/#early-access"
                  onClick={() =>
                    trackEvent("cta_click", "final_cta", {
                      label: "Join Early Access",
                    })
                  }
                >
                  <span>Join Early Access</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </GlassButton>

              <GlassButton asChild size="lg" variant="outline">
                <Link
                  href="/#community"
                  onClick={() =>
                    trackEvent("cta_click", "final_cta", {
                      label: "Explore Collaboration",
                    })
                  }
                >
                  <Handshake className="h-4 w-4 text-[#34D399]" />
                  <span>Explore Collaboration</span>
                </Link>
              </GlassButton>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
