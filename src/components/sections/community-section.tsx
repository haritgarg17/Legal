"use client";

import * as React from "react";
import { CheckCircle2, Handshake, Users } from "lucide-react";
import { toast } from "sonner";
import { COLLABORATION_CATEGORIES } from "@/config/catalog";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import {
  GlassInput,
  GlassLabel,
  GlassSelect,
  GlassTextarea,
} from "@/components/glass/glass-input";
import {
  AnimatedSectionHeading,
  ScrollReveal,
} from "@/components/glass/scroll-reveal";
import { captureUtmContext, trackEvent } from "@/lib/client/analytics";

const PARTICIPANT_GROUPS = [
  "Business owners",
  "SME founders",
  "Startup founders",
  "HR professionals",
  "Legal professionals",
  "Compliance experts",
  "Industry consultants",
  "Potential strategic partners",
];

export function CommunitySection() {
  const startedAtRef = React.useRef<number>(0);
  React.useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const [category, setCategory] = React.useState<string>(
    COLLABORATION_CATEGORIES[2].id
  );
  const [participantType, setParticipantType] = React.useState(
    PARTICIPANT_GROUPS[4]
  );
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [organisation, setOrganisation] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [website, setWebsite] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!consent) {
      setErrorMsg("Please confirm consent so we can reply to your enquiry.");
      return;
    }

    setSubmitting(true);
    try {
      const utm = captureUtmContext();
      const res = await fetch("/api/collaboration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          organisationOrPractice: organisation,
          participantType,
          enquiryCategory: category,
          message,
          communicationConsented: consent,
          website,
          formStartedAt: startedAtRef.current,
          ...utm,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        const msg = payload.error || "Unable to submit enquiry.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      setSubmitted(true);
      trackEvent("collaboration_submitted", "community", {
        category,
        participantType,
      });
      toast.success("Your collaboration enquiry has been received.");
    } catch {
      setErrorMsg("Network error submitting enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="community"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <AnimatedSectionHeading
          badge={
            <Badge variant="default">
              <Handshake className="h-3.5 w-3.5" />
              <span>Community &amp; Ecosystem</span>
            </Badge>
          }
          title="Great Products Are Built Together."
          subtitle="We invite founders, HR leaders, legal professionals, and compliance practitioners to co-design practical workflows with us."
        />

        <div className="flex flex-wrap justify-center gap-2">
          {PARTICIPANT_GROUPS.map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => setParticipantType(group)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                participantType === group
                  ? "glass-panel border-[#34D399]/50 text-[#F0FDF4]"
                  : "glass-subtle text-ink-secondary hover:text-ink"
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        <ScrollReveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3">
            <GlassLabel>Select Enquiry Pathway</GlassLabel>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {COLLABORATION_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    category === cat.id
                      ? "glass-panel border-[#34D399]/50 text-ink shadow-[0_0_24px_-12px_rgba(16,185,129,0.4)]"
                      : "glass-subtle text-ink-secondary hover:text-ink"
                  }`}
                >
                  <span className="text-sm font-semibold">{cat.label}</span>
                  <Users
                    className={`h-4 w-4 ${
                      category === cat.id ? "text-[#34D399]" : "text-ink-muted"
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-muted leading-relaxed pt-2">
              Please avoid sharing confidential client agreements, employee
              records, or sensitive case specifics at this research stage.
            </p>
          </div>

          <div className="lg:col-span-7">
            <GlassCard variant="elevated" className="p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B981]/15 border border-[#6EE7B7]/35 text-[#6EE7B7]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink">
                    Thank You for Reaching Out
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-ink-secondary">
                    Your{" "}
                    {COLLABORATION_CATEGORIES.find(
                      (c) => c.id === category
                    )?.label.toLowerCase()}{" "}
                    enquiry has been logged for our pre-launch product team.
                  </p>
                  <GlassButton
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                  >
                    Submit Another Enquiry
                  </GlassButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="collab-website">Website</label>
                    <input
                      id="collab-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="collab-name">Full Name *</GlassLabel>
                      <GlassInput
                        id="collab-name"
                        required
                        placeholder="Your name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="collab-email">
                        Email Address *
                      </GlassLabel>
                      <GlassInput
                        id="collab-email"
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="collab-org">
                        Organisation / Practice (Optional)
                      </GlassLabel>
                      <GlassInput
                        id="collab-org"
                        placeholder="Business or practice name"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <GlassLabel htmlFor="collab-phone">
                        Phone / WhatsApp (Optional)
                      </GlassLabel>
                      <GlassInput
                        id="collab-phone"
                        type="tel"
                        placeholder="+91 ..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="collab-role">
                      Participating As
                    </GlassLabel>
                    <GlassSelect
                      id="collab-role"
                      value={participantType}
                      onChange={(e) => setParticipantType(e.target.value)}
                    >
                      {PARTICIPANT_GROUPS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </GlassSelect>
                  </div>

                  <div className="space-y-1.5">
                    <GlassLabel htmlFor="collab-msg">
                      Your Thoughts, Feedback, or Proposal *
                    </GlassLabel>
                    <GlassTextarea
                      id="collab-msg"
                      required
                      placeholder="Share how you'd like to collaborate, pilot expectations, or feature suggestions (no confidential documents)..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <label className="flex items-start gap-2.5 rounded-2xl glass-subtle p-3.5 text-xs text-ink-secondary cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded accent-[#10B981]"
                    />
                    <span>
                      I consent to being contacted regarding this enquiry.
                    </span>
                  </label>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-2xl border border-red-400/40 bg-red-500/12 px-4 py-2 text-xs text-red-300"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <GlassButton
                    type="submit"
                    variant="primary"
                    loading={submitting}
                    className="w-full"
                  >
                    <span>Submit Community Enquiry</span>
                  </GlassButton>
                </form>
              )}
            </GlassCard>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
