import { NextResponse } from "next/server";
import { getVerifiedAdminContext } from "@/lib/auth/admin-auth";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function GET(request: Request) {
  const adminCtx = await getVerifiedAdminContext();
  if (!adminCtx) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim() || "";
  const status = searchParams.get("status")?.trim() || "";
  const source = searchParams.get("source")?.trim() || "";
  const pilotOnly = searchParams.get("pilot") === "true";
  const tag = searchParams.get("tag")?.trim() || "";
  const assignedTo = searchParams.get("assignedTo")?.trim() || "";

  let query = supabase
    .from("leads")
    .select(
      `
      *,
      business_profile:business_profiles(industry, business_size, employee_count_band, business_structure, location),
      assigned_admin:admin_accounts(id, display_name, email)
      `
    )
    .order("created_at", { ascending: false })
    .limit(200);

  if (status) query = query.eq("status", status);
  if (source) query = query.eq("primary_source", source);
  if (pilotOnly) query = query.eq("pilot_interested", true);
  if (assignedTo) query = query.eq("assigned_to", assignedTo);
  if (tag) query = query.contains("tags", [tag]);
  if (search) {
    const safePattern = `%${search.replace(/[%_]/g, "")}%`;
    query = query.or(
      `full_name.ilike.${safePattern},email.ilike.${safePattern},company_name.ilike.${safePattern},role_category.ilike.${safePattern}`
    );
  }

  const [leadsRes, adminsRes] = await Promise.all([
    query,
    supabase
      .from("admin_accounts")
      .select("id, display_name, email, role")
      .eq("is_active", true)
      .order("display_name"),
  ]);

  if (leadsRes.error) {
    return NextResponse.json(
      { error: "Failed to load leads." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    leads: leadsRes.data || [],
    admins: adminsRes.data || [],
    currentAdmin: adminCtx.adminAccount,
  });
}
