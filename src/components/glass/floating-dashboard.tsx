"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  FolderLock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AnimatedNumber } from "@/components/effects/animated-number";
import { trackEvent } from "@/lib/client/analytics";

type SpatialTab =
  | "overview"
  | "posh"
  | "agreements"
  | "obligations"
  | "documents"
  | "risks";

const SPATIAL_TABS: { key: SpatialTab; label: string }[] = [
  { key: "overview", label: "Compliance Tracking" },
  { key: "posh", label: "POSH Compliance" },
  { key: "agreements", label: "Agreements" },
  { key: "obligations", label: "Upcoming Obligations" },
  { key: "documents", label: "Legal Docs" },
  { key: "risks", label: "Risk Indicators" },
];

export function FloatingDashboard() {
  const prefersReduced = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });
  const [activeTab, setActiveTab] = React.useState<SpatialTab>("overview");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 4.5).toFixed(2)),
      ry: Number((nx * 5.5).toFixed(2)),
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative mx-auto mt-8 sm:mt-10 max-w-6xl"
      style={{ perspective: "1400px" }}
    >
      {/* Restrained localized emerald glow strictly behind floating glass console */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 top-6 bottom-6 rounded-[40px] bg-radial from-[#10B981]/14 via-[#0B2119]/15 to-transparent blur-3xl"
      />

      {/* Floating Satellite Card: POSH Compliance */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:flex absolute -left-6 -top-5 z-20 w-56 flex-col gap-1.5 rounded-2xl glass-elevated glass-refraction-ring p-3.5"
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6EE7B7]">
            <ShieldCheck className="h-3.5 w-3.5" />
            POSH Compliance
          </span>
          <span className="font-mono text-[9px] text-ink-muted">CONCEPT</span>
        </div>
        <p className="text-xs text-ink font-medium">IC Charter &amp; Training Log</p>
        <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#10B981] to-[#6EE7B7]" />
        </div>
      </motion.div>

      {/* Floating Satellite Card: Risk Indicators */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="hidden lg:flex absolute -right-5 -top-4 z-20 w-60 flex-col gap-1.5 rounded-2xl glass-elevated glass-refraction-ring p-3.5"
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            Risk Indicators
          </span>
          <span className="font-mono text-[9px] text-ink-muted">SAMPLE</span>
        </div>
        <p className="text-xs text-ink-secondary leading-snug">
          2 indemnity cap flags highlighted in sample SaaS vendor MSA
        </p>
      </motion.div>

      {/* Main 3D Spatial Glass Preview */}
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 160, damping: 22 }}
        className="relative z-10 rounded-[26px] glass-elevated glass-refraction-ring p-4 sm:p-6 shadow-[0_32px_90px_-24px_rgba(2,10,6,0.92)]"
      >
        {/* Window Top Bar & Explicit Concept Label */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <span className="font-mono text-[11px] tracking-wide text-ink-secondary">
              Illustrative Product Concept — Pre-Launch Prototype
            </span>
          </div>
          <Badge variant="emerald">
            <Sparkles className="h-3 w-3" />
            <span>Illustrative Concept · Sample Data Only</span>
          </Badge>
        </div>

        {/* Spatial Pill Switcher */}
        <div
          role="tablist"
          aria-label="Hero Dashboard Concept Modules"
          className="mt-3.5 flex flex-wrap gap-1.5 rounded-2xl glass-subtle p-1.5"
        >
          {SPATIAL_TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.key);
                  trackEvent("hero_concept_tab", "hero", { tab: tab.key });
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#10B981]/20 text-[#F0FDF4] border border-[#6EE7B7]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                    : "text-ink-secondary hover:text-ink hover:bg-white/[0.04]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Layered Glass Cards Grid */}
        <div className="mt-4 grid gap-3.5 md:grid-cols-12">
          {/* Compliance Tracking Preparedness Core */}
          <div className="md:col-span-4 rounded-2xl glass-panel p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6EE7B7]">
                Compliance Tracking
              </span>
              <Badge variant="neutral">Concept</Badge>
            </div>

            <div className="my-4 flex items-center gap-4">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-[#34D399]/40 bg-[#10B981]/10 shadow-[0_0_24px_rgba(16,185,129,0.18)]">
                <span className="font-display text-xl font-bold text-ink">
                  <AnimatedNumber value={81} />
                  <span className="text-[11px] font-normal text-ink-secondary">/100</span>
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-ink">
                  Readiness Index
                </p>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Unified pulse across contracts, POSH, and statutory filings.
                </p>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#34D399]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  POSH Readiness
                </span>
                <span className="font-mono text-ink-secondary">IC Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Risk Indicators
                </span>
                <span className="font-mono text-ink-secondary">2 Clauses</span>
              </div>
            </div>
          </div>

          {/* Right Layered Glass Module Cards */}
          <div className="md:col-span-8 grid gap-3.5 sm:grid-cols-2">
            <div
              className={`rounded-2xl p-4 transition-all ${
                activeTab === "agreements" || activeTab === "overview"
                  ? "glass-panel border-[#34D399]/35"
                  : "glass-subtle opacity-85"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <FileCheck2 className="h-4 w-4 text-[#34D399]" />
                  Agreement Management
                </span>
                <span className="font-mono text-[10px] text-[#6EE7B7]">
                  SAMPLE
                </span>
              </div>
              <div className="mt-2.5 space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-xl glass-subtle px-3 py-1.5">
                  <span className="text-ink-secondary">SaaS Vendor MSA</span>
                  <span className="font-mono text-amber-300">Renews 28d</span>
                </div>
                <div className="flex items-center justify-between rounded-xl glass-subtle px-3 py-1.5">
                  <span className="text-ink-secondary">Mutual India NDA</span>
                  <span className="font-mono text-[#6EE7B7]">Executed</span>
                </div>
              </div>
            </div>

            <div
              className={`rounded-2xl p-4 transition-all ${
                activeTab === "obligations" || activeTab === "posh"
                  ? "glass-panel border-[#34D399]/35"
                  : "glass-subtle opacity-85"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <CalendarClock className="h-4 w-4 text-[#34D399]" />
                  Upcoming Obligations
                </span>
                <span className="font-mono text-[10px] text-[#6EE7B7]">
                  SAMPLE
                </span>
              </div>
              <div className="mt-2.5 space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-xl glass-subtle px-3 py-1.5">
                  <span className="text-ink-secondary">POSH Annual Filing</span>
                  <span className="font-mono text-amber-300">14d left</span>
                </div>
                <div className="flex items-center justify-between rounded-xl glass-subtle px-3 py-1.5">
                  <span className="text-ink-secondary">MCA Form AOC-4</span>
                  <span className="font-mono text-[#6EE7B7]">Scheduled</span>
                </div>
              </div>
            </div>

            <div
              className={`rounded-2xl p-4 transition-all ${
                activeTab === "documents" || activeTab === "overview"
                  ? "glass-panel border-[#34D399]/35"
                  : "glass-subtle opacity-85"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <FolderLock className="h-4 w-4 text-[#34D399]" />
                  Legal Documentation
                </span>
                <span className="font-mono text-[10px] text-ink-muted">
                  VAULT
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl glass-subtle px-3 py-1.5 text-ink-secondary truncate">
                  POSH Policy v2
                </div>
                <div className="rounded-xl glass-subtle px-3 py-1.5 text-ink-secondary truncate">
                  Board Resolutions
                </div>
              </div>
            </div>

            <div
              className={`rounded-2xl p-4 transition-all ${
                activeTab === "risks"
                  ? "glass-panel border-[#34D399]/35"
                  : "glass-subtle opacity-85"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <Sparkles className="h-4 w-4 text-[#34D399]" />
                  Risk &amp; Clause Digest
                </span>
                <span className="font-mono text-[10px] text-[#6EE7B7]">
                  CONCEPT
                </span>
              </div>
              <p className="mt-2 rounded-xl glass-subtle p-2.5 text-xs leading-relaxed text-ink-secondary">
                Sample digest: &ldquo;Auto-renewal lock-in detected (30d prior
                notice). Align indemnity cap to 12-month fee value.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
