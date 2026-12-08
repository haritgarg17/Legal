"use client";

import * as React from "react";
import { motion } from "motion/react";
import { VISION_PRINCIPLES } from "@/config/catalog";
import { SpotlightCard } from "@/components/glass/spotlight-card";
import { AnimatedSectionHeading } from "@/components/glass/scroll-reveal";
import { Badge } from "@/components/ui/badge";

function PrincipleIllustration({ id }: { id: string }) {
  switch (id) {
    case "accessibility":
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <circle cx="30" cy="36" r="14" stroke="#6EE7B7" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="60" cy="36" r="18" stroke="#10B981" strokeWidth="1.8" />
          <circle cx="90" cy="36" r="14" stroke="#34D399" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M30 36H90" stroke="url(#visEmeraldA)" strokeWidth="1.5" />
          <circle cx="60" cy="36" r="4" fill="#6EE7B7" />
          <defs>
            <linearGradient id="visEmeraldA" x1="30" y1="36" x2="90" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6EE7B7" />
              <stop offset="0.5" stopColor="#10B981" />
              <stop offset="1" stopColor="#34D399" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "affordability":
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <rect x="18" y="42" width="16" height="18" rx="4" stroke="#10B981" strokeWidth="1.5" />
          <rect x="42" y="30" width="16" height="30" rx="4" stroke="#34D399" strokeWidth="1.5" />
          <rect x="66" y="18" width="16" height="42" rx="4" stroke="#6EE7B7" strokeWidth="1.8" />
          <path d="M92 20H104M98 14V26" stroke="#6EE7B7" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "simplicity":
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <path d="M18 22H52L64 36L52 50H18" stroke="#A3BDB3" strokeOpacity="0.45" strokeWidth="1.4" />
          <path d="M64 36H102" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="102" cy="36" r="5" fill="#6EE7B7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <path
            d="M60 10L86 20V38C86 52 74 60 60 64C46 60 34 52 34 38V20L60 10Z"
            stroke="#6EE7B7"
            strokeWidth="1.8"
          />
          <path
            d="M50 37L57 44L72 29"
            stroke="#10B981"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function VisionSection() {
  return (
    <section
      id="vision"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <AnimatedSectionHeading
          badge={<Badge variant="emerald">Our Core Vision</Badge>}
          title="Making Legal Compliance Accessible to Every Business."
          subtitle="We believe businesses of every size deserve access to practical, affordable and reliable legal and compliance solutions. Our vision is to simplify complex processes through technology and empower businesses to focus on growth."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VISION_PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <SpotlightCard
                variant="elevated"
                glowAccent={idx % 2 === 0 ? "mint" : "emerald"}
                className="h-full p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-5 rounded-2xl glass-subtle p-3.5 inline-flex">
                    <PrincipleIllustration id={item.id} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#6EE7B7]">
                    {item.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
