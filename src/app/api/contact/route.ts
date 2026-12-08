import { NextResponse } from "next/server";
import { contactEnquirySchema } from "@/lib/validations/forms";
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

const ENQUIRY_TYPE_LABELS: Record<string, string> = {
  general_enquiry: "General Enquiry",
  collaboration: "Collaboration",
  pilot_testing: "Pilot Testing",
  feature_suggestion: "Feature Suggestion",
  data_deletion_request: "Data Deletion Request",
  privacy_request: "Privacy Request",
};

export async function POST(request: Request) {
  const guarded = await parseAndGuardPublicSubmission(
    request,
    contactEnquirySchema,
    "contact",
    8
  );
  if (!guarded.ok) return guarded.response;

  const dbCheck = requireServiceDb();
  if (!dbCheck.ok) return dbCheck.response;

  const { supabase } = dbCheck;
  const data = guarded.data;
  const normalizedEmail = data.email.trim().toLowerCase();

  const leadId = await upsertLeadRecord(supabase, {
    email: normalizedEmail,
    fullName: data.fullName,
    phoneOrWhatsapp: data.phone || null,
    companyName: data.companyName || null,
    primarySource: data.enquiryType === "pilot_testing" ? "pilot" : "contact",
    pilotInterested: data.enquiryType === "pilot_testing",
    communicationConsented: data.communicationConsented,
    tagsToAdd: ["contact_page", data.enquiryType],
    utm_source: data.utm_source || null,
    utm_medium: data.utm_medium || null,
    utm_campaign: data.utm_campaign || null,
    referrer: data.referrer || null,
  });

  if (data.enquiryType === "data_deletion_request" && leadId) {
    await supabase
      .from("leads")
      .update({ deletion_requested_at: new Date().toISOString() })
      .eq("id", leadId);
  }

  await recordCommunicationConsent(supabase, {
    leadId,
    email: normalizedEmail,
    consented: data.communicationConsented,
    consentScope: `contact_${data.enquiryType}`,
    sourceForm: "contact_page",
    ip: guarded.ip,
    userAgent: guarded.userAgent,
  });

  const { data: created, error } = await supabase
    .from("contact_enquiries")
    .insert({
      lead_id: leadId,
      full_name: data.fullName.trim(),
      email: normalizedEmail,
      phone: data.phone?.trim() || null,
      company_name: data.companyName?.trim() || null,
      enquiry_type: data.enquiryType,
      subject: data.subject.trim(),
      message: data.message.trim(),
      communication_consented: data.communicationConsented,
    })
    .select("id")
    .single();

  if (error || !created) {
    return NextResponse.json(
      { error: "Unable to log contact enquiry.", code: "DB_ERROR" },
      { status: 500 }
    );
  }

  const { subject, html } = buildEnquiryAcknowledgementEmail({
    fullName: data.fullName,
    categoryLabel: ENQUIRY_TYPE_LABELS[data.enquiryType] || "Contact Request",
  });

  const emailRes = await sendTransactionalEmail({
    to: normalizedEmail,
    subject,
    html,
  });

  return NextResponse.json({
    ok: true,
    enquiryId: created.id,
    emailSent: emailRes.sent,
  });
}
