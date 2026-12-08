"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { AuroraBackground } from "@/components/glass/aurora-background";
import { GlassButton } from "@/components/glass/glass-button";
import { FloatingDashboard } from "@/components/glass/floating-dashboard";
import { trackEvent } from "@/lib/client/analytics";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <AuroraBackground />

      {/* Subtle localized emerald spotlight directly behind hero content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 h-[340px] w-[720px] rounded-full bg-[#10B981]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full glass-subtle px-4 py-1.5 text-xs font-medium text-emerald-900 dark:text-[#6EE7B7] border-[#6EE7B7]/25"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
            <span>Something Revolutionary Is Being Built</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl lg:text-[72px] lg:leading-[1.04]"
          >
            Legal Complexity Ends Here.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-3 font-display text-lg font-semibold sm:text-2xl lg:text-3xl emerald-accent-text"
          >
            The Future of Business Compliance Starts With You.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base lg:text-[17px]"
          >
            We&apos;re building an intelligent, affordable and unified legal and
            compliance platform for startups and growing businesses. Help us
            shape a solution designed around your real business challenges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <GlassButton asChild size="default" variant="primary" magnetic>
              <Link
                href="/#feedback"
                onClick={() =>
                  trackEvent("cta_click", "hero", { label: "Help Shape the Future" })
                }
              >
                <span>Help Shape the Future</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </GlassButton>

            <GlassButton asChild size="default" variant="secondary" magnetic>
              <Link
                href="/#early-access"
                onClick={() =>
                  trackEvent("cta_click", "hero", { label: "Get Early Access" })
                }
              >
                <span>Get Early Access</span>
              </Link>
            </GlassButton>

            <GlassButton asChild size="default" variant="outline">
              <Link
                href="/#health-check"
                onClick={() =>
                  trackEvent("cta_click", "hero", {
                    label: "Check Your Business Readiness",
                  })
                }
              >
                <ShieldCheck className="h-4 w-4 text-[#34D399]" />
                <span>Check Your Business Readiness</span>
              </Link>
            </GlassButton>
          </motion.div>
        </div>

        {/* Positioned cleanly so the floating glass preview peeks well inside initial desktop viewport */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.3 }}
        >
          <FloatingDashboard />
        </motion.div>
      </div>
    </section>
  );
}
