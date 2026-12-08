import { NextResponse } from "next/server";
import { calculateAssessmentScore } from "@/lib/assessment-scoring";
import { assessmentSubmissionSchema } from "@/lib/validations/forms";
import { parseAndGuardPublicSubmission } from "@/lib/api/route-helpers";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const guarded = await parseAndGuardPublicSubmission(
    request,
    assessmentSubmissionSchema,
    "assessment",
    15
  );
  if (!guarded.ok) return guarded.response;

  const data = guarded.data;
  const result = calculateAssessmentScore({
    industry: data.industry,
    companySize: data.companySize,
    businessStructure: data.businessStructure,
    employeeCountBand: data.employeeCountBand,
    existingLegalSupport: data.existingLegalSupport,
    contractManagement: data.contractManagement,
    poshAwareness: data.poshAwareness,
    complianceTracking: data.complianceTracking,
    documentationPractice: data.documentationPractice,
    deadlineManagement: data.deadlineManagement,
  });

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({
      result,
      assessmentResultId: null,
      persisted: false,
    });
  }

  try {
    const { data: profile } = await supabase
      .from("business_profiles")
      .insert({
        industry: data.industry,
        business_size: data.companySize,
        employee_count_band: data.employeeCountBand,
        business_structure: data.businessStructure,
      })
      .select("id")
      .single();

    const { data: responseRow, error: responseErr } = await supabase
      .from("assessment_responses")
      .insert({
        session_id: data.sessionId,
        business_profile_id: profile?.id || null,
        industry: data.industry,
        company_size: data.companySize,
        business_structure: data.businessStructure,
        employee_count_band: data.employeeCountBand,
        existing_legal_support: data.existingLegalSupport,
        contract_management_practice: data.contractManagement,
        posh_awareness_status: data.poshAwareness,
        compliance_tracking_practice: data.complianceTracking,
        documentation_practice: data.documentationPractice,
        deadline_management_practice: data.deadlineManagement,
        raw_answers: data,
        utm_source: data.utm_source || null,
        utm_medium: data.utm_medium || null,
        utm_campaign: data.utm_campaign || null,
      })
      .select("id")
      .single();

    if (responseErr || !responseRow) {
      return NextResponse.json({
        result,
        assessmentResultId: null,
        persisted: false,
      });
    }

    const { data: resultRow } = await supabase
      .from("assessment_results")
      .insert({
        assessment_response_id: responseRow.id,
        overall_score: result.overallScore,
        agreement_score: result.agreementScore,
        documentation_score: result.documentationScore,
        posh_score: result.poshScore,
        compliance_score: result.complianceScore,
        readiness_tier: result.readinessTier,
        suggested_improvements: result.suggestedImprovements,
      })
      .select("id")
      .single();

    await supabase.from("analytics_events").insert({
      session_id: data.sessionId,
      event_name: "assessment_completed",
      page_path: "/",
      section: "health-check",
      utm_source: data.utm_source || null,
      utm_medium: data.utm_medium || null,
      utm_campaign: data.utm_campaign || null,
      metadata: {
        overall_score: result.overallScore,
        industry: data.industry,
      },
    });

    return NextResponse.json({
      result,
      assessmentResultId: resultRow?.id || null,
      persisted: Boolean(resultRow?.id),
    });
  } catch {
    return NextResponse.json({
      result,
      assessmentResultId: null,
      persisted: false,
    });
  }
}
