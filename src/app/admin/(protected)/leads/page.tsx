"use client";

import * as React from "react";
import Link from "next/link";
import { Download, FileSpreadsheet, Search } from "lucide-react";
import { LEAD_STATUSES } from "@/config/catalog";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import { GlassInput, GlassSelect } from "@/components/glass/glass-input";
import { formatUtcDate } from "@/lib/utils";

interface LeadRow {
  id: string;
  full_name: string | null;
  email: string | null;
  phone_or_whatsapp: string | null;
  company_name: string | null;
  role_category: string | null;
  designation: string | null;
  primary_source: string;
  status: string;
  tags: string[];
  pilot_interested: boolean;
  is_qualified: boolean;
  next_follow_up_at: string | null;
  created_at: string;
  assigned_admin?: { id: string; display_name: string } | null;
  business_profile?: {
    industry?: string;
    business_size?: string;
    location?: string;
  } | null;
}

interface AdminOption {
  id: string;
  display_name: string;
  email: string;
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = React.useState<LeadRow[]>([]);
  const [admins, setAdmins] = React.useState<AdminOption[]>([]);
  const [loading, setLoading] = React.useState(true);

  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("");
  const [sourceFilter, setSourceFilter] = React.useState("");
  const [pilotOnly, setPilotOnly] = React.useState(false);
  const [assignedTo, setAssignedTo] = React.useState("");
  const [tagFilter, setTagFilter] = React.useState("");

  const fetchLeads = React.useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set("search", search.trim());
      if (statusFilter) qs.set("status", statusFilter);
      if (sourceFilter) qs.set("source", sourceFilter);
      if (pilotOnly) qs.set("pilot", "true");
      if (assignedTo) qs.set("assignedTo", assignedTo);
      if (tagFilter.trim()) qs.set("tag", tagFilter.trim());

      const res = await fetch(`/api/admin/leads?${qs.toString()}`);
      if (res.ok) {
        const json = await res.json();
        setLeads(json.leads || []);
        setAdmins(json.admins || []);
      }
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, sourceFilter, pilotOnly, assignedTo, tagFilter]);

  React.useEffect(() => {
    const timer = setTimeout(fetchLeads, 200);
    return () => clearTimeout(timer);
  }, [fetchLeads]);

  const exportUrl = (format: "csv" | "xlsx") => {
    const qs = new URLSearchParams({ format });
    if (statusFilter) qs.set("status", statusFilter);
    if (sourceFilter) qs.set("source", sourceFilter);
    return `/api/admin/export?${qs.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Lead Management CRM
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
            Filter, tag, assign, track follow-ups, and export pre-launch
            business leads.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <GlassButton asChild variant="outline" size="sm">
            <a href={exportUrl("csv")}>
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </a>
          </GlassButton>
          <GlassButton asChild variant="primary" size="sm">
            <a href={exportUrl("xlsx")}>
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Export Excel (.xlsx)</span>
            </a>
          </GlassButton>
        </div>
      </div>

      <GlassCard variant="surface" className="p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-ink-muted pointer-events-none" />
          <GlassInput
            placeholder="Search name, email, company, role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <GlassSelect
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-xs"
        >
          <option value="">All Statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </GlassSelect>

        <GlassSelect
          aria-label="Filter by source"
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="text-xs"
        >
          <option value="">All Sources</option>
          <option value="survey">Market Survey</option>
          <option value="early_access">Early Access</option>
          <option value="assessment">Readiness Assessment</option>
          <option value="collaboration">Collaboration</option>
          <option value="pilot">Pilot Application</option>
          <option value="contact">Contact Page</option>
        </GlassSelect>

        <GlassSelect
          aria-label="Filter by assigned admin"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          className="text-xs"
        >
          <option value="">All Assignees</option>
          {admins.map((a) => (
            <option key={a.id} value={a.id}>
              {a.display_name}
            </option>
          ))}
        </GlassSelect>

        <div className="flex items-center gap-2">
          <GlassInput
            placeholder="Tag filter..."
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setPilotOnly((v) => !v)}
            className={`h-11 shrink-0 rounded-2xl border px-3.5 text-xs font-semibold cursor-pointer transition-all ${
              pilotOnly
                ? "glass-panel border-[#34D399]/50 text-[#6EE7B7]"
                : "glass-subtle text-ink-secondary"
            }`}
          >
            Pilot
          </button>
        </div>
      </GlassCard>

      <GlassCard variant="elevated" className="overflow-hidden">
        {loading ? (
          <div className="p-8 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-12 rounded-2xl glass-subtle animate-pulse"
              />
            ))}
          </div>
        ) : leads.length === 0 ? (
          <div className="p-10 text-center text-sm text-ink-muted">
            No matching leads found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--border-subtle)] bg-white/[0.02] text-ink-muted font-mono uppercase">
                <tr>
                  <th className="px-4 py-3.5">Lead</th>
                  <th className="px-4 py-3.5">Business</th>
                  <th className="px-4 py-3.5">Source</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Tags</th>
                  <th className="px-4 py-3.5">Assignee / Follow-up</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/[0.03]">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-ink">
                        {lead.full_name || "Unnamed Contact"}
                      </p>
                      <p className="text-ink-muted">{lead.email || "—"}</p>
                      {lead.phone_or_whatsapp && (
                        <p className="font-mono text-[11px] text-ink-muted">
                          {lead.phone_or_whatsapp}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-ink-secondary font-medium">
                        {lead.company_name || "—"}
                      </p>
                      <p className="text-[11px] text-ink-muted">
                        {lead.role_category ||
                          lead.designation ||
                          lead.business_profile?.industry ||
                          "—"}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant="neutral">{lead.primary_source}</Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge
                        variant={
                          lead.status === "pilot_onboarded" ||
                          lead.status === "converted"
                            ? "emerald"
                            : lead.status === "not_interested"
                              ? "neutral"
                              : "default"
                        }
                      >
                        {lead.status.replace(/_/g, " ")}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1 max-w-[180px]">
                        {(lead.tags || []).slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="rounded-lg glass-subtle px-2 py-0.5 text-[10px] font-mono text-ink-secondary"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[11px] text-ink-muted">
                      <p>{lead.assigned_admin?.display_name || "Unassigned"}</p>
                      <p className="font-mono">
                        Next: {formatUtcDate(lead.next_follow_up_at)}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <GlassButton asChild variant="outline" size="sm">
                        <Link href={`/admin/leads/${lead.id}`}>Manage</Link>
                      </GlassButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
