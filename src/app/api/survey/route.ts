import { NextResponse } from "next/server";
import { surveySubmissionSchema } from "@/lib/validations/forms";
import {
  parseAndGuardPublicSubmission,
  requireServiceDb,
} from "@/lib/api/route-helpers";
import {
  recordCommunicationConsent,
  upsertLeadRecord,
} from "@/lib/services/lead-service";
import { hashPrivacyValue } from "@/lib/spam-guard";
import { buildSurveyThankYouEmail } from "@/lib/email/templates";
import { sendTransactionalEmail } from "@/lib/email/send";

export async function POST(request: Request) {
  const guarded = await parseAndGuardPublicSubmission(
    request,
    surveySubmissionSchema,
    "survey",
    8
  );
  if (!guarded.ok) return guarded.response;

  const dbCheck = requireServiceDb();
  if (!dbCheck.ok) return dbCheck.response;

  const { supabase } = dbCheck;
  const data = guarded.data;

  // Duplicate guard for rapid double-clicks within 5 minutes
  const fingerprint = hashPrivacyValue(
    `${guarded.ip}:${data.industry}:${data.designation}:${data.willingnessToPayTier}:${data.email || "anon"}`
  );
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60_000).toISOString();
  const { data: recentDuplicate } = await supabase
    .from("feedback_responses")
    .select("id")
    .eq("submission_fingerprint", fingerprint)
    .gte("created_at", fiveMinutesAgo)
    .maybeSingle();

  if (recentDuplicate) {
    return NextResponse.json({
      ok: true,
      duplicate: true,
      feedbackId: recentDuplicate.id,
      emailSent: false,
      message: "Your survey feedback was already recorded.",
    });
  }

  const { data: businessProfile } = await supabase
    .from("business_profiles")
    .insert({
      company_name: data.isAnonymous ? null : data.companyName?.trim() || null,
      industry: data.industry,
      business_size: data.businessSize,
      employee_count_band: data.employeeCountBand,
      business_structure: data.businessStructure,
      location: data.businessLocation,
    })
    .select("id")
    .single();

  const wantsPilot = data.participationInterests.includes("Pilot testing");
  const wantsInterview = data.participationInterests.includes(
    "Customer research interviews"
  );
  const hasContact = Boolean(
    !data.isAnonymous && (data.email?.trim() || data.phoneOrWhatsapp?.trim())
  );

  let leadId: string | null = null;
  if (hasContact) {
    leadId = await upsertLeadRecord(supabase, {
      email: data.email || null,
      fullName: data.fullName || null,
      phoneOrWhatsapp: data.phoneOrWhatsapp || null,
      companyName: data.companyName || null,
      designation: data.designation,
      roleCategory: data.designation,
      primarySource: "survey",
      businessProfileId: businessProfile?.id || null,
      pilotInterested: wantsPilot,
      isQualified:
        wantsPilot ||
        wantsInterview ||
        data.participationInterests.includes("Early access"),
      communicationConsented: data.communicationConsented,
      tagsToAdd: [
        "market_survey",
        ...data.participationInterests.map((i) =>
          i.toLowerCase().replace(/\s+/g, "_")
        ),
      ],
      utm_source: data.utm_source || null,
      utm_medium: data.utm_medium || null,
      utm_campaign: data.utm_campaign || null,
      referrer: data.referrer || null,
    });

    await recordCommunicationConsent(supabase, {
      leadId,
      email: data.email || null,
      consented: data.communicationConsented,
      consentScope: "survey_followup_and_research",
      sourceForm: "market_validation_survey",
      ip: guarded.ip,
      userAgent: guarded.userAgent,
    });
  }

  const { data: feedbackRow, error: insertError } = await supabase
    .from("feedback_responses")
    .insert({
      lead_id: leadId,
      business_profile_id: businessProfile?.id || null,
      session_id: data.sessionId || null,
      is_anonymous: data.isAnonymous,
      company_name: data.isAnonymous ? null : data.companyName?.trim() || null,
      designation: data.designation,
      industry: data.industry,
      business_size: data.businessSize,
      employee_count_band: data.employeeCountBand,
      business_location: data.businessLocation,
      business_structure: data.businessStructure,
      current_legal_management: data.currentLegalManagement,
      has_in_house_legal: data.hasInHouseLegal,
      works_with_external_counsel: data.worksWithExternalCounsel,
      legal_assistance_frequency: data.legalAssistanceFrequency,
      biggest_challenges: data.biggestChallenges,
      deadline_tracking_difficulty: data.deadlineTrackingDifficulty,
      current_monthly_legal_spend: data.currentMonthlyLegalSpend,
      preferred_features: data.preferredFeatures,
      most_valuable_feature: data.mostValuableFeature,
      willingness_to_pay_tier: data.willingnessToPayTier,
      participation_interests: data.participationInterests,
      additional_suggestions: data.additionalSuggestions?.trim() || null,
      communication_consented: data.communicationConsented,
      utm_source: data.utm_source || null,
      utm_medium: data.utm_medium || null,
      utm_campaign: data.utm_campaign || null,
      submission_fingerprint: fingerprint,
    })
    .select("id")
    .single();

  if (insertError || !feedbackRow) {
    return NextResponse.json(
      { error: "Unable to save survey response right now.", code: "DB_ERROR" },
      { status: 500 }
    );
  }

  if (wantsPilot && hasContact) {
    await supabase.from("pilot_applications").insert({
      lead_id: leadId,
      source_table: "survey",
      source_record_id: feedbackRow.id,
      full_name: data.fullName?.trim() || null,
      company_name: data.companyName?.trim() || null,
      email: data.email?.trim().toLowerCase() || null,
      phone: data.phoneOrWhatsapp?.trim() || null,
      industry: data.industry,
      company_size: data.businessSize,
      priority_focus: data.preferredFeatures,
      notes: data.additionalSuggestions?.trim() || null,
    });
  }

  if (data.sessionId) {
    await supabase.from("analytics_events").insert({
      session_id: data.sessionId,
      event_name: "survey_completed",
      page_path: "/",
      section: "feedback",
      utm_source: data.utm_source || null,
      utm_medium: data.utm_medium || null,
      utm_campaign: data.utm_campaign || null,
      metadata: {
        anonymous: data.isAnonymous,
        wtp: data.willingnessToPayTier,
      },
    });
  }

  let emailSent = false;
  if (hasContact && data.email?.trim() && data.communicationConsented) {
    const { subject, html } = buildSurveyThankYouEmail({
      fullName: data.fullName,
    });
    const emailRes = await sendTransactionalEmail({
      to: data.email.trim(),
      subject,
      html,
    });
    emailSent = emailRes.sent;
  }

  return NextResponse.json({
    ok: true,
    duplicate: false,
    feedbackId: feedbackRow.id,
    emailSent,
  });
}
