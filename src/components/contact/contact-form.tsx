"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { brandConfig } from "@/config/brand";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import {
  GlassInput,
  GlassLabel,
  GlassSelect,
  GlassTextarea,
} from "@/components/glass/glass-input";
import { captureUtmContext, trackEvent } from "@/lib/client/analytics";

const ENQUIRY_TYPES = [
  { value: "general_enquiry", label: "General Enquiry" },
  { value: "collaboration", label: "Professional / Partner Collaboration" },
  { value: "pilot_testing", label: "Pilot Testing Interest" },
  { value: "feature_suggestion", label: "Feature Suggestion" },
  { value: "data_deletion_request", label: "Request Deletion of Submitted Data" },
  { value: "privacy_request", label: "Privacy / Consent Enquiry" },
] as const;

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type");
  const validInitial = ENQUIRY_TYPES.some((t) => t.value === initialType)
    ? (initialType as (typeof ENQUIRY_TYPES)[number]["value"])
    : "general_enquiry";

  const startedAtRef = React.useRef<number>(0);
  React.useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const [enquiryType, setEnquiryType] = React.useState(validInitial);
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [companyName, setCompanyName] = React.useState("");
  const [subject, setSubject] = React.useState("");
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
      setErrorMsg("Please confirm consent so we can process and respond.");
      return;
    }

    setSubmitting(true);
    try {
      const utm = captureUtmContext();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          companyName,
          enquiryType,
          subject,
          message,
          communicationConsented: consent,
          website,
          formStartedAt: startedAtRef.current,
          ...utm,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setErrorMsg(payload.error || "Unable to send message.");
        return;
      }
      setSubmitted(true);
      trackEvent("contact_submitted", "contact", { enquiryType });
      toast.success("Your message has been logged.");
    } catch {
      setErrorMsg("Network error sending message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5 space-y-5">
        <GlassCard variant="surface" className="p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#34D399]">
            <Mail className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-ink">
              Pre-Launch Research Desk
            </h2>
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Use this form for general enquiries, pilot interest, feature
            feedback, or to request deletion of previously submitted contact
            information.
          </p>
          <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-ink-muted">
            <p>
              <strong>Configured Contact Placeholder:</strong>{" "}
              {brandConfig.contactEmail}
            </p>
            <p>
              <strong>Data Controller Config:</strong>{" "}
              {brandConfig.legalEntityPlaceholder}
            </p>
          </div>
        </GlassCard>

        <GlassCard
          variant="subtle"
          className="border-amber-400/30 p-5 text-xs leading-relaxed text-ink-secondary"
        >
          <div className="flex gap-2.5">
            <ShieldAlert className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
            <p>
              Please do not share confidential client agreements, employee
              details, or privileged legal case files through this contact form.
            </p>
          </div>
        </GlassCard>
      </div>

      <div className="lg:col-span-7">
        <GlassCard variant="spatial" className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B981]/15 border border-[#6EE7B7]/35 text-[#6EE7B7]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-ink">
                Request Received
              </h3>
              <p className="text-sm text-ink-secondary max-w-md mx-auto">
                Your submission has been logged securely. For data deletion
                requests, matching records are flagged immediately for review.
              </p>
              <GlassButton
                type="button"
                variant="outline"
                onClick={() => {
                  setSubmitted(false);
                  setSubject("");
                  setMessage("");
                }}
              >
                Send Another Message
              </GlassButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="ct-website">Website</label>
                <input
                  id="ct-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <GlassLabel htmlFor="ct-type">Request Category</GlassLabel>
                <GlassSelect
                  id="ct-type"
                  value={enquiryType}
                  onChange={(e) =>
                    setEnquiryType(
                      e.target.value as (typeof ENQUIRY_TYPES)[number]["value"]
                    )
                  }
                >
                  {ENQUIRY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </GlassSelect>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <GlassLabel htmlFor="ct-name">Full Name *</GlassLabel>
                  <GlassInput
                    id="ct-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <GlassLabel htmlFor="ct-email">Email Address *</GlassLabel>
                  <GlassInput
                    id="ct-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <GlassLabel htmlFor="ct-company">
                    Company Name (Optional)
                  </GlassLabel>
                  <GlassInput
                    id="ct-company"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <GlassLabel htmlFor="ct-phone">Phone (Optional)</GlassLabel>
                  <GlassInput
                    id="ct-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <GlassLabel htmlFor="ct-subject">Subject *</GlassLabel>
                <GlassInput
                  id="ct-subject"
                  required
                  placeholder="Brief summary of your message"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <GlassLabel htmlFor="ct-msg">Message *</GlassLabel>
                <GlassTextarea
                  id="ct-msg"
                  required
                  placeholder="How can we help?"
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
                  I consent to the processing of this enquiry and follow-up
                  reply.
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
                <span>Send Message</span>
              </GlassButton>
            </form>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
