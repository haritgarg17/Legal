"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassChart } from "@/components/glass/glass-chart";

interface ChartItem {
  name: string;
  count: number;
}

interface AnalyticsPayload {
  sampleSize: {
    surveys: number;
    earlyAccess: number;
    assessments: number;
    avgAssessmentScore: number;
  };
  industryDistribution: ChartItem[];
  companySizeDistribution: ChartItem[];
  locationDistribution: ChartItem[];
  topChallenges: ChartItem[];
  topRequestedFeatures: ChartItem[];
  existingSpend: ChartItem[];
  willingnessToPay: ChartItem[];
  pilotInterestCounts: ChartItem[];
  acquisitionSources: ChartItem[];
  surveyFunnel: Array<{ stage: string; sessions: number }>;
  topCtaClicks: ChartItem[];
}

const COLORS = [
  "#10B981",
  "#34D399",
  "#6EE7B7",
  "#059669",
  "#A7F3D0",
  "#047857",
  "#14B8A6",
  "#A3BDB3",
];

const GLASS_TOOLTIP_STYLE = {
  backgroundColor: "rgba(6, 21, 16, 0.92)",
  backdropFilter: "blur(18px)",
  border: "1px solid rgba(110, 231, 183, 0.22)",
  borderRadius: "14px",
  color: "#F0FDF4",
  fontSize: "12px",
};

function AnalyticsChartCard({
  title,
  subtitle,
  data,
  type = "bar",
}: {
  title: string;
  subtitle?: string;
  data: ChartItem[];
  type?: "bar" | "pie";
}) {
  return (
    <GlassChart title={title} subtitle={subtitle}>
      {data.length === 0 ? (
        <div className="h-56 flex items-center justify-center rounded-2xl border border-dashed border-[var(--border-subtle)] text-xs text-ink-muted">
          No database responses recorded for this metric yet.
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {type === "pie" ? (
              <PieChart>
                <Pie
                  data={data}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={82}
                  label={({ name, value }) =>
                    `${String(name).slice(0, 16)} (${value})`
                  }
                >
                  {data.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={GLASS_TOOLTIP_STYLE} />
              </PieChart>
            ) : (
              <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(110, 231, 183, 0.1)"
                />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: "#A3BDB3" }}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={150}
                  tick={{ fontSize: 11, fill: "#F0FDF4" }}
                  tickFormatter={(v) =>
                    String(v).length > 22
                      ? `${String(v).slice(0, 20)}…`
                      : String(v)
                  }
                />
                <Tooltip contentStyle={GLASS_TOOLTIP_STYLE} />
                <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                  {data.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </GlassChart>
  );
}

export default function AdminAnalyticsPage() {
  const [data, setData] = React.useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch("/api/admin/analytics")
      .then(async (r) => {
        if (!r.ok) throw new Error("Failed to load analytics");
        return r.json();
      })
      .then((json: AnalyticsPayload) => setData(json))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-80 rounded-[22px] glass-panel animate-pulse" />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <GlassCard variant="surface" className="border-red-400/35 p-6 text-sm text-red-300">
        {error || "Unable to fetch analytics."}
      </GlassCard>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Market Research &amp; Funnel Analytics
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
            Real-time breakdown of market demand, pricing willingness,
            challenges, and survey drop-off from live submissions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="default">Surveys: {data.sampleSize.surveys}</Badge>
          <Badge variant="emerald">
            Waitlist: {data.sampleSize.earlyAccess}
          </Badge>
          <Badge variant="neutral">
            Avg Readiness Score: {data.sampleSize.avgAssessmentScore}/100
          </Badge>
        </div>
      </div>

      <GlassChart
        title="Survey Step Funnel & Abandonment Analysis"
        subtitle="Unique sessions reaching each stage of the 5-step validation onboarding"
      >
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.surveyFunnel}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(110, 231, 183, 0.1)"
              />
              <XAxis
                dataKey="stage"
                tick={{ fontSize: 11, fill: "#F0FDF4" }}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "#A3BDB3" }}
              />
              <Tooltip contentStyle={GLASS_TOOLTIP_STYLE} />
              <Bar dataKey="sessions" fill="#10B981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassChart>

      <div className="grid gap-6 lg:grid-cols-2">
        <AnalyticsChartCard
          title="Most Reported Legal Challenges"
          subtitle="Ranked by survey frequency"
          data={data.topChallenges}
        />
        <AnalyticsChartCard
          title="Most Requested Features"
          subtitle="Ranked by preferred feature demand"
          data={data.topRequestedFeatures}
        />
        <AnalyticsChartCard
          title="Willingness-to-Pay Analysis"
          subtitle="Monthly research price sensitivity tiers"
          data={data.willingnessToPay}
        />
        <AnalyticsChartCard
          title="Existing Monthly Legal Spend"
          subtitle="Current baseline across respondents"
          data={data.existingSpend}
        />
        <AnalyticsChartCard
          title="Industry Distribution"
          data={data.industryDistribution}
        />
        <AnalyticsChartCard
          title="Company Size Distribution"
          type="pie"
          data={data.companySizeDistribution}
        />
        <AnalyticsChartCard
          title="Location Distribution"
          data={data.locationDistribution}
        />
        <AnalyticsChartCard
          title="Pilot Participation Interest"
          type="pie"
          data={data.pilotInterestCounts}
        />
        <AnalyticsChartCard
          title="Customer Acquisition Sources (UTM)"
          data={data.acquisitionSources}
        />
        <AnalyticsChartCard
          title="Top CTA Clicks"
          data={data.topCtaClicks}
        />
      </div>
    </div>
  );
}
