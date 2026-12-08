"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  EyeOff,
  SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import {
  BUSINESS_CHALLENGES,
  BUSINESS_STRUCTURES,
  COMPANY_SIZES,
  EMPLOYEE_BANDS,
  INDUSTRIES,
  SURVEY_PREFERRED_FEATURES,
  WILLINGNESS_TO_PAY_OPTIONS,
} from "@/config/catalog";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import {
  GlassInput,
  GlassLabel,
  GlassSelect,
  GlassTextarea,
} from "@/components/glass/glass-input";
import { GlassProgressIndicator } from "@/components/glass/glass-progress-indicator";
import { triggerCelebrationConfetti } from "@/components/effects/confetti-burst";
import {
  captureUtmContext,
  getAnalyticsSessionId,
  trackEvent,
} from "@/lib/client/analytics";

interface GlassSurveyFormProps {
  selectedChallenges: string[];
  onToggleChallenge: (title: string) => void;
}

const PARTICIPATION_OPTIONS = [
  "Early access",
  "Pilot testing",
  "Product demonstrations",
  "Customer research interviews",
  "Feature discussions",
  "Professional collaboration",
];

const SPEND_TIERS = [
  "Minimal / Under ₹2,000 per month",
  "₹2,000–₹5,000 / month equivalent",
  "₹5,000–₹15,000 / month equivalent",
  "₹15,000–₹40,000 / month equivalent",
  "₹40,000+ / month equivalent",
  "Unsure / Irregular",
];

export function GlassSurveyForm({
  selectedChallenges,
  onToggleChallenge,
}: GlassSurveyFormProps) {
  const startedAtRef = React.useRef<number>(0);
  React.useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const [step, setStep] = React.useState(1);
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedSuccess, setSubmittedSuccess] = React.useState<{
    emailSent: boolean;
    anonymous: boolean;
  } | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const [companyName, setCompanyName] = React.useState("");
  const [designation, setDesignation] = React.useState("Founder / Co-founder");
  const [industry, setIndustry] = React.useState<string>(INDUSTRIES[0]);
  const [businessSize, setBusinessSize] = React.useState<string>(
    COMPANY_SIZES[2]
  );
  const [employeeCountBand, setEmployeeCountBand] = React.useState<string>(
    EMPLOYEE_BANDS[1]
  );
  const [businessLocation, setBusinessLocation] = React.useState("");
  const [businessStructure, setBusinessStructure] = React.useState<string>(
    BUSINESS_STRUCTURES[0]
  );

  const [currentLegalManagement, setCurrentLegalManagement] = React.useState(
    "Handled by founder/ops with occasional external lawyer"
  );
  const [hasInHouseLegal, setHasInHouseLegal] = React.useState(false);
  const [worksWithExternalCounsel, setWorksWithExternalCounsel] =
    React.useState(true);
  const [legalAssistanceFrequency, setLegalAssistanceFrequency] =
    React.useState("Monthly / Quarterly");
  const [deadlineTrackingDifficulty, setDeadlineTrackingDifficulty] =
    React.useState("Occasionally — requires manual chasing");
  const [spendSliderIdx, setSpendSliderIdx] = React.useState(2);

  const [preferredFeatures, setPreferredFeatures] = React.useState<string[]>([
    "Agreement management",
    "Compliance reminders",
  ]);
  const [mostValuableFeature, setMostValuableFeature] = React.useState(
    "Compliance reminders"
  );

  const [willingnessToPayTier, setWillingnessToPayTier] = React.useState<string>(
    WILLINGNESS_TO_PAY_OPTIONS[2]
  );

  const [participationInterests, setParticipationInterests] = React.useState<
    string[]
  >(["Early access"]);
  const [isAnonymous, setIsAnonymous] = React.useState(false);
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phoneOrWhatsapp, setPhoneOrWhatsapp] = React.useState("");
  const [additionalSuggestions, setAdditionalSuggestions] = React.useState("");
  const [communicationConsented, setCommunicationConsented] =
    React.useState(false);
  const [website, setWebsite] = React.useState("");

  const currentMonthlyLegalSpend =
    SPEND_TIERS[spendSliderIdx] || SPEND_TIERS[2];

  const goToStep = (nextStep: number) => {
    setErrorMsg(null);
    if (nextStep > step) {
      if (step === 1 && !businessLocation.trim()) {
        setErrorMsg("Please enter your city or state before continuing.");
        return;
      }
      if (step === 2 && selectedChallenges.length === 0) {
        setErrorMsg("Please select at least one legal/compliance challenge.");
        return;
      }
      if (step === 3 && preferredFeatures.length === 0) {
        setErrorMsg("Please select at least one feature of interest.");
        return;
      }
    }
    setStep(nextStep);
    trackEvent("survey_step_view", "feedback", { step: nextStep });
  };

  const toggleMulti = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setter(
      list.includes(value) ? list.filter((x) => x !== value) : [...list, value]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !isAnonymous &&
      (email.trim() || phoneOrWhatsapp.trim()) &&
      !communicationConsented
    ) {
      setErrorMsg(
        "Please check communication consent if providing contact details, or switch on Anonymous submission."
      );
      return;
    }

    setSubmitting(true);
    try {
      const utm = captureUtmContext();
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: getAnalyticsSessionId(),
          isAnonymous,
          companyName: isAnonymous ? "" : companyName,
          designation,
          industry,
          businessSize,
          employeeCountBand,
          businessLocation,
          businessStructure,
          currentLegalManagement,
          hasInHouseLegal,
          worksWithExternalCounsel,
          legalAssistanceFrequency,
          biggestChallenges: selectedChallenges,
          deadlineTrackingDifficulty,
          currentMonthlyLegalSpend,
          preferredFeatures,
          mostValuableFeature,
          willingnessToPayTier,
          participationInterests,
          fullName: isAnonymous ? "" : fullName,
          email: isAnonymous ? "" : email,
          phoneOrWhatsapp: isAnonymous ? "" : phoneOrWhatsapp,
          additionalSuggestions,
          communicationConsented: isAnonymous ? false : communicationConsented,
          website,
          formStartedAt: startedAtRef.current,
          ...utm,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        const msg =
          payload.error || "Please review your answers and try submitting again.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      setSubmittedSuccess({
        emailSent: Boolean(payload.emailSent),
        anonymous: isAnonymous,
      });
      triggerCelebrationConfetti();
      toast.success("Thank you! Your market validation feedback is saved.");
    } catch {
      setErrorMsg("Network error submitting survey. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const stepLabels = [
    "Step 1 of 5 · Understand Your Business",
    "Step 2 of 5 · Existing Legal Challenges",
    "Step 3 of 5 · Product Feature Demand",
    "Step 4 of 5 · Pricing Validation Research",
    "Step 5 of 5 · Participation & Contact",
  ];

  return (
    <GlassCard variant="spatial" className="p-6 sm:p-10">
      {submittedSuccess ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          className="py-12 text-center space-y-5"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10B981]/15 border border-[#6EE7B7]/35 text-[#6EE7B7]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="font-display text-3xl font-bold text-ink">
            Thank You for Shaping What Comes Next
          </h3>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-secondary">
            {submittedSuccess.anonymous
              ? "Your anonymous validation feedback has been securely logged without personal identifiers."
              : "Your insights have been recorded directly in our pre-launch market research database."}
            {submittedSuccess.emailSent &&
              " A confirmation copy has been sent to your email."}
          </p>
          <GlassButton
            type="button"
            variant="outline"
            onClick={() => {
              setSubmittedSuccess(null);
              setStep(1);
            }}
          >
            Submit Another Response
          </GlassButton>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="sv-website">Website</label>
            <input
              id="sv-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="border-b border-[var(--border-subtle)] pb-6 space-y-4">
            <GlassProgressIndicator
              current={step}
              total={5}
              label={stepLabels[step - 1]}
            />
            <div className="grid grid-cols-5 gap-2">
              {["Business", "Challenges", "Features", "Pricing", "Connect"].map(
                (lbl, idx) => {
                  const num = idx + 1;
                  const active = num === step;
                  const done = num < step;
                  return (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => num <= step && goToStep(num)}
                      className={`rounded-xl py-1.5 text-[11px] font-mono transition-all cursor-pointer ${
                        active
                          ? "glass-panel border-[#34D399]/50 text-[#F0FDF4]"
                          : done
                            ? "glass-subtle text-[#6EE7B7]"
                            : "text-ink-muted opacity-70"
                      }`}
                    >
                      {lbl}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
              transition={{ duration: 0.24 }}
              className="mt-7 space-y-6"
            >
              {step === 1 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="sv-company">
                      Company Name (Optional)
                    </GlassLabel>
                    <GlassInput
                      id="sv-company"
                      placeholder="Leave blank if you prefer privacy"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="sv-designation">
                      Your Designation *
                    </GlassLabel>
                    <GlassSelect
                      id="sv-designation"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                    >
                      {[
                        "Founder / Co-founder",
                        "Director / SME Owner",
                        "HR Lead / People Ops",
                        "Finance / Operations Head",
                        "In-house Legal / CS",
                        "External Advocate / Consultant",
                        "Other",
                      ].map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </GlassSelect>
                  </div>

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="sv-industry">Industry *</GlassLabel>
                    <GlassSelect
                      id="sv-industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                    >
                      {INDUSTRIES.map((ind) => (
                        <option key={ind} value={ind}>
                          {ind}
                        </option>
                      ))}
                    </GlassSelect>
                  </div>

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="sv-size">Business Size *</GlassLabel>
                    <GlassSelect
                      id="sv-size"
                      value={businessSize}
                      onChange={(e) => setBusinessSize(e.target.value)}
                    >
                      {COMPANY_SIZES.map((cs) => (
                        <option key={cs} value={cs}>
                          {cs}
                        </option>
                      ))}
                    </GlassSelect>
                  </div>

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="sv-employees">
                      Number of Employees *
                    </GlassLabel>
                    <GlassSelect
                      id="sv-employees"
                      value={employeeCountBand}
                      onChange={(e) => setEmployeeCountBand(e.target.value)}
                    >
                      {EMPLOYEE_BANDS.map((eb) => (
                        <option key={eb} value={eb}>
                          {eb}
                        </option>
                      ))}
                    </GlassSelect>
                  </div>

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="sv-location">
                      Business Location (City / State) *
                    </GlassLabel>
                    <GlassInput
                      id="sv-location"
                      required
                      placeholder="e.g. Bengaluru, Karnataka"
                      value={businessLocation}
                      onChange={(e) => setBusinessLocation(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <GlassLabel htmlFor="sv-structure">
                      Business Structure *
                    </GlassLabel>
                    <GlassSelect
                      id="sv-structure"
                      value={businessStructure}
                      onChange={(e) => setBusinessStructure(e.target.value)}
                    >
                      {BUSINESS_STRUCTURES.map((bs) => (
                        <option key={bs} value={bs}>
                          {bs}
                        </option>
                      ))}
                    </GlassSelect>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="sv-manage">
                        How do you currently manage legal requirements?
                      </GlassLabel>
                      <GlassSelect
                        id="sv-manage"
                        value={currentLegalManagement}
                        onChange={(e) =>
                          setCurrentLegalManagement(e.target.value)
                        }
                      >
                        {[
                          "Handled by founder/ops with occasional external lawyer",
                          "Handled by CA / CS for statutory filings + online templates",
                          "Dedicated external law firm retainer",
                          "Internal legal/compliance team",
                          "Mostly ad-hoc when an issue arises",
                        ].map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </GlassSelect>
                    </div>

                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="sv-freq">
                        How frequently do you require legal assistance?
                      </GlassLabel>
                      <GlassSelect
                        id="sv-freq"
                        value={legalAssistanceFrequency}
                        onChange={(e) =>
                          setLegalAssistanceFrequency(e.target.value)
                        }
                      >
                        {[
                          "Weekly",
                          "Monthly / Quarterly",
                          "Only a few times a year",
                          "Rarely / Only during fundraising or disputes",
                        ].map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </GlassSelect>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl glass-subtle p-4 space-y-2.5">
                      <GlassLabel>
                        Do you have an in-house legal team?
                      </GlassLabel>
                      <div className="flex gap-2">
                        {[true, false].map((val) => (
                          <button
                            key={String(val)}
                            type="button"
                            onClick={() => setHasInHouseLegal(val)}
                            className={`flex-1 rounded-xl border py-2.5 text-xs font-semibold cursor-pointer transition-all ${
                              hasInHouseLegal === val
                                ? "glass-panel border-[#34D399]/50 text-[#F0FDF4]"
                                : "glass-subtle text-ink-muted"
                            }`}
                          >
                            {val ? "Yes" : "No"}
                          </button>
                        ))}
                      </div>
                      {hasInHouseLegal && (
                        <p className="text-[11px] text-[#6EE7B7]">
                          Noted — we&apos;ll factor internal collaboration &amp;
                          approval workflows into our research.
                        </p>
                      )}
                    </div>

                    <div className="rounded-2xl glass-subtle p-4 space-y-2.5">
                      <GlassLabel>
                        Do you work with external legal professionals?
                      </GlassLabel>
                      <div className="flex gap-2">
                        {[true, false].map((val) => (
                          <button
                            key={String(val)}
                            type="button"
                            onClick={() => setWorksWithExternalCounsel(val)}
                            className={`flex-1 rounded-xl border py-2.5 text-xs font-semibold cursor-pointer transition-all ${
                              worksWithExternalCounsel === val
                                ? "glass-panel border-[#34D399]/50 text-[#F0FDF4]"
                                : "glass-subtle text-ink-muted"
                            }`}
                          >
                            {val ? "Yes" : "No"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <GlassLabel>
                      What are your biggest legal challenges? (Multi-select)
                    </GlassLabel>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {BUSINESS_CHALLENGES.map((ch) => {
                        const selected = selectedChallenges.includes(ch.title);
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => onToggleChallenge(ch.title)}
                            className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-medium cursor-pointer transition-all ${
                              selected
                                ? "glass-panel border-[#34D399]/50 text-ink"
                                : "glass-subtle text-ink-secondary hover:text-ink"
                            }`}
                          >
                            <span>{ch.title}</span>
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                selected
                                  ? "border-[#34D399] bg-[#10B981] text-[#020A06]"
                                  : "border-white/20"
                              }`}
                            >
                              {selected && <Check className="h-3 w-3" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl glass-subtle p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-xs font-semibold text-ink">
                        <SlidersHorizontal className="h-4 w-4 text-[#34D399]" />
                        Approximate Monthly Spend on Legal Services
                      </span>
                      <Badge variant="emerald">
                        {currentMonthlyLegalSpend}
                      </Badge>
                    </div>
                    <input
                      type="range"
                      aria-label="Approximate monthly spend on legal services"
                      min={0}
                      max={SPEND_TIERS.length - 1}
                      value={spendSliderIdx}
                      onChange={(e) =>
                        setSpendSliderIdx(Number(e.target.value))
                      }
                      className="w-full accent-[#10B981] cursor-pointer"
                    />
                    <div className="flex justify-between font-mono text-[10px] text-ink-muted">
                      <span>Under ₹2,000</span>
                      <span>₹15,000</span>
                      <span>₹40,000+ / Unsure</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="sv-deadlines">
                      Have you experienced difficulties tracking compliance
                      deadlines?
                    </GlassLabel>
                    <GlassSelect
                      id="sv-deadlines"
                      value={deadlineTrackingDifficulty}
                      onChange={(e) =>
                        setDeadlineTrackingDifficulty(e.target.value)
                      }
                    >
                      {[
                        "Frequently — hard to stay on top of all due dates",
                        "Occasionally — requires manual chasing",
                        "Rarely — external advisors manage most deadlines",
                        "No difficulties currently",
                      ].map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </GlassSelect>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <GlassLabel>
                      Select the capabilities your business needs most
                    </GlassLabel>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {SURVEY_PREFERRED_FEATURES.map((feat) => {
                        const active = preferredFeatures.includes(feat);
                        return (
                          <button
                            key={feat}
                            type="button"
                            onClick={() =>
                              toggleMulti(
                                preferredFeatures,
                                setPreferredFeatures,
                                feat
                              )
                            }
                            className={`flex items-center justify-between gap-2 rounded-2xl border p-4 text-left text-xs font-semibold transition-all cursor-pointer ${
                              active
                                ? "glass-panel border-[#34D399]/50 text-ink shadow-[0_0_24px_-12px_rgba(16,185,129,0.4)]"
                                : "glass-subtle text-ink-secondary hover:text-ink"
                            }`}
                          >
                            <span>{feat}</span>
                            {active && (
                              <Check className="h-4 w-4 text-[#34D399] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <GlassLabel htmlFor="sv-most-value">
                      Which feature would deliver the most value to your
                      business?
                    </GlassLabel>
                    <GlassSelect
                      id="sv-most-value"
                      value={mostValuableFeature}
                      onChange={(e) => setMostValuableFeature(e.target.value)}
                    >
                      {SURVEY_PREFERRED_FEATURES.map((feat) => (
                        <option key={feat} value={feat}>
                          {feat}
                        </option>
                      ))}
                    </GlassSelect>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <GlassLabel className="text-sm normal-case tracking-normal text-ink">
                      How much would your business consider paying monthly for a
                      platform that addresses these requirements?
                    </GlassLabel>
                    <Badge variant="amber">
                      Market Research Question Only — Not Final Pricing
                    </Badge>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {WILLINGNESS_TO_PAY_OPTIONS.map((tier) => {
                      const active = willingnessToPayTier === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setWillingnessToPayTier(tier)}
                          className={`flex items-center justify-between rounded-2xl border p-4 text-left text-sm font-medium transition-all cursor-pointer ${
                            active
                              ? "glass-panel border-[#34D399]/55 text-ink shadow-[0_0_24px_-12px_rgba(16,185,129,0.4)]"
                              : "glass-subtle text-ink-secondary hover:text-ink"
                          }`}
                        >
                          <span>{tier}</span>
                          {active && (
                            <Check className="h-4 w-4 text-[#34D399] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <div className="space-y-2.5">
                    <GlassLabel>How would you like to participate?</GlassLabel>
                    <div className="flex flex-wrap gap-2">
                      {PARTICIPATION_OPTIONS.map((opt) => {
                        const active = participationInterests.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              toggleMulti(
                                participationInterests,
                                setParticipationInterests,
                                opt
                              )
                            }
                            className={`rounded-2xl border px-4 py-2 text-xs font-semibold cursor-pointer transition-all ${
                              active
                                ? "glass-panel border-[#34D399]/50 text-ink"
                                : "glass-subtle text-ink-secondary hover:text-ink"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl glass-subtle p-4">
                    <div className="flex items-center gap-3">
                      <EyeOff className="h-4 w-4 text-[#34D399] shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-ink">
                          Submit Feedback Anonymously
                        </p>
                        <p className="text-[11px] text-ink-muted">
                          Omit name, company, email, and phone from this
                          submission.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isAnonymous}
                      onClick={() => setIsAnonymous((v) => !v)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isAnonymous
                          ? "bg-gradient-to-r from-[#059669] to-[#10B981] text-[#020A06] font-bold"
                          : "glass-subtle text-ink-secondary"
                      }`}
                    >
                      {isAnonymous ? "Anonymous ON" : "Anonymous OFF"}
                    </button>
                  </div>

                  {!isAnonymous && (
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-1.5">
                        <GlassLabel htmlFor="sv-fullname">
                          Full Name (Optional)
                        </GlassLabel>
                        <GlassInput
                          id="sv-fullname"
                          placeholder="Your name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <GlassLabel htmlFor="sv-email">
                          Email Address (Optional)
                        </GlassLabel>
                        <GlassInput
                          id="sv-email"
                          type="email"
                          placeholder="you@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <GlassLabel htmlFor="sv-phone">
                          Phone / WhatsApp (Optional)
                        </GlassLabel>
                        <GlassInput
                          id="sv-phone"
                          type="tel"
                          placeholder="+91 ..."
                          value={phoneOrWhatsapp}
                          onChange={(e) => setPhoneOrWhatsapp(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="sv-suggestions">
                      Additional Suggestions (Optional)
                    </GlassLabel>
                    <GlassTextarea
                      id="sv-suggestions"
                      placeholder="What would make a legal & compliance platform indispensable for your business? Please avoid sharing confidential documents."
                      value={additionalSuggestions}
                      onChange={(e) => setAdditionalSuggestions(e.target.value)}
                    />
                  </div>

                  {!isAnonymous &&
                    (email.trim() || phoneOrWhatsapp.trim()) && (
                      <label className="flex items-start gap-2.5 rounded-2xl glass-subtle p-4 text-xs text-ink-secondary cursor-pointer">
                        <input
                          type="checkbox"
                          checked={communicationConsented}
                          onChange={(e) =>
                            setCommunicationConsented(e.target.checked)
                          }
                          className="mt-0.5 h-4 w-4 rounded accent-[#10B981]"
                        />
                        <span>
                          I explicitly consent to follow-up communication
                          regarding product research, early access, or pilot
                          testing.
                        </span>
                      </label>
                    )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {errorMsg && (
            <p
              role="alert"
              className="mt-5 rounded-2xl border border-red-400/40 bg-red-500/12 px-4 py-3 text-xs text-red-300"
            >
              {errorMsg}
            </p>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6">
            <GlassButton
              type="button"
              variant="ghost"
              disabled={step === 1}
              onClick={() => goToStep(Math.max(1, step - 1))}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </GlassButton>

            {step < 5 ? (
              <GlassButton
                type="button"
                variant="primary"
                onClick={() => goToStep(step + 1)}
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </GlassButton>
            ) : (
              <GlassButton
                type="submit"
                variant="emerald"
                magnetic
                loading={submitting}
              >
                <span>Submit Market Feedback</span>
              </GlassButton>
            )}
          </div>
        </form>
      )}
    </GlassCard>
  );
}
