import { NextResponse } from "next/server";
import { collaborationEnquirySchema } from "@/lib/validations/forms";
import {
  parseAndGuardPublicSubmission,
  requireServiceDb,
} from "@/lib/api/route-helpers";
import {
  recordCommunicationConsent,
  upsertLeadRecord,
} from "@/lib/services/lead-service";
import { buildEnquiryAcknowledgementEmail } from "@/lib/email/templates";
import { sendTransactionalEmail } from "@/lib/email/send";

const CATEGORY_LABELS: Record<string, string> = {
  product_feedback: "Product Feedback",
  pilot_testing: "Pilot Testing",
  professional_collaboration: "Professional Collaboration",
  industry_research: "Industry Research",
  feature_suggestions: "Feature Suggestions",
  general_enquiries: "General Enquiry",
};

export async function POST(request: Request) {
  const guarded = await parseAndGuardPublicSubmission(
    request,
    collaborationEnquirySchema,
    "collaboration",
    8
  );
  if (!guarded.ok) return guarded.response;

  const dbCheck = requireServiceDb();
  if (!dbCheck.ok) return dbCheck.response;

  const { supabase } = dbCheck;
  const data = guarded.data;
  const isPilot = data.enquiryCategory === "pilot_testing";

  const leadId = await upsertLeadRecord(supabase, {
    email: data.email,
    fullName: data.fullName,
    phoneOrWhatsapp: data.phone || null,
    companyName: data.organisationOrPractice || null,
    roleCategory: data.participantType,
    primarySource: isPilot ? "pilot" : "collaboration",
    pilotInterested: isPilot,
    isQualified:
      isPilot || data.enquiryCategory === "professional_collaboration",
    communicationConsented: data.communicationConsented,
    tagsToAdd: ["community", data.enquiryCategory],
    utm_source: data.utm_source || null,
    utm_medium: data.utm_medium || null,
    utm_campaign: data.utm_campaign || null,
    referrer: data.referrer || null,
  });

  await recordCommunicationConsent(supabase, {
    leadId,
    email: data.email,
    consented: data.communicationConsented,
    consentScope: `collaboration_${data.enquiryCategory}`,
    sourceForm: "community_collaboration",
    ip: guarded.ip,
    userAgent: guarded.userAgent,
  });

  const { data: enquiry, error } = await supabase
    .from("collaboration_enquiries")
    .insert({
      lead_id: leadId,
      full_name: data.fullName.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone?.trim() || null,
      organisation_or_practice: data.organisationOrPractice?.trim() || null,
      participant_type: data.participantType,
      enquiry_category: data.enquiryCategory,
      message: data.message.trim(),
      communication_consented: data.communicationConsented,
      utm_source: data.utm_source || null,
      utm_medium: data.utm_medium || null,
      utm_campaign: data.utm_campaign || null,
    })
    .select("id")
    .single();

  if (error || !enquiry) {
    return NextResponse.json(
      { error: "Could not save your enquiry.", code: "DB_ERROR" },
      { status: 500 }
    );
  }

  if (isPilot) {
    await supabase.from("pilot_applications").insert({
      lead_id: leadId,
      source_table: "collaboration",
      source_record_id: enquiry.id,
      full_name: data.fullName.trim(),
      company_name: data.organisationOrPractice?.trim() || null,
      email: data.email.trim().toLowerCase(),
      phone: data.phone?.trim() || null,
      notes: data.message.trim(),
    });
  }

  const { subject, html } = buildEnquiryAcknowledgementEmail({
    fullName: data.fullName,
    categoryLabel:
      CATEGORY_LABELS[data.enquiryCategory] || "Collaboration Enquiry",
  });

  const emailRes = await sendTransactionalEmail({
    to: data.email.trim(),
    subject,
    html,
  });

  return NextResponse.json({
    ok: true,
    enquiryId: enquiry.id,
    emailSent: emailRes.sent,
  });
}
