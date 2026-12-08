import { NextResponse } from "next/server";
import { getVerifiedAdminContext } from "@/lib/auth/admin-auth";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

function tallyField(items: Array<string | null | undefined>): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const label = item?.trim();
    if (!label) continue;
    counts.set(label, (counts.get(label) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

function tallyArrayField(lists: Array<string[] | null | undefined>): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      const label = item?.trim();
      if (!label) continue;
      counts.set(label, (counts.get(label) || 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export async function GET() {
  const adminCtx = await getVerifiedAdminContext();
  if (!adminCtx) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const [feedbackRes, earlyAccessRes, eventsRes, assessmentsRes] =
    await Promise.all([
      supabase.from("feedback_responses").select("*"),
      supabase
        .from("early_access_registrations")
        .select("pilot_preference, professional_role, utm_source"),
      supabase
        .from("analytics_events")
        .select("session_id, event_name, utm_source, metadata"),
      supabase
        .from("assessment_results")
        .select("overall_score, agreement_score, documentation_score, posh_score, compliance_score"),
    ]);

  const feedbacks = feedbackRes.data || [];
  const earlyAccess = earlyAccessRes.data || [];
  const events = eventsRes.data || [];
  const assessments = assessmentsRes.data || [];

  const industryDistribution = tallyField(feedbacks.map((f) => f.industry)).slice(0, 10);
  const companySizeDistribution = tallyField(feedbacks.map((f) => f.business_size));
  const locationDistribution = tallyField(feedbacks.map((f) => f.business_location)).slice(0, 10);
  const topChallenges = tallyArrayField(feedbacks.map((f) => f.biggest_challenges)).slice(0, 10);
  const topRequestedFeatures = tallyArrayField(
    feedbacks.map((f) => f.preferred_features)
  ).slice(0, 10);
  const existingSpend = tallyField(feedbacks.map((f) => f.current_monthly_legal_spend));
  const willingnessToPay = tallyField(feedbacks.map((f) => f.willingness_to_pay_tier));

  const pilotInterestCounts = tallyField([
    ...earlyAccess.map((e) => e.pilot_preference),
    ...feedbacks.map((f) =>
      Array.isArray(f.participation_interests) &&
      f.participation_interests.includes("Pilot testing")
        ? "survey_pilot_opt_in"
        : "survey_no_pilot"
    ),
  ]);

  const acquisitionSources = tallyField([
    ...events
      .filter((ev) => ev.event_name === "page_view")
      .map((ev) => ev.utm_source || "Direct / Organic"),
  ]).slice(0, 8);

  // Survey step funnel & abandonment analysis
  const stepSessions = new Map<number, Set<string>>();
  for (let s = 1; s <= 5; s++) stepSessions.set(s, new Set());
  const completedSurveySessions = new Set<string>();
  const ctaClicks = new Map<string, number>();

  for (const ev of events) {
    if (ev.event_name === "survey_step_view") {
      const stepNum = Number((ev.metadata as Record<string, unknown>)?.step || 0);
      if (stepNum >= 1 && stepNum <= 5) {
        stepSessions.get(stepNum)?.add(ev.session_id);
      }
    } else if (ev.event_name === "survey_completed") {
      completedSurveySessions.add(ev.session_id);
    } else if (ev.event_name === "cta_click") {
      const label = String((ev.metadata as Record<string, unknown>)?.label || "CTA");
      ctaClicks.set(label, (ctaClicks.get(label) || 0) + 1);
    }
  }

  const surveyFunnel = [
    { stage: "Step 1: Business", sessions: stepSessions.get(1)?.size || 0 },
    { stage: "Step 2: Challenges", sessions: stepSessions.get(2)?.size || 0 },
    { stage: "Step 3: Features", sessions: stepSessions.get(3)?.size || 0 },
    { stage: "Step 4: Pricing", sessions: stepSessions.get(4)?.size || 0 },
    { stage: "Step 5: Participation", sessions: stepSessions.get(5)?.size || 0 },
    { stage: "Submitted", sessions: completedSurveySessions.size || feedbacks.length },
  ];

  const avgAssessmentScore =
    assessments.length > 0
      ? Math.round(
          assessments.reduce((acc, a) => acc + (a.overall_score || 0), 0) /
            assessments.length
        )
      : 0;

  return NextResponse.json({
    sampleSize: {
      surveys: feedbacks.length,
      earlyAccess: earlyAccess.length,
      assessments: assessments.length,
      avgAssessmentScore,
    },
    industryDistribution,
    companySizeDistribution,
    locationDistribution,
    topChallenges,
    topRequestedFeatures,
    existingSpend,
    willingnessToPay,
    pilotInterestCounts,
    acquisitionSources,
    surveyFunnel,
    topCtaClicks: Array.from(ctaClicks.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8),
  });
}
