"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2, Plus, Save, Tag, X } from "lucide-react";
import { toast } from "sonner";
import { LEAD_STATUSES } from "@/config/catalog";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import {
  GlassInput,
  GlassLabel,
  GlassSelect,
  GlassTextarea,
} from "@/components/glass/glass-input";
import { formatUtcDate } from "@/lib/utils";

interface LeadDetailResponse {
  lead: {
    id: string;
    full_name: string | null;
    email: string | null;
    phone_or_whatsapp: string | null;
    company_name: string | null;
    designation: string | null;
    role_category: string | null;
    primary_source: string;
    status: string;
    tags: string[];
    assigned_to: string | null;
    next_follow_up_at: string | null;
    is_qualified: boolean;
    pilot_interested: boolean;
    communication_consented: boolean;
    deletion_requested_at: string | null;
    utm_source: string | null;
    utm_medium: string | null;
    utm_campaign: string | null;
    created_at: string;
    business_profile?: {
      industry?: string;
      business_size?: string;
      employee_count_band?: string;
      business_structure?: string;
      location?: string;
    } | null;
  };
  surveys: Array<Record<string, unknown>>;
  earlyAccess: Array<Record<string, unknown>>;
  assessments: Array<Record<string, unknown>>;
  collaborations: Array<Record<string, unknown>>;
  contacts: Array<Record<string, unknown>>;
  followUps: Array<{
    id: string;
    note: string;
    status_from: string | null;
    status_to: string | null;
    follow_up_date: string | null;
    created_at: string;
    author?: { display_name?: string; email?: string } | null;
  }>;
  consents: Array<{
    id: string;
    consented: boolean;
    consent_scope: string;
    source_form: string;
    created_at: string;
  }>;
  admins: Array<{ id: string; display_name: string; email: string }>;
}

export function LeadDetailClient({ leadId }: { leadId: string }) {
  const [data, setData] = React.useState<LeadDetailResponse | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  const [status, setStatus] = React.useState("new");
  const [assignedTo, setAssignedTo] = React.useState<string>("");
  const [nextFollowUpDate, setNextFollowUpDate] = React.useState("");
  const [isQualified, setIsQualified] = React.useState(false);
  const [pilotInterested, setPilotInterested] = React.useState(false);
  const [tags, setTags] = React.useState<string[]>([]);
  const [newTag, setNewTag] = React.useState("");
  const [followUpNote, setFollowUpNote] = React.useState("");

  const applyLeadPayload = React.useCallback((json: LeadDetailResponse) => {
    setData(json);
    setStatus(json.lead.status);
    setAssignedTo(json.lead.assigned_to || "");
    setNextFollowUpDate(
      json.lead.next_follow_up_at
        ? json.lead.next_follow_up_at.slice(0, 10)
        : ""
    );
    setIsQualified(json.lead.is_qualified);
    setPilotInterested(json.lead.pilot_interested);
    setTags(json.lead.tags || []);
  }, []);

  const loadProfile = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`);
      if (!res.ok) throw new Error("Lead not found");
      const json: LeadDetailResponse = await res.json();
      applyLeadPayload(json);
    } catch {
      toast.error("Unable to load lead profile.");
    } finally {
      setLoading(false);
    }
  }, [leadId, applyLeadPayload]);

  React.useEffect(() => {
    let active = true;
    fetch(`/api/admin/leads/${leadId}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Lead not found");
        return (await res.json()) as LeadDetailResponse;
      })
      .then((json) => {
        if (active) applyLeadPayload(json);
      })
      .catch(() => {
        if (active) toast.error("Unable to load lead profile.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [leadId, applyLeadPayload]);

  const handleAddTag = () => {
    const clean = newTag.trim().toLowerCase().replace(/\s+/g, "_");
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setNewTag("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          assignedTo: assignedTo || null,
          nextFollowUpAt: nextFollowUpDate
            ? new Date(`${nextFollowUpDate}T09:00:00.000Z`).toISOString()
            : null,
          isQualified,
          pilotInterested,
          tags,
          followUpNote: followUpNote.trim() || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Update failed.");
        return;
      }
      toast.success("Lead updated successfully.");
      setFollowUpNote("");
      loadProfile();
    } catch {
      toast.error("Failed to update lead.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="h-96 rounded-[24px] glass-panel animate-pulse" />;
  }

  if (!data) {
    return (
      <div className="space-y-4">
        <Link href="/admin/leads" className="text-xs text-[#6EE7B7] underline">
          ← Back to Lead CRM
        </Link>
        <p className="text-sm text-red-300">Lead record could not be loaded.</p>
      </div>
    );
  }

  const { lead } = data;

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <Link
          href="/admin/leads"
          className="inline-flex items-center gap-1.5 text-xs text-[#6EE7B7] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Leads</span>
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
          {lead.full_name || lead.email || "Lead Profile"}
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <span>{lead.company_name || "No company listed"}</span>
          <span>•</span>
          <Badge variant="neutral">{lead.primary_source}</Badge>
          {lead.deletion_requested_at && (
            <Badge variant="amber">Data Deletion Requested</Badge>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <GlassCard variant="elevated" className="lg:col-span-5 p-6 h-fit">
          <form onSubmit={handleSave} className="space-y-5">
            <h2 className="font-display text-lg font-bold text-ink">
              CRM Workflow &amp; Follow-up
            </h2>

            <div className="space-y-1.5">
              <GlassLabel htmlFor="ld-status">Lead Status</GlassLabel>
              <GlassSelect
                id="ld-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {LEAD_STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </GlassSelect>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <GlassLabel htmlFor="ld-assign">Assign Admin</GlassLabel>
                <GlassSelect
                  id="ld-assign"
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  className="text-xs"
                >
                  <option value="">Unassigned</option>
                  {data.admins.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.display_name}
                    </option>
                  ))}
                </GlassSelect>
              </div>

              <div className="space-y-1.5">
                <GlassLabel htmlFor="ld-date">Next Follow-up Date</GlassLabel>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-ink-muted pointer-events-none" />
                  <GlassInput
                    id="ld-date"
                    type="date"
                    value={nextFollowUpDate}
                    onChange={(e) => setNextFollowUpDate(e.target.value)}
                    className="pl-10 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isQualified}
                  onChange={(e) => setIsQualified(e.target.checked)}
                  className="accent-[#10B981]"
                />
                <span>Qualified Business Lead</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pilotInterested}
                  onChange={(e) => setPilotInterested(e.target.checked)}
                  className="accent-[#10B981]"
                />
                <span>Pilot Interested</span>
              </label>
            </div>

            <div className="space-y-2">
              <GlassLabel>Tags</GlassLabel>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-xl glass-subtle border-[#6EE7B7]/30 px-2.5 py-1 text-xs font-mono text-[#6EE7B7]"
                  >
                    <Tag className="h-3 w-3" />
                    <span>{t}</span>
                    <button
                      type="button"
                      aria-label={`Remove tag ${t}`}
                      onClick={() => setTags((p) => p.filter((x) => x !== t))}
                      className="hover:text-red-300 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <GlassInput
                  placeholder="Add custom tag..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                />
                <GlassButton
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleAddTag}
                >
                  <Plus className="h-4 w-4" />
                </GlassButton>
              </div>
            </div>

            <div className="space-y-1.5">
              <GlassLabel htmlFor="ld-note">Add Follow-up Note</GlassLabel>
              <GlassTextarea
                id="ld-note"
                placeholder="Log call summary, research interview notes, or next step..."
                value={followUpNote}
                onChange={(e) => setFollowUpNote(e.target.value)}
              />
            </div>

            <GlassButton
              type="submit"
              variant="primary"
              loading={saving}
              className="w-full"
            >
              <Save className="h-4 w-4" />
              <span>Save Lead &amp; Log Note</span>
            </GlassButton>
          </form>
        </GlassCard>

        <div className="lg:col-span-7 space-y-6">
          <GlassCard variant="surface" className="p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-ink">
              Contact &amp; Business Profile
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div>
                <span className="text-ink-muted">Email:</span>{" "}
                <span className="text-ink font-medium">
                  {lead.email || "—"}
                </span>
              </div>
              <div>
                <span className="text-ink-muted">Phone / WhatsApp:</span>{" "}
                <span className="text-ink font-mono">
                  {lead.phone_or_whatsapp || "—"}
                </span>
              </div>
              <div>
                <span className="text-ink-muted">Designation / Role:</span>{" "}
                <span className="text-ink">
                  {lead.designation || lead.role_category || "—"}
                </span>
              </div>
              <div>
                <span className="text-ink-muted">Industry:</span>{" "}
                <span className="text-ink">
                  {lead.business_profile?.industry || "—"}
                </span>
              </div>
              <div>
                <span className="text-ink-muted">Size / Employees:</span>{" "}
                <span className="text-ink">
                  {lead.business_profile?.business_size || "—"} (
                  {lead.business_profile?.employee_count_band || "—"})
                </span>
              </div>
              <div>
                <span className="text-ink-muted">Location:</span>{" "}
                <span className="text-ink">
                  {lead.business_profile?.location || "—"}
                </span>
              </div>
              <div>
                <span className="text-ink-muted">Communication Consent:</span>{" "}
                <span className="text-[#6EE7B7] font-semibold">
                  {lead.communication_consented ? "Granted" : "Not Granted"}
                </span>
              </div>
              <div>
                <span className="text-ink-muted">UTM Attribution:</span>{" "}
                <span className="font-mono text-ink-secondary">
                  {lead.utm_source || "Direct"} / {lead.utm_campaign || "—"}
                </span>
              </div>
            </div>
          </GlassCard>

          {data.surveys.length > 0 && (
            <GlassCard variant="surface" className="p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-ink">
                Survey Response History ({data.surveys.length})
              </h3>
              {data.surveys.map((sv) => (
                <div
                  key={String(sv.id)}
                  className="rounded-2xl glass-subtle p-4 text-xs space-y-2"
                >
                  <div className="flex justify-between text-ink-muted font-mono">
                    <span>WTP: {String(sv.willingness_to_pay_tier)}</span>
                    <span>{formatUtcDate(String(sv.created_at))}</span>
                  </div>
                  <p>
                    <strong>Top Feature:</strong>{" "}
                    {String(sv.most_valuable_feature)}
                  </p>
                  <p>
                    <strong>Challenges:</strong>{" "}
                    {Array.isArray(sv.biggest_challenges)
                      ? sv.biggest_challenges.join(", ")
                      : "—"}
                  </p>
                  {Boolean(sv.additional_suggestions) && (
                    <p className="text-ink-secondary">
                      <strong>Suggestions:</strong>{" "}
                      {String(sv.additional_suggestions)}
                    </p>
                  )}
                </div>
              ))}
            </GlassCard>
          )}

          {data.assessments.length > 0 && (
            <GlassCard variant="surface" className="p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-ink">
                Readiness Assessments ({data.assessments.length})
              </h3>
              {data.assessments.map((ar) => (
                <div
                  key={String(ar.id)}
                  className="rounded-2xl glass-subtle p-4 text-xs flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold text-ink">
                      Score: {String(ar.overall_score)}/100 (
                      {String(ar.readiness_tier)})
                    </p>
                    <p className="text-ink-muted">
                      Agreements {String(ar.agreement_score)} · Docs{" "}
                      {String(ar.documentation_score)} · POSH{" "}
                      {String(ar.posh_score)} · Compliance{" "}
                      {String(ar.compliance_score)}
                    </p>
                  </div>
                  <span className="font-mono text-ink-muted">
                    {formatUtcDate(String(ar.created_at))}
                  </span>
                </div>
              ))}
            </GlassCard>
          )}

          <GlassCard variant="surface" className="p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-ink">
              Follow-up Notes &amp; Audit History
            </h3>
            {data.followUps.length === 0 ? (
              <p className="text-xs text-ink-muted">
                No follow-up notes logged yet.
              </p>
            ) : (
              <div className="space-y-3">
                {data.followUps.map((fu) => (
                  <div
                    key={fu.id}
                    className="rounded-2xl glass-subtle p-3.5 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-ink-muted">
                      <span className="font-semibold text-ink">
                        {fu.author?.display_name || "Admin"}
                      </span>
                      <span className="font-mono">
                        {formatUtcDate(fu.created_at)}
                      </span>
                    </div>
                    <p className="text-ink-secondary leading-relaxed">
                      {fu.note}
                    </p>
                    {fu.status_from !== fu.status_to && (
                      <p className="text-[11px] font-mono text-[#6EE7B7]">
                        Status: {fu.status_from} → {fu.status_to}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {data.consents.length > 0 && (
              <div className="border-t border-[var(--border-subtle)] pt-4 space-y-2">
                <p className="text-xs font-semibold text-ink-muted">
                  Communication Consent Audit Log
                </p>
                {data.consents.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between text-[11px] text-ink-muted"
                  >
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" />
                      <span>
                        {c.source_form} ({c.consent_scope})
                      </span>
                    </span>
                    <span className="font-mono">
                      {c.consented ? "Consented" : "Declined"} ·{" "}
                      {formatUtcDate(c.created_at)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
