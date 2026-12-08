"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import {
  BUSINESS_STRUCTURES,
  COMPANY_SIZES,
  EMPLOYEE_BANDS,
  INDUSTRIES,
} from "@/config/catalog";
import {
  type AssessmentInput,
  type AssessmentResultOutput,
} from "@/lib/assessment-scoring";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import {
  GlassInput,
  GlassLabel,
  GlassSelect,
} from "@/components/glass/glass-input";
import {
  GlassCircularProgress,
  GlassProgressIndicator,
} from "@/components/glass/glass-progress-indicator";
import {
  AnimatedSectionHeading,
  ScrollReveal,
} from "@/components/glass/scroll-reveal";
import {
  captureUtmContext,
  getAnalyticsSessionId,
  trackEvent,
} from "@/lib/client/analytics";

export function ReadinessAssessmentSection() {
  const startedAtRef = React.useRef<number>(0);
  React.useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const [step, setStep] = React.useState(1);
  const [submitting, setSubmitting] = React.useState(false);
  const [expandedRecIdx, setExpandedRecIdx] = React.useState<number | null>(0);
  const [resultData, setResultData] = React.useState<{
    result: AssessmentResultOutput;
    assessmentResultId: string | null;
  } | null>(null);

  const [form, setForm] = React.useState<AssessmentInput>({
    industry: INDUSTRIES[0],
    companySize: COMPANY_SIZES[2],
    businessStructure: BUSINESS_STRUCTURES[0],
    employeeCountBand: EMPLOYEE_BANDS[1],
    existingLegalSupport: "ad_hoc_lawyer",
    contractManagement: "email_and_folders",
    poshAwareness: "aware_not_implemented",
    complianceTracking: "spreadsheet_periodic",
    documentationPractice: "mixed_templates_folders",
    deadlineManagement: "calendar_reminders_manual",
  });

  const [email, setEmail] = React.useState("");
  const [fullName, setFullName] = React.useState("");
  const [researchOptIn, setResearchOptIn] = React.useState(false);
  const [emailConsent, setEmailConsent] = React.useState(false);
  const [sendingEmail, setSendingEmail] = React.useState(false);
  const [emailSentDone, setEmailSentDone] = React.useState(false);

  const totalSteps = 4;

  const submitAssessment = async () => {
    setSubmitting(true);
    try {
      const utm = captureUtmContext();
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: getAnalyticsSessionId(),
          ...form,
          formStartedAt: startedAtRef.current,
          ...utm,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        toast.error(payload.error || "Could not evaluate assessment.");
        return;
      }
      setResultData({
        result: payload.result,
        assessmentResultId: payload.assessmentResultId || null,
      });
      setExpandedRecIdx(0);
      trackEvent("assessment_result_viewed", "health-check", {
        score: payload.result.overallScore,
      });
    } catch {
      toast.error("Network error evaluating assessment.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendResultEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resultData?.assessmentResultId) {
      toast.info(
        "Database storage is currently offline, so email dispatch is unavailable. Your interactive score remains visible above."
      );
      return;
    }
    if (!emailConsent) {
      toast.error("Please confirm consent to email your assessment summary.");
      return;
    }

    setSendingEmail(true);
    try {
      const res = await fetch("/api/assessment/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assessmentResultId: resultData.assessmentResultId,
          email,
          fullName,
          participateInResearch: researchOptIn,
          consent: true,
          formStartedAt: startedAtRef.current,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        toast.error(payload.error || "Could not deliver summary.");
        return;
      }
      setEmailSentDone(true);
      toast.success(
        payload.emailSent
          ? "Readiness summary sent to your inbox!"
          : "Your request was logged (email provider not configured yet)."
      );
    } catch {
      toast.error("Failed to send summary request.");
    } finally {
      setSendingEmail(false);
    }
  };

  return (
    <section
      id="health-check"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <AnimatedSectionHeading
          badge={
            <Badge variant="emerald">
              <ShieldCheck className="h-3.5 w-3.5 text-[#34D399]" />
              <span>Free Business Health Check · No Sign-Up Required</span>
            </Badge>
          }
          title="How Legally Prepared Is Your Business?"
          subtitle="Take a quick assessment to discover potential gaps in your business's legal and compliance processes."
        />

        <ScrollReveal>
          <GlassCard variant="spatial" className="p-6 sm:p-10">
            {!resultData ? (
              <>
                <div className="border-b border-[var(--border-subtle)] pb-6 space-y-4">
                  <GlassProgressIndicator
                    current={step}
                    total={totalSteps}
                    label={
                      step === 1
                        ? "Step 1 of 4 · Business Profile & Scale"
                        : step === 2
                          ? "Step 2 of 4 · Support & Contracts"
                          : step === 3
                            ? "Step 3 of 4 · POSH & Documentation"
                            : "Step 4 of 4 · Compliance & Deadlines"
                    }
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 14, filter: "blur(6px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, x: -14, filter: "blur(6px)" }}
                    transition={{ duration: 0.24 }}
                    className="mt-7 space-y-6"
                  >
                    {step === 1 && (
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <GlassLabel htmlFor="hc-industry">Industry</GlassLabel>
                          <GlassSelect
                            id="hc-industry"
                            value={form.industry}
                            onChange={(e) =>
                              setForm({ ...form, industry: e.target.value })
                            }
                          >
                            {INDUSTRIES.map((i) => (
                              <option key={i} value={i}>
                                {i}
                              </option>
                            ))}
                          </GlassSelect>
                        </div>

                        <div className="space-y-1.5">
                          <GlassLabel htmlFor="hc-size">Company Size</GlassLabel>
                          <GlassSelect
                            id="hc-size"
                            value={form.companySize}
                            onChange={(e) =>
                              setForm({ ...form, companySize: e.target.value })
                            }
                          >
                            {COMPANY_SIZES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </GlassSelect>
                        </div>

                        <div className="space-y-1.5">
                          <GlassLabel htmlFor="hc-structure">
                            Business Structure
                          </GlassLabel>
                          <GlassSelect
                            id="hc-structure"
                            value={form.businessStructure}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                businessStructure: e.target.value,
                              })
                            }
                          >
                            {BUSINESS_STRUCTURES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </GlassSelect>
                        </div>

                        <div className="space-y-1.5">
                          <GlassLabel htmlFor="hc-employees">
                            Number of Employees
                          </GlassLabel>
                          <GlassSelect
                            id="hc-employees"
                            value={form.employeeCountBand}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                employeeCountBand: e.target.value,
                              })
                            }
                          >
                            {EMPLOYEE_BANDS.map((eb) => (
                              <option key={eb} value={eb}>
                                {eb}
                              </option>
                            ))}
                          </GlassSelect>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-6">
                        <div className="space-y-2.5">
                          <GlassLabel>Existing Legal Support</GlassLabel>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(
                              [
                                {
                                  value: "dedicated_in_house",
                                  label: "Dedicated in-house legal team",
                                },
                                {
                                  value: "external_retainer",
                                  label: "External law firm / counsel on retainer",
                                },
                                {
                                  value: "ca_cs_only",
                                  label: "CA / CS handles filings only",
                                },
                                {
                                  value: "ad_hoc_lawyer",
                                  label: "Ad-hoc lawyer consulted when urgent",
                                },
                                {
                                  value: "none_founder_managed",
                                  label: "No formal support — founder managed",
                                },
                              ] as const
                            ).map((opt) => {
                              const active =
                                form.existingLegalSupport === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() =>
                                    setForm({
                                      ...form,
                                      existingLegalSupport: opt.value,
                                    })
                                  }
                                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                    active
                                      ? "glass-panel border-[#34D399]/50 text-ink shadow-[0_0_24px_-12px_rgba(16,185,129,0.4)]"
                                      : "glass-subtle text-ink-secondary hover:text-ink"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  {active && (
                                    <Check className="h-4 w-4 text-[#34D399] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <GlassLabel>Contract Management Practices</GlassLabel>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(
                              [
                                {
                                  value: "central_clm_with_alerts",
                                  label:
                                    "Central repository with renewal & clause alerts",
                                },
                                {
                                  value: "shared_drive_structured",
                                  label: "Organised cloud folders with naming rules",
                                },
                                {
                                  value: "email_and_folders",
                                  label: "Scattered across email threads & drives",
                                },
                                {
                                  value: "templates_ad_hoc",
                                  label: "Downloaded templates edited per deal",
                                },
                                {
                                  value: "no_formal_process",
                                  label: "No consistent contract tracking",
                                },
                              ] as const
                            ).map((opt) => {
                              const active =
                                form.contractManagement === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() =>
                                    setForm({
                                      ...form,
                                      contractManagement: opt.value,
                                    })
                                  }
                                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                    active
                                      ? "glass-panel border-[#34D399]/50 text-ink shadow-[0_0_24px_-12px_rgba(16,185,129,0.4)]"
                                      : "glass-subtle text-ink-secondary hover:text-ink"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  {active && (
                                    <Check className="h-4 w-4 text-[#34D399] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-6">
                        <div className="space-y-2.5">
                          <GlassLabel>
                            POSH Compliance Awareness &amp; Setup
                          </GlassLabel>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(
                              [
                                {
                                  value: "policy_ic_training_active",
                                  label:
                                    "Written policy, Internal Committee & training active",
                                },
                                {
                                  value: "policy_only_no_training",
                                  label:
                                    "Policy drafted, but IC or training incomplete",
                                },
                                {
                                  value: "aware_not_implemented",
                                  label: "Aware of rules, not yet implemented",
                                },
                                {
                                  value: "unsure_threshold_rules",
                                  label: "Unsure how POSH rules apply to our team",
                                },
                              ] as const
                            ).map((opt) => {
                              const active = form.poshAwareness === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() =>
                                    setForm({ ...form, poshAwareness: opt.value })
                                  }
                                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                    active
                                      ? "glass-panel border-[#34D399]/50 text-ink shadow-[0_0_24px_-12px_rgba(16,185,129,0.4)]"
                                      : "glass-subtle text-ink-secondary hover:text-ink"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  {active && (
                                    <Check className="h-4 w-4 text-[#34D399] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <GlassLabel>Documentation Practices</GlassLabel>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(
                              [
                                {
                                  value: "standardised_vetted_vault",
                                  label:
                                    "Standardised, vetted policies & HR templates in one vault",
                                },
                                {
                                  value: "mixed_templates_folders",
                                  label:
                                    "Mix of custom & online templates across folders",
                                },
                                {
                                  value: "outdated_or_copied",
                                  label:
                                    "Mostly generic online templates, rarely updated",
                                },
                                {
                                  value: "minimal_missing",
                                  label:
                                    "Minimal formal policies or employment records",
                                },
                              ] as const
                            ).map((opt) => {
                              const active =
                                form.documentationPractice === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() =>
                                    setForm({
                                      ...form,
                                      documentationPractice: opt.value,
                                    })
                                  }
                                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                    active
                                      ? "glass-panel border-[#34D399]/50 text-ink shadow-[0_0_24px_-12px_rgba(16,185,129,0.4)]"
                                      : "glass-subtle text-ink-secondary hover:text-ink"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  {active && (
                                    <Check className="h-4 w-4 text-[#34D399] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="space-y-6">
                        <div className="space-y-2.5">
                          <GlassLabel>Compliance Tracking Approach</GlassLabel>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(
                              [
                                {
                                  value: "automated_calendar_owner",
                                  label:
                                    "Structured calendar with assigned owners & logs",
                                },
                                {
                                  value: "spreadsheet_periodic",
                                  label:
                                    "Manual spreadsheets reviewed periodically",
                                },
                                {
                                  value: "external_advisor_dependent",
                                  label:
                                    "Rely entirely on external CA/CS reminders",
                                },
                                {
                                  value: "reactive_only",
                                  label:
                                    "Reactive — addressed when notices arrive",
                                },
                              ] as const
                            ).map((opt) => {
                              const active =
                                form.complianceTracking === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() =>
                                    setForm({
                                      ...form,
                                      complianceTracking: opt.value,
                                    })
                                  }
                                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                    active
                                      ? "glass-panel border-[#34D399]/50 text-ink"
                                      : "glass-subtle text-ink-secondary hover:text-ink"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  {active && (
                                    <Check className="h-4 w-4 text-[#34D399] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <GlassLabel>Deadline Management Discipline</GlassLabel>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(
                              [
                                {
                                  value: "proactive_30_day_alerts",
                                  label: "Proactive 15–30 day advance alerts",
                                },
                                {
                                  value: "calendar_reminders_manual",
                                  label:
                                    "Manual calendar reminders near due dates",
                                },
                                {
                                  value: "last_minute_rushes",
                                  label: "Frequent last-minute filings",
                                },
                                {
                                  value: "missed_or_uncertain",
                                  label:
                                    "Have missed deadlines or unsure what's due",
                                },
                              ] as const
                            ).map((opt) => {
                              const active =
                                form.deadlineManagement === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() =>
                                    setForm({
                                      ...form,
                                      deadlineManagement: opt.value,
                                    })
                                  }
                                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                    active
                                      ? "glass-panel border-[#34D399]/50 text-ink"
                                      : "glass-subtle text-ink-secondary hover:text-ink"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  {active && (
                                    <Check className="h-4 w-4 text-[#34D399] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6">
                  <GlassButton
                    type="button"
                    variant="ghost"
                    disabled={step === 1}
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </GlassButton>

                  {step < totalSteps ? (
                    <GlassButton
                      type="button"
                      variant="primary"
                      onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </GlassButton>
                  ) : (
                    <GlassButton
                      type="button"
                      variant="emerald"
                      magnetic
                      loading={submitting}
                      onClick={submitAssessment}
                    >
                      <span>Calculate Readiness Score</span>
                    </GlassButton>
                  )}
                </div>
              </>
            ) : (
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row items-center gap-8 border-b border-[var(--border-subtle)] pb-8">
                  <GlassCircularProgress
                    score={resultData.result.overallScore}
                  />
                  <div className="flex-1 text-center md:text-left space-y-2.5">
                    <Badge variant="emerald">
                      {resultData.result.readinessTier}
                    </Badge>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                      Indicative Preparedness Score:{" "}
                      {resultData.result.overallScore}/100
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      Calculated transparently across Agreement Management,
                      Documentation, POSH Readiness, and Compliance Tracking
                      (25% weight per pillar).
                    </p>
                  </div>
                  <GlassButton
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setResultData(null);
                      setStep(1);
                      setEmailSentDone(false);
                    }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Retake</span>
                  </GlassButton>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {resultData.result.scoringBreakdown.map((pillar, i) => (
                    <div
                      key={pillar.dimension}
                      className="rounded-2xl glass-subtle p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-ink">
                          {pillar.dimension}
                        </span>
                        <span className="font-mono text-sm font-bold text-[#6EE7B7]">
                          {pillar.score}/100
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden p-0.5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pillar.score}%` }}
                          transition={{ duration: 0.7, delay: i * 0.08 }}
                          className="h-full rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#6EE7B7]"
                        />
                      </div>
                      <p className="text-xs text-ink-muted">
                        {pillar.ruleSummary}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <h4 className="font-display text-lg font-bold text-ink">
                    Suggested Areas for Improvement
                  </h4>
                  <div className="space-y-2.5">
                    {resultData.result.suggestedImprovements.map((rec, idx) => {
                      const isExpanded = expandedRecIdx === idx;
                      return (
                        <div
                          key={rec.title}
                          className="rounded-2xl glass-subtle overflow-hidden transition-colors"
                        >
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setExpandedRecIdx(isExpanded ? null : idx)
                            }
                            className="flex w-full items-center justify-between gap-4 p-4 text-left cursor-pointer"
                          >
                            <div className="flex flex-wrap items-center gap-2.5">
                              <Badge
                                variant={
                                  rec.priority === "High"
                                    ? "amber"
                                    : rec.priority === "Maintain"
                                      ? "emerald"
                                      : "default"
                                }
                              >
                                {rec.priority} Priority
                              </Badge>
                              <span className="font-mono text-xs text-[#6EE7B7]">
                                {rec.area}
                              </span>
                              <span className="text-sm font-semibold text-ink">
                                {rec.title}
                              </span>
                            </div>
                            <ChevronDown
                              className={`h-4 w-4 text-ink-muted shrink-0 transition-transform ${
                                isExpanded ? "rotate-180 text-[#6EE7B7]" : ""
                              }`}
                            />
                          </button>

                          {isExpanded && (
                            <div className="border-t border-[var(--border-subtle)] px-4 pb-4 pt-3 text-xs leading-relaxed text-ink-secondary space-y-1">
                              <p>{rec.rationale}</p>
                              <p className="font-mono text-[11px] text-ink-muted">
                                Weighting: {rec.pointsImpact}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl glass-panel border-[#6EE7B7]/25 p-5 sm:p-6">
                  {emailSentDone ? (
                    <div className="flex items-center gap-3 text-sm text-[#6EE7B7]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span>
                        Your score summary request has been processed. Thank you!
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleSendResultEmail} className="space-y-4">
                      <div className="flex items-center gap-2.5">
                        <Mail className="h-5 w-5 text-[#34D399] shrink-0" />
                        <div>
                          <h4 className="text-sm font-bold text-ink">
                            Receive Your Results by Email (Optional)
                          </h4>
                          <p className="text-xs text-ink-secondary">
                            Your score is already available above. Enter an email
                            only if you want a saved copy or wish to join
                            product research.
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <GlassInput
                          placeholder="Your Name (optional)"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                        />
                        <GlassInput
                          type="email"
                          required
                          placeholder="Email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>

                      <div className="flex flex-col gap-2 text-xs text-ink-secondary">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={researchOptIn}
                            onChange={(e) => setResearchOptIn(e.target.checked)}
                            className="accent-[#10B981]"
                          />
                          <span>
                            I&apos;m open to participating in brief pre-launch
                            research interviews.
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={emailConsent}
                            onChange={(e) => setEmailConsent(e.target.checked)}
                            className="accent-[#10B981]"
                          />
                          <span>
                            I consent to receiving this assessment summary via
                            email.
                          </span>
                        </label>
                      </div>

                      <GlassButton
                        type="submit"
                        size="sm"
                        variant="primary"
                        loading={sendingEmail}
                      >
                        <span>Email My Readiness Copy</span>
                      </GlassButton>
                    </form>
                  )}
                </div>

                <div className="flex items-start gap-2.5 rounded-2xl glass-subtle border-amber-400/30 p-4 text-xs leading-relaxed text-ink-secondary">
                  <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-300 shrink-0" />
                  <p>{resultData.result.disclaimer}</p>
                </div>
              </div>
            )}
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
