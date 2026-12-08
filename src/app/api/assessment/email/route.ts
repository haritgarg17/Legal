import { NextResponse } from "next/server";
import { assessmentEmailSchema } from "@/lib/validations/forms";
import {
  parseAndGuardPublicSubmission,
  requireServiceDb,
} from "@/lib/api/route-helpers";
import {
  recordCommunicationConsent,
  upsertLeadRecord,
} from "@/lib/services/lead-service";
import { buildAssessmentSummaryEmail } from "@/lib/email/templates";
import { sendTransactionalEmail } from "@/lib/email/send";
import type { AssessmentResultOutput } from "@/lib/assessment-scoring";

export async function POST(request: Request) {
  const guarded = await parseAndGuardPublicSubmission(
    request,
    assessmentEmailSchema,
    "assessment-email",
    8
  );
  if (!guarded.ok) return guarded.response;

  const dbCheck = requireServiceDb();
  if (!dbCheck.ok) return dbCheck.response;

  const { supabase } = dbCheck;
  const data = guarded.data;

  const { data: resultRow, error: fetchError } = await supabase
    .from("assessment_results")
    .select("*")
    .eq("id", data.assessmentResultId)
    .maybeSingle();

  if (fetchError || !resultRow) {
    return NextResponse.json(
      { error: "Assessment record not found.", code: "NOT_FOUND" },
      { status: 404 }
    );
  }

  const leadId = await upsertLeadRecord(supabase, {
    email: data.email,
    fullName: data.fullName || null,
    companyName: data.companyName || null,
    primarySource: "assessment",
    isQualified: data.participateInResearch,
    communicationConsented: data.consent,
    tagsToAdd: [
      "readiness_assessment",
      ...(data.participateInResearch ? ["research_opt_in"] : []),
    ],
  });

  await recordCommunicationConsent(supabase, {
    leadId,
    email: data.email,
    consented: data.consent,
    consentScope: data.participateInResearch
      ? "assessment_summary_and_research_followup"
      : "assessment_summary_delivery",
    sourceForm: "assessment_email",
    ip: guarded.ip,
    userAgent: guarded.userAgent,
  });

  const reconstructedResult: AssessmentResultOutput = {
    overallScore: resultRow.overall_score,
    agreementScore: resultRow.agreement_score,
    documentationScore: resultRow.documentation_score,
    poshScore: resultRow.posh_score,
    complianceScore: resultRow.compliance_score,
    readinessTier: resultRow.readiness_tier,
    scoringBreakdown: [],
    suggestedImprovements: resultRow.suggested_improvements || [],
    disclaimer:
      "This indicative score is strictly informational and educational. It does not constitute legal advice, a statutory compliance certification, or a professional legal audit.",
  };

  const { subject, html } = buildAssessmentSummaryEmail({
    fullName: data.fullName,
    result: reconstructedResult,
  });

  const emailResult = await sendTransactionalEmail({
    to: data.email,
    subject,
    html,
  });

  await supabase
    .from("assessment_results")
    .update({
      lead_id: leadId,
      email_delivery_requested: true,
      requested_email: data.email.trim().toLowerCase(),
      email_sent_at: emailResult.sent ? new Date().toISOString() : null,
    })
    .eq("id", data.assessmentResultId);

  return NextResponse.json({
    ok: true,
    emailSent: emailResult.sent,
    emailConfigured: emailResult.configured,
  });
}
