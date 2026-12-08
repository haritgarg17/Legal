"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  ClipboardCheck,
  FileSpreadsheet,
  MessageSquare,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import { AnimatedNumber } from "@/components/effects/animated-number";
import { formatUtcDate } from "@/lib/utils";

interface OverviewPayload {
  metrics: {
    totalVisitors: number;
    surveyResponses: number;
    earlyAccessRegistrations: number;
    pilotCustomers: number;
    qualifiedLeads: number;
    professionalEnquiries: number;
    assessmentCompletions: number;
    overallConversionRate: number;
    earlyAccessConversionRate: number;
    surveyConversionRate: number;
  };
  recentLeads: Array<{
    id: string;
    full_name: string | null;
    email: string | null;
    company_name: string | null;
    primary_source: string;
    status: string;
    pilot_interested: boolean;
    is_qualified: boolean;
    created_at: string;
  }>;
}

export default function AdminOverviewPage() {
  const [data, setData] = React.useState<OverviewPayload | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch("/api/admin/overview")
      .then(async (r) => {
        if (!r.ok) throw new Error("Unable to load overview metrics");
        return r.json();
      })
      .then((json: OverviewPayload) => setData(json))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-9 w-64 rounded-2xl glass-subtle animate-pulse" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-32 rounded-[22px] glass-panel animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <GlassCard variant="surface" className="border-red-400/35 p-6 text-sm text-red-300">
        {error || "Failed to load admin overview."}
      </GlassCard>
    );
  }

  const m = data.metrics;
  const statCards = [
    {
      label: "Total Website Visitors",
      value: m.totalVisitors,
      suffix: "",
      sub: "Unique tracked sessions",
      icon: Activity,
      color: "text-[#6EE7B7]",
    },
    {
      label: "Survey Responses",
      value: m.surveyResponses,
      suffix: "",
      sub: `${m.surveyConversionRate}% of visitors`,
      icon: MessageSquare,
      color: "text-[#34D399]",
    },
    {
      label: "Early-Access Registrations",
      value: m.earlyAccessRegistrations,
      suffix: "",
      sub: `${m.earlyAccessConversionRate}% of visitors`,
      icon: Rocket,
      color: "text-[#6EE7B7]",
    },
    {
      label: "Potential Pilot Customers",
      value: m.pilotCustomers,
      suffix: "",
      sub: "Eager / opted into pilot",
      icon: ShieldCheck,
      color: "text-[#10B981]",
    },
    {
      label: "Qualified Business Leads",
      value: m.qualifiedLeads,
      suffix: "",
      sub: "CRM qualified records",
      icon: Users,
      color: "text-[#6EE7B7]",
    },
    {
      label: "Professional Enquiries",
      value: m.professionalEnquiries,
      suffix: "",
      sub: "Collaboration & contact desk",
      icon: FileSpreadsheet,
      color: "text-[#34D399]",
    },
    {
      label: "Assessment Completions",
      value: m.assessmentCompletions,
      suffix: "",
      sub: "Readiness checks evaluated",
      icon: ClipboardCheck,
      color: "text-[#6EE7B7]",
    },
    {
      label: "Overall Conversion Rate",
      value: Math.round(m.overallConversionRate),
      suffix: "%",
      sub: `${m.overallConversionRate}% combined rate`,
      icon: TrendingUp,
      color: "text-[#34D399]",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Pre-Launch Validation Overview
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
            Live database metrics aggregated directly from Supabase tables.
          </p>
        </div>
        <div className="flex gap-2.5">
          <GlassButton asChild variant="outline" size="sm">
            <Link href="/admin/analytics">View Research Charts</Link>
          </GlassButton>
          <GlassButton asChild variant="primary" size="sm">
            <Link href="/admin/leads">Open Lead CRM</Link>
          </GlassButton>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <GlassCard
              key={card.label}
              variant="surface"
              interactive
              className="p-5 flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-ink-secondary">
                  {card.label}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl glass-subtle">
                  <Icon className={`h-4 w-4 ${card.color}`} />
                </span>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-ink">
                  <AnimatedNumber value={card.value} suffix={card.suffix} />
                </p>
                <p className="mt-1 text-[11px] text-ink-muted">{card.sub}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard variant="elevated" className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-ink">
            Recent Inbound Leads
          </h2>
          <Link
            href="/admin/leads"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#6EE7B7] hover:underline"
          >
            <span>Manage All</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {data.recentLeads.length === 0 ? (
          <p className="py-6 text-center text-sm text-ink-muted">
            No leads recorded yet. Submissions from Early Access, Survey,
            Assessment Email, Collaboration, or Contact forms will appear here
            automatically.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--border-subtle)] text-ink-muted uppercase font-mono">
                <tr>
                  <th className="py-3 pr-4">Contact</th>
                  <th className="py-3 pr-4">Company</th>
                  <th className="py-3 pr-4">Source</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Created</th>
                  <th className="py-3 text-right">Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {data.recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/[0.03]">
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-ink">
                        {lead.full_name || "Unnamed Contact"}
                      </p>
                      <p className="text-ink-muted">{lead.email || "—"}</p>
                    </td>
                    <td className="py-3.5 pr-4 text-ink-secondary">
                      {lead.company_name || "—"}
                    </td>
                    <td className="py-3.5 pr-4">
                      <Badge variant="neutral">{lead.primary_source}</Badge>
                    </td>
                    <td className="py-3.5 pr-4">
                      <Badge
                        variant={
                          lead.pilot_interested ? "emerald" : "default"
                        }
                      >
                        {lead.status.replace(/_/g, " ")}
                      </Badge>
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-ink-muted">
                      {formatUtcDate(lead.created_at)}
                    </td>
                    <td className="py-3.5 text-right">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="text-[#6EE7B7] hover:underline font-semibold"
                      >
                        Inspect →
                      </Link>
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
