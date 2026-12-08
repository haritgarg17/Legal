"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { formatUtcDate } from "@/lib/utils";

type TabType =
  | "surveys"
  | "early_access"
  | "assessments"
  | "collaborations"
  | "contacts";

export default function AdminSubmissionsPage() {
  const [tab, setTab] = React.useState<TabType>("surveys");
  const [loadedTab, setLoadedTab] = React.useState<TabType | null>(null);
  const [items, setItems] = React.useState<Array<Record<string, unknown>>>([]);
  const loading = loadedTab !== tab;

  React.useEffect(() => {
    let active = true;
    fetch(`/api/admin/submissions?type=${tab}`)
      .then((r) => r.json())
      .then((json) => {
        if (active) {
          setItems(json.items || []);
          setLoadedTab(tab);
        }
      })
      .catch(() => {
        if (active) setLoadedTab(tab);
      });
    return () => {
      active = false;
    };
  }, [tab]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
          Raw Submissions Explorer
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
          Inspect anonymous and attributed research responses directly across
          every public intake table.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "surveys", label: "Market Surveys" },
            { id: "early_access", label: "Early Access" },
            { id: "assessments", label: "Readiness Assessments" },
            { id: "collaborations", label: "Collaborations" },
            { id: "contacts", label: "Contact Enquiries" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-2xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              tab === t.id
                ? "glass-panel border-[#34D399]/45 text-ink shadow-[0_0_24px_-12px_rgba(16,185,129,0.4)]"
                : "glass-subtle text-ink-secondary hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <GlassCard variant="elevated" className="p-5 sm:p-6">
        {loading ? (
          <div className="h-64 rounded-2xl glass-subtle animate-pulse" />
        ) : items.length === 0 ? (
          <p className="py-12 text-center text-sm text-ink-muted">
            No submissions found in this table yet.
          </p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={String(item.id)}
                className="rounded-2xl glass-subtle p-4 text-xs space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#6EE7B7]">
                    {String(item.id).slice(0, 8)}…
                  </span>
                  <span className="font-mono text-ink-muted">
                    {formatUtcDate(String(item.created_at))}
                  </span>
                </div>

                {tab === "surveys" && (
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    <p>
                      <strong>Profile:</strong> {String(item.designation)} ·{" "}
                      {String(item.industry)} ({String(item.business_size)})
                    </p>
                    <p>
                      <strong>WTP:</strong>{" "}
                      <Badge variant="emerald">
                        {String(item.willingness_to_pay_tier)}
                      </Badge>
                    </p>
                    <p>
                      <strong>Top Feature:</strong>{" "}
                      {String(item.most_valuable_feature)}
                    </p>
                    <p>
                      <strong>Anonymous:</strong>{" "}
                      {item.is_anonymous ? "Yes" : "No"}
                    </p>
                  </div>
                )}

                {tab === "early_access" && (
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    <p>
                      <strong>Name / Email:</strong> {String(item.full_name)} (
                      {String(item.email)})
                    </p>
                    <p>
                      <strong>Role:</strong> {String(item.professional_role)}
                    </p>
                    <p>
                      <strong>Pilot Preference:</strong>{" "}
                      {String(item.pilot_preference)}
                    </p>
                    <p>
                      <strong>Company:</strong>{" "}
                      {String(item.company_name || "—")}
                    </p>
                  </div>
                )}

                {tab === "assessments" && (
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    <p>
                      <strong>Score:</strong>{" "}
                      <Badge variant="default">
                        {String(item.overall_score)}/100 (
                        {String(item.readiness_tier)})
                      </Badge>
                    </p>
                    <p>
                      <strong>Pillars:</strong> Agr {String(item.agreement_score)}{" "}
                      · Doc {String(item.documentation_score)} · POSH{" "}
                      {String(item.posh_score)} · Comp{" "}
                      {String(item.compliance_score)}
                    </p>
                  </div>
                )}

                {(tab === "collaborations" || tab === "contacts") && (
                  <div className="space-y-1">
                    <p>
                      <strong>From:</strong> {String(item.full_name)} (
                      {String(item.email)}) —{" "}
                      <Badge variant="neutral">
                        {String(
                          item.enquiry_category || item.enquiry_type || ""
                        )}
                      </Badge>
                    </p>
                    <p className="text-ink-secondary">
                      {String(item.message)}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
