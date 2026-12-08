import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { hashPrivacyValue } from "@/lib/spam-guard";

export interface UpsertLeadInput {
  email?: string | null;
  fullName?: string | null;
  phoneOrWhatsapp?: string | null;
  companyName?: string | null;
  designation?: string | null;
  roleCategory?: string | null;
  primarySource:
    | "survey"
    | "early_access"
    | "assessment"
    | "collaboration"
    | "contact"
    | "pilot";
  businessProfileId?: string | null;
  pilotInterested?: boolean;
  isQualified?: boolean;
  communicationConsented?: boolean;
  tagsToAdd?: string[];
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  referrer?: string | null;
}

export async function upsertLeadRecord(
  supabase: SupabaseClient,
  input: UpsertLeadInput
): Promise<string | null> {
  const normalizedEmail = input.email?.trim().toLowerCase() || null;

  if (normalizedEmail) {
    const { data: existing } = await supabase
      .from("leads")
      .select("id, tags, pilot_interested, is_qualified, communication_consented")
      .ilike("email", normalizedEmail)
      .maybeSingle();

    if (existing) {
      const mergedTags = Array.from(
        new Set([...(existing.tags || []), ...(input.tagsToAdd || [])])
      );

      const updates: Record<string, unknown> = {
        tags: mergedTags,
        pilot_interested:
          Boolean(existing.pilot_interested) || Boolean(input.pilotInterested),
        is_qualified:
          Boolean(existing.is_qualified) || Boolean(input.isQualified),
        communication_consented:
          Boolean(existing.communication_consented) ||
          Boolean(input.communicationConsented),
      };

      if (input.fullName?.trim()) updates.full_name = input.fullName.trim();
      if (input.phoneOrWhatsapp?.trim())
        updates.phone_or_whatsapp = input.phoneOrWhatsapp.trim();
      if (input.companyName?.trim())
        updates.company_name = input.companyName.trim();
      if (input.designation?.trim())
        updates.designation = input.designation.trim();
      if (input.roleCategory?.trim())
        updates.role_category = input.roleCategory.trim();
      if (input.businessProfileId)
        updates.business_profile_id = input.businessProfileId;

      await supabase.from("leads").update(updates).eq("id", existing.id);
      return existing.id as string;
    }
  }

  const initialStatus = input.pilotInterested
    ? "pilot_interested"
    : input.isQualified
      ? "qualified"
      : "new";

  const { data: created, error } = await supabase
    .from("leads")
    .insert({
      business_profile_id: input.businessProfileId || null,
      full_name: input.fullName?.trim() || null,
      email: normalizedEmail,
      phone_or_whatsapp: input.phoneOrWhatsapp?.trim() || null,
      company_name: input.companyName?.trim() || null,
      designation: input.designation?.trim() || null,
      role_category: input.roleCategory?.trim() || null,
      primary_source: input.primarySource,
      status: initialStatus,
      tags: Array.from(new Set(input.tagsToAdd || [])),
      is_qualified: Boolean(input.isQualified),
      pilot_interested: Boolean(input.pilotInterested),
      communication_consented: Boolean(input.communicationConsented),
      utm_source: input.utm_source || null,
      utm_medium: input.utm_medium || null,
      utm_campaign: input.utm_campaign || null,
      referrer: input.referrer || null,
    })
    .select("id")
    .single();

  if (error || !created) {
    return null;
  }

  return created.id as string;
}

export async function recordCommunicationConsent(
  supabase: SupabaseClient,
  params: {
    leadId: string | null;
    email?: string | null;
    consented: boolean;
    consentScope: string;
    sourceForm: string;
    ip: string;
    userAgent?: string | null;
  }
) {
  await supabase.from("communication_consents").insert({
    lead_id: params.leadId,
    email: params.email?.trim().toLowerCase() || null,
    consented: params.consented,
    consent_scope: params.consentScope,
    source_form: params.sourceForm,
    ip_hash: hashPrivacyValue(params.ip),
    user_agent: params.userAgent?.slice(0, 240) || null,
  });
}
