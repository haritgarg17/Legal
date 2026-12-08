"use client";

import * as React from "react";
import { CheckCircle2, MailCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { EARLY_ACCESS_ROLES, SURVEY_PREFERRED_FEATURES } from "@/config/catalog";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import {
  GlassInput,
  GlassLabel,
  GlassSelect,
} from "@/components/glass/glass-input";
import { ScrollReveal } from "@/components/glass/scroll-reveal";
import { triggerCelebrationConfetti } from "@/components/effects/confetti-burst";
import { captureUtmContext, trackEvent } from "@/lib/client/analytics";

export function EarlyAccessSection() {
  const startedAtRef = React.useRef<number>(0);
  React.useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const [fullName, setFullName] = React.useState("");
  const [companyName, setCompanyName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [professionalRole, setProfessionalRole] = React.useState<string>(
    EARLY_ACCESS_ROLES[0]
  );
  const [areasOfInterest, setAreasOfInterest] = React.useState<string[]>([
    "Compliance reminders",
    "Agreement management",
  ]);
  const [pilotPreference, setPilotPreference] = React.useState<
    "yes_eager" | "interested_later" | "updates_only"
  >("interested_later");
  const [consent, setConsent] = React.useState(false);
  const [website, setWebsite] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedState, setSubmittedState] = React.useState<{
    alreadyRegistered: boolean;
    emailSent: boolean;
  } | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const toggleInterest = (item: string) => {
    setAreasOfInterest((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!consent) {
      setErrorMsg("Please confirm consent to receive early-access updates.");
      return;
    }
    if (areasOfInterest.length === 0) {
      setErrorMsg("Please select at least one area of interest.");
      return;
    }

    setSubmitting(true);
    try {
      const utm = captureUtmContext();
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          phone,
          professionalRole,
          areasOfInterest,
          pilotPreference,
          communicationConsented: consent,
          website,
          formStartedAt: startedAtRef.current,
          ...utm,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        const msg =
          payload.error ||
          "Unable to complete registration. Please check your inputs.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      setSubmittedState({
        alreadyRegistered: Boolean(payload.alreadyRegistered),
        emailSent: Boolean(payload.emailSent),
      });
      triggerCelebrationConfetti();
      trackEvent("early_access_submitted", "early-access", {
        role: professionalRole,
        pilotPreference,
      });
      toast.success("You're on the early-access waitlist!");
    } catch {
      setErrorMsg("Network error while registering. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="early-access"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <ScrollReveal className="lg:col-span-5 space-y-6">
            <Badge variant="emerald">
              <Sparkles className="h-3.5 w-3.5 text-[#34D399]" />
              <span>Free Pre-Launch Community</span>
            </Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl lg:leading-[1.08]">
              The Future Is Coming. Be Part of It.
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary">
              Join our early-access community and help shape a smarter approach
              to business legal and compliance management.
            </p>

            <GlassCard variant="surface" className="p-6 space-y-3.5">
              <p className="text-sm font-bold text-ink">
                What joining early access means:
              </p>
              <ul className="space-y-2.5 text-xs leading-relaxed text-ink-secondary">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#34D399] shrink-0" />
                  <span>
                    Completely free registration — creates zero paid
                    subscription or financial obligation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#6EE7B7] shrink-0" />
                  <span>
                    Priority consideration when closed pilot cohorts open for
                    Indian SMEs, startups, and legal/HR advisors.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#10B981] shrink-0" />
                  <span>
                    Direct prototype invitations and feedback sessions to
                    influence capabilities.
                  </span>
                </li>
              </ul>
            </GlassCard>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <GlassCard variant="spatial" className="p-6 sm:p-9">
              {submittedState ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/15 border border-[#6EE7B7]/35 text-[#6EE7B7]">
                    <MailCheck className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {submittedState.alreadyRegistered
                      ? "Your Early-Access Preferences Are Updated"
                      : "You're Registered for Early Access"}
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-ink-secondary leading-relaxed">
                    Thank you for joining!{" "}
                    {submittedState.emailSent
                      ? "We have sent a confirmation email with your registration details."
                      : "Your registration has been saved in our waitlist database."}
                  </p>
                  <p className="text-xs font-mono text-ink-muted">
                    No billing or subscription is created. You can request data
                    deletion anytime via our Contact page.
                  </p>
                  <GlassButton
                    type="button"
                    variant="outline"
                    onClick={() => setSubmittedState(null)}
                  >
                    Register Another Team Member
                  </GlassButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="ea-website">Website</label>
                    <input
                      id="ea-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="ea-name">Full Name *</GlassLabel>
                      <GlassInput
                        id="ea-name"
                        required
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="ea-company">
                        Company / Practice Name
                      </GlassLabel>
                      <GlassInput
                        id="ea-company"
                        placeholder="Optional if registering individually"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="ea-email">Email Address *</GlassLabel>
                      <GlassInput
                        id="ea-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="ea-phone">
                        Phone / WhatsApp (Optional)
                      </GlassLabel>
                      <GlassInput
                        id="ea-phone"
                        type="tel"
                        placeholder="+91 ..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="ea-role">Registering As *</GlassLabel>
                    <GlassSelect
                      id="ea-role"
                      value={professionalRole}
                      onChange={(e) => setProfessionalRole(e.target.value)}
                    >
                      {EARLY_ACCESS_ROLES.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </GlassSelect>
                  </div>

                  <div className="space-y-2">
                    <GlassLabel>Areas of Interest *</GlassLabel>
                    <div className="flex flex-wrap gap-2">
                      {SURVEY_PREFERRED_FEATURES.map((feat) => {
                        const active = areasOfInterest.includes(feat);
                        return (
                          <button
                            key={feat}
                            type="button"
                            onClick={() => toggleInterest(feat)}
                            className={`rounded-2xl border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                              active
                                ? "glass-panel border-[#34D399]/50 text-[#F0FDF4]"
                                : "glass-subtle text-ink-secondary hover:text-ink"
                            }`}
                          >
                            {feat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <GlassLabel>Pilot Participation Preference</GlassLabel>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {(
                        [
                          {
                            value: "yes_eager",
                            label: "Yes, pilot candidate",
                          },
                          {
                            value: "interested_later",
                            label: "Open to pilot later",
                          },
                          {
                            value: "updates_only",
                            label: "Early access updates only",
                          },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setPilotPreference(opt.value)}
                          className={`rounded-2xl border px-3.5 py-3 text-xs font-semibold text-left transition-all cursor-pointer ${
                            pilotPreference === opt.value
                              ? "glass-panel border-[#34D399]/50 text-[#F0FDF4]"
                              : "glass-subtle text-ink-secondary hover:text-ink"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 rounded-2xl glass-subtle p-4 text-xs text-ink-secondary cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded accent-[#10B981]"
                    />
                    <span>
                      I consent to receive pre-launch research updates, early
                      access invitations, and pilot notifications. Registration
                      is free and I may opt out or request deletion anytime.
                    </span>
                  </label>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-2xl border border-red-400/40 bg-red-500/12 px-4 py-2.5 text-xs text-red-300"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <GlassButton
                    type="submit"
                    size="lg"
                    variant="primary"
                    magnetic
                    loading={submitting}
                    className="w-full"
                  >
                    <span>Join Early Access Waiting List</span>
                  </GlassButton>
                </form>
              )}
            </GlassCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
