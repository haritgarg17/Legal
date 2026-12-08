"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertCircle,
  Bell,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  FilePlus2,
  FileText,
  FolderSearch,
  LayoutDashboard,
  ShieldAlert,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassInput } from "@/components/glass/glass-input";
import { AnimatedSectionHeading, ScrollReveal } from "@/components/glass/scroll-reveal";
import { trackEvent } from "@/lib/client/analytics";

type DemoModuleId =
  | "overview"
  | "calendar"
  | "contracts"
  | "docgen"
  | "posh"
  | "notifications"
  | "assistant";

const DEMO_TABS: {
  id: DemoModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "overview", label: "Compliance Overview", icon: LayoutDashboard },
  { id: "calendar", label: "Calendar Interface", icon: Calendar },
  { id: "contracts", label: "Contract Repository", icon: FolderSearch },
  { id: "docgen", label: "Document Generation", icon: FilePlus2 },
  { id: "posh", label: "POSH Management", icon: Users },
  { id: "notifications", label: "Notification Centre", icon: Bell },
  { id: "assistant", label: "Legal Assistance", icon: Bot },
];

const SAMPLE_CONTRACTS = [
  {
    id: "CON-101",
    title: "Master Services Agreement — Cloud Infra Vendor",
    counterparty: "Sample Infra Pvt Ltd",
    status: "Renewal in 28d",
    risk: "Medium",
    summary:
      "Auto-renewal triggers unless notice is sent 30 days prior. Indemnity cap currently set at 12 months of fees.",
  },
  {
    id: "CON-102",
    title: "Mutual Non-Disclosure Agreement (India)",
    counterparty: "Sample Logistics Partner",
    status: "Active",
    risk: "Low",
    summary:
      "3-year confidentiality term under Indian Contract Act with mutual IP non-use clauses.",
  },
  {
    id: "CON-103",
    title: "Enterprise Client Subscription Order",
    counterparty: "Sample Retail Corp",
    status: "Clause Review",
    risk: "High",
    summary:
      "Counterparty redline proposes unlimited SLA penalty & unilateral termination without cure period.",
  },
];

const SAMPLE_OBLIGATIONS = [
  {
    date: "10th Monthly",
    title: "TDS Payment & Challan Verification (Sample)",
    owner: "Finance Lead",
    category: "Tax",
    state: "Upcoming",
  },
  {
    date: "15th Monthly",
    title: "EPF & ESIC Statutory Contributions (Sample)",
    owner: "HR Operations",
    category: "Labour",
    state: "On Track",
  },
  {
    date: "31st Jan",
    title: "POSH Annual Report to District Officer (Sample)",
    owner: "Internal Committee",
    category: "POSH",
    state: "Action Needed",
  },
  {
    date: "Annual AGM",
    title: "ROC AOC-4 & MGT-7 Filing Preparation (Sample)",
    owner: "Company Secretary / Founder",
    category: "Corporate",
    state: "Scheduled",
  },
];

export function InteractiveExperienceSection() {
  const [activeModule, setActiveModule] =
    React.useState<DemoModuleId>("overview");
  const [selectedContractId, setSelectedContractId] =
    React.useState<string>("CON-101");
  const [calendarFilter, setCalendarFilter] = React.useState<string>("All");
  const [docType, setDocType] = React.useState<"nda" | "offer" | "posh">("nda");
  const [docParty, setDocParty] = React.useState("Sample Vendor Pvt Ltd");
  const [docCity, setDocCity] = React.useState("Bengaluru, Karnataka");
  const [poshChecklist, setPoshChecklist] = React.useState({
    policy: true,
    icFormed: true,
    externalMember: false,
    annualTraining: false,
  });
  const [dismissedNotifs, setDismissedNotifs] = React.useState<string[]>([]);
  const [assistantPromptIdx, setAssistantPromptIdx] = React.useState(0);

  const selectedContract =
    SAMPLE_CONTRACTS.find((c) => c.id === selectedContractId) ||
    SAMPLE_CONTRACTS[0];

  const filteredObligations = SAMPLE_OBLIGATIONS.filter((o) =>
    calendarFilter === "All" ? true : o.category === calendarFilter
  );

  const sampleNotifications = [
    {
      id: "n1",
      title: "30-day renewal window opening on Cloud Infra MSA (Sample)",
      level: "warning",
      time: "Sample Alert",
    },
    {
      id: "n2",
      title: "POSH awareness attendance incomplete for Q3 joiners (Sample)",
      level: "warning",
      time: "Sample Alert",
    },
    {
      id: "n3",
      title: "Standard NDA template updated with governing-law note (Sample)",
      level: "info",
      time: "Sample Update",
    },
  ].filter((n) => !dismissedNotifs.includes(n.id));

  const assistantSamples = [
    {
      prompt: "Summarise indemnity & liability risks in a SaaS vendor MSA",
      answer:
        "Illustrative Output: Check whether liability is capped (commonly 6–12 months of fees paid) and verify third-party IP indemnity excludes customer-supplied content. Flag broad consequential damages carve-outs before signing.",
    },
    {
      prompt: "When does an Indian workplace require a POSH Internal Committee?",
      answer:
        "Illustrative Information: Under the Indian POSH Act framework, organisations with 10 or more employees are expected to constitute an Internal Committee (including an external member) alongside a written policy and regular awareness.",
    },
    {
      prompt: "What core clauses belong in a startup employment offer?",
      answer:
        "Illustrative Information: Clear role title, CTC structure, probation terms, IP & invention assignment, confidentiality obligations, notice period, and workplace policy acknowledgement.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <AnimatedSectionHeading
          badge={<Badge variant="default">Spatial Concept Simulation</Badge>}
          title="Experience What We're Building."
          subtitle="Explore a clickable prototype of the proposed workspace across seven core legal, compliance, and contract workflows."
        />

        <ScrollReveal>
          <GlassCard variant="spatial">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[#0B2119]/75 px-5 py-3.5 text-xs">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="font-mono font-semibold text-[#6EE7B7]">
                  SIMULATED WORKSPACE · SAMPLE DEMONSTRATION DATA ONLY
                </span>
              </div>
              <span className="text-ink-muted">
                Platform currently in pre-launch validation (not live operational software)
              </span>
            </div>

            <div className="grid lg:grid-cols-12 min-h-[500px]">
              <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-white/[0.02] p-3.5">
                <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                  {DEMO_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeModule === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveModule(tab.id);
                          trackEvent("demo_module_switch", "how-it-works", {
                            module: tab.id,
                          });
                        }}
                        className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                          active
                            ? "bg-[#10B981]/18 text-[#F0FDF4] border border-[#6EE7B7]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                            : "text-ink-secondary hover:text-ink hover:bg-white/[0.04] border border-transparent"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-[#34D399]" : "text-ink-muted"
                          }`}
                        />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              <div className="lg:col-span-9 p-5 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModule}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeModule === "overview" && (
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-bold text-ink">
                              Compliance Overview (Sample Workspace)
                            </h3>
                            <p className="text-xs text-ink-secondary">
                              Illustrative metrics showing how obligation
                              readiness aggregates across departments.
                            </p>
                          </div>
                          <Badge variant="neutral">Demonstration Data</Badge>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                          <div className="rounded-2xl glass-subtle p-4">
                            <p className="text-xs text-ink-secondary">
                              Sample Compliance Health
                            </p>
                            <p className="mt-2 font-mono text-2xl font-bold text-[#34D399]">
                              82%
                            </p>
                            <p className="mt-1 text-[11px] text-ink-muted">
                              14 of 17 sample obligations tracked
                            </p>
                          </div>
                          <div className="rounded-2xl glass-subtle p-4">
                            <p className="text-xs text-ink-secondary">
                              Contracts Near Renewal
                            </p>
                            <p className="mt-2 font-mono text-2xl font-bold text-[#6EE7B7]">
                              3
                            </p>
                            <p className="mt-1 text-[11px] text-ink-muted">
                              Within 45-day notice window
                            </p>
                          </div>
                          <div className="rounded-2xl glass-subtle p-4">
                            <p className="text-xs text-ink-secondary">
                              Flagged Risk Clauses
                            </p>
                            <p className="mt-2 font-mono text-2xl font-bold text-amber-300">
                              2
                            </p>
                            <p className="mt-1 text-[11px] text-ink-muted">
                              Pending founder / counsel review
                            </p>
                          </div>
                        </div>

                        <div className="rounded-2xl glass-subtle p-5 space-y-3.5">
                          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted">
                            Sample Pillar Breakdown
                          </p>
                          {[
                            { label: "POSH Readiness", pct: 75 },
                            { label: "Agreement Lifecycle", pct: 84 },
                            { label: "Statutory Deadlines", pct: 78 },
                            { label: "Document Repository", pct: 88 },
                          ].map((bar) => (
                            <div key={bar.label} className="space-y-1.5">
                              <div className="flex justify-between text-xs">
                                <span className="text-ink-secondary">
                                  {bar.label}
                                </span>
                                <span className="font-mono text-[#6EE7B7]">
                                  {bar.pct}%
                                </span>
                              </div>
                              <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#6EE7B7]"
                                  style={{ width: `${bar.pct}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeModule === "calendar" && (
                      <div className="space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h3 className="font-display text-lg font-bold text-ink">
                              Statutory Compliance Calendar (Sample)
                            </h3>
                            <p className="text-xs text-ink-secondary">
                              Filter illustrative Indian compliance milestones by
                              domain.
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {["All", "POSH", "Tax", "Labour", "Corporate"].map(
                              (cat) => (
                                <button
                                  key={cat}
                                  type="button"
                                  onClick={() => setCalendarFilter(cat)}
                                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                                    calendarFilter === cat
                                      ? "bg-gradient-to-r from-[#059669] to-[#10B981] text-[#020A06] font-bold"
                                      : "glass-subtle text-ink-secondary hover:text-ink"
                                  }`}
                                >
                                  {cat}
                                </button>
                              )
                            )}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          {filteredObligations.map((item) => (
                            <div
                              key={item.title}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl glass-subtle p-4"
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-xs text-[#6EE7B7]">
                                    {item.date}
                                  </span>
                                  <Badge variant="neutral">
                                    {item.category}
                                  </Badge>
                                </div>
                                <p className="mt-1 text-sm font-semibold text-ink">
                                  {item.title}
                                </p>
                                <p className="text-xs text-ink-muted">
                                  Proposed Owner: {item.owner}
                                </p>
                              </div>
                              <Badge
                                variant={
                                  item.state === "Action Needed"
                                    ? "amber"
                                    : item.state === "On Track"
                                      ? "emerald"
                                      : "default"
                                }
                              >
                                {item.state}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeModule === "contracts" && (
                      <div className="space-y-5">
                        <div>
                          <h3 className="font-display text-lg font-bold text-ink">
                            Contract Repository Preview (Sample Data)
                          </h3>
                          <p className="text-xs text-ink-secondary">
                            Select any sample agreement to inspect renewal and
                            clause risk highlights.
                          </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-12">
                          <div className="md:col-span-6 space-y-2.5">
                            {SAMPLE_CONTRACTS.map((contract) => (
                              <button
                                key={contract.id}
                                type="button"
                                onClick={() =>
                                  setSelectedContractId(contract.id)
                                }
                                className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                                  selectedContract.id === contract.id
                                    ? "glass-panel border-[#34D399]/45"
                                    : "glass-subtle hover:border-[#6EE7B7]/30"
                                }`}
                              >
                                <div className="flex items-center justify-between text-xs">
                                  <span className="font-mono text-[#6EE7B7]">
                                    {contract.id}
                                  </span>
                                  <Badge
                                    variant={
                                      contract.risk === "High"
                                        ? "amber"
                                        : contract.risk === "Low"
                                          ? "emerald"
                                          : "default"
                                    }
                                  >
                                    {contract.risk} Risk
                                  </Badge>
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-ink">
                                  {contract.title}
                                </p>
                                <p className="mt-0.5 text-xs text-ink-muted">
                                  {contract.counterparty} · {contract.status}
                                </p>
                              </button>
                            ))}
                          </div>

                          <div className="md:col-span-6 rounded-2xl glass-panel p-5 space-y-3.5">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs text-ink-muted">
                                Selected Sample Record
                              </span>
                              <Badge variant="emerald">Illustrative</Badge>
                            </div>
                            <h4 className="font-display text-base font-bold text-ink">
                              {selectedContract.title}
                            </h4>
                            <p className="text-xs text-ink-secondary leading-relaxed">
                              {selectedContract.summary}
                            </p>
                            <div className="rounded-xl glass-subtle p-3.5 text-xs text-ink-secondary space-y-1">
                              <p className="font-semibold text-ink">
                                Proposed Lifecycle Actions:
                              </p>
                              <p>• 30-day pre-renewal alert to ops owner</p>
                              <p>• Export clause digest for counsel review</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeModule === "docgen" && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-bold text-ink">
                              Document Generation Preview (Concept)
                            </h3>
                            <p className="text-xs text-ink-secondary">
                              Preview structured templates with sample inputs (do
                              not enter confidential details).
                            </p>
                          </div>
                          <div className="flex gap-1.5">
                            {[
                              { id: "nda", label: "Mutual NDA" },
                              { id: "offer", label: "Offer Letter" },
                              { id: "posh", label: "POSH Charter" },
                            ].map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() =>
                                  setDocType(t.id as "nda" | "offer" | "posh")
                                }
                                className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                                  docType === t.id
                                    ? "bg-gradient-to-r from-[#059669] to-[#10B981] text-[#020A06] font-bold"
                                    : "glass-subtle text-ink-secondary hover:text-ink"
                                }`}
                              >
                                {t.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <label className="space-y-1.5 text-xs">
                            <span className="text-ink-secondary font-medium">
                              Sample Party / Organisation
                            </span>
                            <GlassInput
                              value={docParty}
                              onChange={(e) => setDocParty(e.target.value)}
                            />
                          </label>
                          <label className="space-y-1.5 text-xs">
                            <span className="text-ink-secondary font-medium">
                              Sample Jurisdiction City
                            </span>
                            <GlassInput
                              value={docCity}
                              onChange={(e) => setDocCity(e.target.value)}
                            />
                          </label>
                        </div>

                        <div className="rounded-2xl glass-panel p-5 font-mono text-xs leading-relaxed text-ink-secondary space-y-2">
                          <div className="flex items-center justify-between text-[11px] text-[#6EE7B7]">
                            <span>
                              SAMPLE STRUCTURAL PREVIEW — NOT A LEGAL DRAFT
                            </span>
                            <FileText className="h-4 w-4" />
                          </div>
                          {docType === "nda" && (
                            <p>
                              MUTUAL CONFIDENTIALITY OUTLINE: Entered between{" "}
                              <strong className="text-ink">[Your Business]</strong>{" "}
                              and{" "}
                              <strong className="text-ink">
                                {docParty || "Counterparty"}
                              </strong>
                              . Governing law &amp; dispute venue aligned to{" "}
                              <strong className="text-ink">
                                {docCity || "India"}
                              </strong>
                              .
                            </p>
                          )}
                          {docType === "offer" && (
                            <p>
                              EMPLOYMENT OFFER OUTLINE: Issued to{" "}
                              <strong className="text-ink">
                                [Candidate Placeholder]
                              </strong>{" "}
                              based in{" "}
                              <strong className="text-ink">
                                {docCity || "India"}
                              </strong>
                              . Includes probation, IP assignment, and policy
                              acknowledgement.
                            </p>
                          )}
                          {docType === "posh" && (
                            <p>
                              POSH POLICY &amp; IC CHARTER OUTLINE: Adopted for{" "}
                              <strong className="text-ink">
                                {docParty || "Organisation"}
                              </strong>{" "}
                              at{" "}
                              <strong className="text-ink">
                                {docCity || "India"}
                              </strong>
                              . Defines Presiding Officer, Employee Members, and
                              External Member slot.
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {activeModule === "posh" && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-display text-lg font-bold text-ink">
                            POSH Management Concept (Interactive Sample)
                          </h3>
                          <p className="text-xs text-ink-secondary">
                            Toggle sample compliance checkpoints to preview
                            tracking.
                          </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          {(
                            [
                              {
                                key: "policy",
                                label: "Customised Written POSH Policy Adopted",
                              },
                              {
                                key: "icFormed",
                                label: "Internal Committee (IC) Designated",
                              },
                              {
                                key: "externalMember",
                                label: "External NGO / Legal Member Onboarded",
                              },
                              {
                                key: "annualTraining",
                                label: "Annual Awareness Session Logged",
                              },
                            ] as const
                          ).map((item) => {
                            const checked = poshChecklist[item.key];
                            return (
                              <button
                                key={item.key}
                                type="button"
                                onClick={() =>
                                  setPoshChecklist((prev) => ({
                                    ...prev,
                                    [item.key]: !prev[item.key],
                                  }))
                                }
                                className={`flex items-center gap-3 rounded-2xl border p-4 text-left text-xs font-medium transition-all cursor-pointer ${
                                  checked
                                    ? "glass-panel border-[#34D399]/45 text-ink"
                                    : "glass-subtle text-ink-secondary"
                                }`}
                              >
                                <CheckCircle2
                                  className={`h-4 w-4 shrink-0 ${
                                    checked ? "text-[#34D399]" : "text-ink-muted"
                                  }`}
                                />
                                <span>{item.label}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="rounded-2xl glass-subtle p-4 text-xs flex items-center justify-between">
                          <span className="text-ink-secondary">
                            Sample Checklist Completion
                          </span>
                          <span className="font-mono font-bold text-[#6EE7B7]">
                            {Object.values(poshChecklist).filter(Boolean).length}{" "}
                            / 4 Milestones Checked
                          </span>
                        </div>
                      </div>
                    )}

                    {activeModule === "notifications" && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-display text-lg font-bold text-ink">
                              Notification Centre (Sample Alerts)
                            </h3>
                            <p className="text-xs text-ink-secondary">
                              Acknowledge sample alerts to preview workflow
                              triage.
                            </p>
                          </div>
                          {dismissedNotifs.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setDismissedNotifs([])}
                              className="text-xs text-[#6EE7B7] hover:underline cursor-pointer"
                            >
                              Reset sample alerts
                            </button>
                          )}
                        </div>

                        <div className="space-y-2.5">
                          {sampleNotifications.length === 0 ? (
                            <div className="rounded-2xl glass-subtle p-6 text-center text-xs text-ink-secondary">
                              All sample notifications acknowledged.
                            </div>
                          ) : (
                            sampleNotifications.map((n) => (
                              <div
                                key={n.id}
                                className="flex items-center justify-between gap-3 rounded-2xl glass-subtle p-4"
                              >
                                <div className="flex items-start gap-2.5">
                                  {n.level === "warning" ? (
                                    <ShieldAlert className="mt-0.5 h-4 w-4 text-amber-300 shrink-0" />
                                  ) : (
                                    <Clock className="mt-0.5 h-4 w-4 text-[#34D399] shrink-0" />
                                  )}
                                  <div>
                                    <p className="text-xs font-medium text-ink">
                                      {n.title}
                                    </p>
                                    <p className="text-[11px] font-mono text-ink-muted">
                                      {n.time}
                                    </p>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDismissedNotifs((prev) => [...prev, n.id])
                                  }
                                  className="rounded-xl glass-subtle px-3 py-1.5 text-[11px] font-semibold text-ink-secondary hover:text-ink cursor-pointer shrink-0"
                                >
                                  Acknowledge
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}

                    {activeModule === "assistant" && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-bold text-ink">
                              Intelligent Legal Assistance (Simulated Concept)
                            </h3>
                            <p className="text-xs text-ink-secondary">
                              Click a sample prompt to preview plain-language
                              informational guidance.
                            </p>
                          </div>
                          <Badge variant="neutral">Exploratory Concept</Badge>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {assistantSamples.map((s, idx) => (
                            <button
                              key={s.prompt}
                              type="button"
                              onClick={() => setAssistantPromptIdx(idx)}
                              className={`rounded-2xl border px-3.5 py-2 text-left text-xs transition-all cursor-pointer ${
                                assistantPromptIdx === idx
                                  ? "glass-panel border-[#34D399]/45 text-ink"
                                  : "glass-subtle text-ink-secondary hover:text-ink"
                              }`}
                            >
                              {s.prompt}
                            </button>
                          ))}
                        </div>

                        <div className="rounded-2xl glass-panel border-[#34D399]/25 p-5 space-y-2.5">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#6EE7B7]">
                            <Bot className="h-4 w-4" />
                            <span>Simulated Informational Digest</span>
                          </div>
                          <p className="text-sm leading-relaxed text-ink-secondary">
                            {assistantSamples[assistantPromptIdx].answer}
                          </p>
                          <p className="flex items-center gap-1.5 pt-2.5 border-t border-[var(--border-subtle)] text-[11px] text-amber-300">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>
                              Simulated demonstration output only. Does not
                              constitute legal advice or replace qualified
                              counsel.
                            </span>
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
