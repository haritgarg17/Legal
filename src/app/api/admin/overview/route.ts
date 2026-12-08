import { NextResponse } from "next/server";
import { getVerifiedAdminContext } from "@/lib/auth/admin-auth";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function GET() {
  const adminCtx = await getVerifiedAdminContext();
  if (!adminCtx) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const [
    pageViewSessionsRes,
    surveyCountRes,
    earlyAccessCountRes,
    pilotCountRes,
    qualifiedLeadsCountRes,
    collabCountRes,
    contactCountRes,
    assessmentCountRes,
    recentLeadsRes,
  ] = await Promise.all([
    supabase
      .from("analytics_events")
      .select("session_id")
      .eq("event_name", "page_view"),
    supabase
      .from("feedback_responses")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("early_access_registrations")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("pilot_applications")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("leads")
      .select("*", { count: "exact", head: true })
      .eq("is_qualified", true),
    supabase
      .from("collaboration_enquiries")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("contact_enquiries")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("assessment_results")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("leads")
      .select(
        "id, full_name, email, company_name, primary_source, status, pilot_interested, is_qualified, created_at"
      )
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const uniqueVisitors = new Set(
    (pageViewSessionsRes.data || []).map((row) => row.session_id)
  ).size;

  const surveyResponses = surveyCountRes.count || 0;
  const earlyAccessRegistrations = earlyAccessCountRes.count || 0;
  const pilotCustomers = pilotCountRes.count || 0;
  const qualifiedLeads = qualifiedLeadsCountRes.count || 0;
  const professionalEnquiries =
    (collabCountRes.count || 0) + (contactCountRes.count || 0);
  const assessmentCompletions = assessmentCountRes.count || 0;

  const totalActions =
    surveyResponses + earlyAccessRegistrations + assessmentCompletions;
  const overallConversionRate =
    uniqueVisitors > 0
      ? Number(((totalActions / uniqueVisitors) * 100).toFixed(1))
      : 0;
  const earlyAccessConversionRate =
    uniqueVisitors > 0
      ? Number(((earlyAccessRegistrations / uniqueVisitors) * 100).toFixed(1))
      : 0;
  const surveyConversionRate =
    uniqueVisitors > 0
      ? Number(((surveyResponses / uniqueVisitors) * 100).toFixed(1))
      : 0;

  return NextResponse.json({
    metrics: {
      totalVisitors: uniqueVisitors,
      surveyResponses,
      earlyAccessRegistrations,
      pilotCustomers,
      qualifiedLeads,
      professionalEnquiries,
      assessmentCompletions,
      overallConversionRate,
      earlyAccessConversionRate,
      surveyConversionRate,
    },
    recentLeads: recentLeadsRes.data || [],
  });
}
