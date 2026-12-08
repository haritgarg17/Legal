import { NextResponse } from "next/server";
import { canWriteAdmin, getVerifiedAdminContext } from "@/lib/auth/admin-auth";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { adminLeadUpdateSchema } from "@/lib/validations/forms";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const adminCtx = await getVerifiedAdminContext();
  if (!adminCtx) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const [
    leadRes,
    surveysRes,
    earlyAccessRes,
    assessmentsRes,
    collabRes,
    contactRes,
    followUpsRes,
    consentsRes,
    adminsRes,
  ] = await Promise.all([
    supabase
      .from("leads")
      .select(
        `*, business_profile:business_profiles(*), assigned_admin:admin_accounts(id, display_name, email)`
      )
      .eq("id", id)
      .maybeSingle(),
    supabase
      .from("feedback_responses")
      .select("*")
      .eq("lead_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("early_access_registrations")
      .select("*")
      .eq("lead_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("assessment_results")
      .select("*, assessment_response:assessment_responses(*)")
      .eq("lead_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("collaboration_enquiries")
      .select("*")
      .eq("lead_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("contact_enquiries")
      .select("*")
      .eq("lead_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("lead_follow_ups")
      .select("*, author:admin_accounts(display_name, email)")
      .eq("lead_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("communication_consents")
      .select("*")
      .eq("lead_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("admin_accounts")
      .select("id, display_name, email, role")
      .eq("is_active", true),
  ]);

  if (!leadRes.data) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  return NextResponse.json({
    lead: leadRes.data,
    surveys: surveysRes.data || [],
    earlyAccess: earlyAccessRes.data || [],
    assessments: assessmentsRes.data || [],
    collaborations: collabRes.data || [],
    contacts: contactRes.data || [],
    followUps: followUpsRes.data || [],
    consents: consentsRes.data || [],
    admins: adminsRes.data || [],
  });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const adminCtx = await getVerifiedAdminContext();
  if (!adminCtx) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canWriteAdmin(adminCtx.adminAccount.role)) {
    return NextResponse.json(
      { error: "Read-only research role cannot modify CRM leads." },
      { status: 403 }
    );
  }

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = adminLeadUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid update payload", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const { data: existing } = await supabase
    .from("leads")
    .select("id, status")
    .eq("id", id)
    .maybeSingle();

  if (!existing) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  const data = parsed.data;
  const updates: Record<string, unknown> = {};

  if (data.status !== undefined) updates.status = data.status;
  if (data.tags !== undefined) updates.tags = data.tags;
  if (data.assignedTo !== undefined) updates.assigned_to = data.assignedTo;
  if (data.nextFollowUpAt !== undefined)
    updates.next_follow_up_at = data.nextFollowUpAt;
  if (data.isQualified !== undefined) updates.is_qualified = data.isQualified;
  if (data.pilotInterested !== undefined)
    updates.pilot_interested = data.pilotInterested;

  if (Object.keys(updates).length > 0) {
    const { error: updateErr } = await supabase
      .from("leads")
      .update(updates)
      .eq("id", id);

    if (updateErr) {
      return NextResponse.json(
        { error: "Failed to update lead." },
        { status: 500 }
      );
    }
  }

  if (data.followUpNote?.trim() || (data.status && data.status !== existing.status)) {
    await supabase.from("lead_follow_ups").insert({
      lead_id: id,
      admin_account_id: adminCtx.adminAccount.id,
      note:
        data.followUpNote?.trim() ||
        `Status updated from ${existing.status} to ${data.status}`,
      status_from: existing.status,
      status_to: data.status || existing.status,
      follow_up_date: data.nextFollowUpAt || null,
    });
  }

  return NextResponse.json({ ok: true });
}
