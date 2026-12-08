import { NextResponse } from "next/server";
import { earlyAccessSchema } from "@/lib/validations/forms";
import {
  parseAndGuardPublicSubmission,
  requireServiceDb,
} from "@/lib/api/route-helpers";
import {
  recordCommunicationConsent,
  upsertLeadRecord,
} from "@/lib/services/lead-service";
import { buildEarlyAccessEmail } from "@/lib/email/templates";
import { sendTransactionalEmail } from "@/lib/email/send";

export async function POST(request: Request) {
  const guarded = await parseAndGuardPublicSubmission(
    request,
    earlyAccessSchema,
    "early-access",
    8
  );
  if (!guarded.ok) return guarded.response;

  const dbCheck = requireServiceDb();
  if (!dbCheck.ok) return dbCheck.response;

  const { supabase } = dbCheck;
  const data = guarded.data;
  const normalizedEmail = data.email.trim().toLowerCase();
  const wantsPilot = data.pilotPreference === "yes_eager";

  const leadId = await upsertLeadRecord(supabase, {
    email: normalizedEmail,
    fullName: data.fullName,
    phoneOrWhatsapp: data.phone || null,
    companyName: data.companyName || null,
    roleCategory: data.professionalRole,
    primarySource: "early_access",
    pilotInterested: wantsPilot,
    isQualified: wantsPilot || data.pilotPreference === "interested_later",
    communicationConsented: data.communicationConsented,
    tagsToAdd: [
      "early_access",
      data.professionalRole.toLowerCase().replace(/\s+/g, "_"),
      ...(wantsPilot ? ["pilot_eager"] : []),
    ],
    utm_source: data.utm_source || null,
    utm_medium: data.utm_medium || null,
    utm_campaign: data.utm_campaign || null,
    referrer: data.referrer || null,
  });

  await recordCommunicationConsent(supabase, {
    leadId,
    email: normalizedEmail,
    consented: data.communicationConsented,
    consentScope: "early_access_and_pilot_updates",
    sourceForm: "early_access_waitlist",
    ip: guarded.ip,
    userAgent: guarded.userAgent,
  });

  const { data: existingWaitlist } = await supabase
    .from("early_access_registrations")
    .select("id")
    .ilike("email", normalizedEmail)
    .maybeSingle();

  let registrationId: string;
  let alreadyRegistered = false;

  if (existingWaitlist) {
    alreadyRegistered = true;
    const { data: updated } = await supabase
      .from("early_access_registrations")
      .update({
        lead_id: leadId,
        full_name: data.fullName.trim(),
        company_name: data.companyName?.trim() || null,
        phone: data.phone?.trim() || null,
        professional_role: data.professionalRole,
        areas_of_interest: data.areasOfInterest,
        pilot_preference: data.pilotPreference,
        communication_consented: data.communicationConsented,
      })
      .eq("id", existingWaitlist.id)
      .select("id")
      .single();
    registrationId = updated?.id || existingWaitlist.id;
  } else {
    const { data: created, error } = await supabase
      .from("early_access_registrations")
      .insert({
        lead_id: leadId,
        full_name: data.fullName.trim(),
        company_name: data.companyName?.trim() || null,
        email: normalizedEmail,
        phone: data.phone?.trim() || null,
        professional_role: data.professionalRole,
        areas_of_interest: data.areasOfInterest,
        pilot_preference: data.pilotPreference,
        communication_consented: data.communicationConsented,
        utm_source: data.utm_source || null,
        utm_medium: data.utm_medium || null,
        utm_campaign: data.utm_campaign || null,
      })
      .select("id")
      .single();

    if (error || !created) {
      return NextResponse.json(
        { error: "Unable to complete registration.", code: "DB_ERROR" },
        { status: 500 }
      );
    }
    registrationId = created.id;
  }

  if (wantsPilot && !alreadyRegistered) {
    await supabase.from("pilot_applications").insert({
      lead_id: leadId,
      source_table: "early_access",
      source_record_id: registrationId,
      full_name: data.fullName.trim(),
      company_name: data.companyName?.trim() || null,
      email: normalizedEmail,
      phone: data.phone?.trim() || null,
      priority_focus: data.areasOfInterest,
      notes: `Role: ${data.professionalRole}`,
    });
  }

  const { subject, html } = buildEarlyAccessEmail({
    fullName: data.fullName,
    professionalRole: data.professionalRole,
    areasOfInterest: data.areasOfInterest,
    alreadyRegistered,
  });

  const emailRes = await sendTransactionalEmail({
    to: normalizedEmail,
    subject,
    html,
  });

  if (emailRes.sent) {
    await supabase
      .from("early_access_registrations")
      .update({
        confirmation_email_sent: true,
        confirmation_sent_at: new Date().toISOString(),
      })
      .eq("id", registrationId);
  }

  return NextResponse.json({
    ok: true,
    alreadyRegistered,
    registrationId,
    emailSent: emailRes.sent,
    emailConfigured: emailRes.configured,
  });
}
