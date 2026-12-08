"use client";

import * as React from "react";
import { motion } from "motion/react";
import {
  Bot,
  Briefcase,
  CalendarCheck2,
  Check,
  Expand,
  FileCheck2,
  FolderKanban,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ECOSYSTEM_MODULES, type EcosystemModule } from "@/config/catalog";
import { SpotlightCard } from "@/components/glass/spotlight-card";
import { GlassModal } from "@/components/glass/glass-modal";
import { GlassButton } from "@/components/glass/glass-button";
import { Badge } from "@/components/ui/badge";

const MODULE_META: Record<
  string,
  {
    icon: React.ReactNode;
    accent: "emerald" | "mint" | "forest";
    spanClass: string;
    gradientIconBg: string;
  }
> = {
  posh_compliance: {
    icon: <ShieldCheck className="h-5 w-5 text-[#6EE7B7]" />,
    accent: "emerald",
    spanClass: "lg:col-span-5",
    gradientIconBg:
      "from-[#10B981]/25 via-[#142A22]/80 to-transparent border-[#6EE7B7]/30",
  },
  agreement_management: {
    icon: <FileCheck2 className="h-5 w-5 text-[#34D399]" />,
    accent: "mint",
    spanClass: "lg:col-span-7",
    gradientIconBg:
      "from-[#34D399]/20 via-[#142A22]/80 to-transparent border-[#6EE7B7]/25",
  },
  legal_documentation: {
    icon: <FolderKanban className="h-5 w-5 text-[#6EE7B7]" />,
    accent: "forest",
    spanClass: "lg:col-span-7",
    gradientIconBg:
      "from-[#10B981]/20 via-[#0B2119]/90 to-transparent border-[#34D399]/25",
  },
  compliance_management: {
    icon: <CalendarCheck2 className="h-5 w-5 text-[#34D399]" />,
    accent: "emerald",
    spanClass: "lg:col-span-5",
    gradientIconBg:
      "from-[#10B981]/22 via-[#142A22]/80 to-transparent border-[#6EE7B7]/30",
  },
  intelligent_legal_assistant: {
    icon: <Bot className="h-5 w-5 text-[#6EE7B7]" />,
    accent: "mint",
    spanClass: "lg:col-span-6",
    gradientIconBg:
      "from-[#34D399]/20 via-[#142A22]/80 to-transparent border-[#6EE7B7]/25",
  },
  professional_legal_support: {
    icon: <Briefcase className="h-5 w-5 text-[#34D399]" />,
    accent: "forest",
    spanClass: "lg:col-span-6",
    gradientIconBg:
      "from-[#10B981]/20 via-[#142A22]/80 to-transparent border-[#6EE7B7]/25",
  },
};

function DistinctiveModuleVisualization({ mod }: { mod: EcosystemModule }) {
  const [activeDoc, setActiveDoc] = React.useState(0);
  const [poshStage, setPoshStage] = React.useState(1);

  switch (mod.id) {
    case "posh_compliance":
      return (
        <div className="mt-5 rounded-2xl glass-subtle p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#6EE7B7]">IC READINESS SIMULATION</span>
            <span className="text-ink-muted">10+ Employees Focus</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#34D399]/40 bg-[#10B981]/10 font-mono text-sm font-bold text-[#6EE7B7]">
              {poshStage === 0 ? "60%" : poshStage === 1 ? "85%" : "100%"}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Policy", "IC Charter", "Training"].map((lbl, idx) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setPoshStage(idx)}
                  className={`rounded-xl px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                    poshStage === idx
                      ? "bg-[#10B981]/20 border border-[#6EE7B7]/40 text-[#F0FDF4]"
                      : "glass-subtle text-ink-secondary hover:text-ink"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>
      );

    case "agreement_management":
      return (
        <div className="mt-5 rounded-2xl glass-subtle p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#34D399]">CONTRACT LIFECYCLE PIPELINE</span>
            <span className="text-ink-muted">Auto-Renewal Alerts</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            {[
              { stage: "Drafting", detail: "Guided clauses", bar: "bg-[#10B981]" },
              { stage: "Review", detail: "2 risk flags", bar: "bg-[#34D399]" },
              { stage: "Renewal", detail: "30d notice", bar: "bg-[#6EE7B7]" },
            ].map((item) => (
              <div
                key={item.stage}
                className="rounded-xl bg-white/[0.03] border border-[rgba(110,231,183,0.12)] p-2.5 space-y-1.5"
              >
                <div className={`h-1 w-full rounded-full ${item.bar}`} />
                <p className="font-semibold text-ink">{item.stage}</p>
                <p className="text-ink-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "legal_documentation": {
      const docs = [
        { name: "Board Resolutions", tag: "Corporate" },
        { name: "Employment Letters", tag: "HR Vault" },
        { name: "Mutual NDAs", tag: "Commercial" },
      ];
      return (
        <div className="mt-5 rounded-2xl glass-subtle p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#6EE7B7]">LAYERED REPOSITORY PREVIEW</span>
            <span className="text-ink-muted">Click to inspect</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {docs.map((doc, idx) => (
              <button
                key={doc.name}
                type="button"
                onClick={() => setActiveDoc(idx)}
                className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                  activeDoc === idx
                    ? "border-[#34D399]/45 bg-[#10B981]/15 -translate-y-0.5"
                    : "border-[rgba(110,231,183,0.12)] bg-white/[0.02] hover:bg-white/[0.05]"
                }`}
              >
                <span className="font-mono text-[10px] text-[#34D399]">
                  {doc.tag}
                </span>
                <p className="mt-1 text-xs font-semibold text-ink truncate">
                  {doc.name}
                </p>
              </button>
            ))}
          </div>
        </div>
      );
    }

    case "compliance_management":
      return (
        <div className="mt-5 rounded-2xl glass-subtle p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#6EE7B7]">STATUTORY PULSE MATRIX</span>
            <span className="text-ink-muted">Illustrative</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[10px]">
            {["ROC", "TDS", "EPF", "POSH"].map((code, i) => (
              <div
                key={code}
                className={`rounded-xl py-2 border ${
                  i === 3
                    ? "border-amber-400/35 bg-amber-500/10 text-amber-200"
                    : "border-[#6EE7B7]/25 bg-[#10B981]/10 text-[#6EE7B7]"
                }`}
              >
                {code}
              </div>
            ))}
          </div>
        </div>
      );

    case "intelligent_legal_assistant":
      return (
        <div className="mt-5 rounded-2xl glass-subtle p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6EE7B7]">
            <span>PLAIN-LANGUAGE CLAUSE DIGEST</span>
            <span>R&amp;D EXPLORATION</span>
          </div>
          <p className="text-xs leading-relaxed text-ink-secondary">
            Sample Concept: Translates dense indemnity, lock-in, and termination
            clauses into clear risk highlights without providing legal advice.
          </p>
        </div>
      );

    default:
      return (
        <div className="mt-5 rounded-2xl glass-subtle p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#34D399]">
            <span>QUALIFIED LEGAL PATHWAY</span>
            <span>R&amp;D EXPLORATION</span>
          </div>
          <p className="text-xs leading-relaxed text-ink-secondary">
            Sample Concept: Structured consultation &amp; document review queue
            bridging businesses with qualified practitioners when needed.
          </p>
        </div>
      );
  }
}

export function AnimatedBentoGrid() {
  const [filterTier, setFilterTier] = React.useState<
    "all" | "core_concept" | "future_enhancement"
  >("all");
  const [inspectedMod, setInspectedMod] =
    React.useState<EcosystemModule | null>(null);

  const visibleModules = ECOSYSTEM_MODULES.filter((m) =>
    filterTier === "all" ? true : m.tier === filterTier
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-start lg:justify-end">
        <div className="inline-flex rounded-2xl glass-subtle p-1">
          {(
            [
              { id: "all", label: "All Modules" },
              { id: "core_concept", label: "Core Concept" },
              { id: "future_enhancement", label: "Future Enhancements" },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilterTier(btn.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                filterTier === btn.id
                  ? "bg-gradient-to-r from-[#059669] to-[#10B981] text-[#020A06] font-bold shadow-sm"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {visibleModules.map((mod, idx) => {
          const meta = MODULE_META[mod.id] || {
            icon: <Sparkles className="h-5 w-5 text-[#34D399]" />,
            accent: "emerald" as const,
            spanClass: "lg:col-span-6",
            gradientIconBg:
              "from-[#10B981]/20 to-[#142A22]/80 border-[#6EE7B7]/25",
          };

          const colClass =
            filterTier === "all" ? meta.spanClass : "lg:col-span-6";

          return (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={colClass}
            >
              <SpotlightCard
                variant={mod.tier === "core_concept" ? "elevated" : "surface"}
                glowAccent={meta.accent}
                className="h-full p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border bg-gradient-to-br ${meta.gradientIconBg} shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]`}
                      >
                        {meta.icon}
                      </span>
                      <h3 className="font-display text-xl font-bold text-ink">
                        {mod.title}
                      </h3>
                    </div>

                    <Badge
                      variant={
                        mod.tier === "core_concept" ? "emerald" : "neutral"
                      }
                    >
                      {mod.tier === "future_enhancement" && (
                        <Sparkles className="h-3 w-3 text-[#34D399]" />
                      )}
                      <span>{mod.badge}</span>
                    </Badge>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                    {mod.summary}
                  </p>

                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {mod.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-ink-secondary"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <DistinctiveModuleVisualization mod={mod} />
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setInspectedMod(mod)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6EE7B7] hover:text-[#34D399] cursor-pointer"
                    >
                      <Expand className="h-3.5 w-3.5" />
                      <span>Inspect Concept Scope</span>
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      <GlassModal
        open={Boolean(inspectedMod)}
        onOpenChange={(open) => {
          if (!open) setInspectedMod(null);
        }}
        title={inspectedMod?.title || ""}
        description={`${inspectedMod?.badge || ""} · Illustrative Concept Specification`}
      >
        {inspectedMod && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-ink-secondary">
              {inspectedMod.summary}
            </p>
            <div className="rounded-2xl glass-subtle p-4 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6EE7B7]">
                Proposed Capabilities Under Validation
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {inspectedMod.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-xs text-ink"
                  >
                    <Check className="h-3.5 w-3.5 text-[#34D399] shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-mono text-ink-muted">
                Status: {inspectedMod.previewStatus}
              </span>
              <GlassButton
                size="sm"
                variant="primary"
                onClick={() => setInspectedMod(null)}
              >
                Close Preview
              </GlassButton>
            </div>
          </div>
        )}
      </GlassModal>
    </div>
  );
}
