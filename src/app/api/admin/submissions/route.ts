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
  const type = searchParams.get("type") || "surveys";

  switch (type) {
    case "surveys": {
      const { data } = await supabase
        .from("feedback_responses")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);
      return NextResponse.json({ items: data || [] });
    }
    case "early_access": {
      const { data } = await supabase
        .from("early_access_registrations")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(150);
      return NextResponse.json({ items: data || [] });
    }
    case "assessments": {
      const { data } = await supabase
        .from("assessment_results")
        .select("*, assessment_response:assessment_responses(*)")
        .order("created_at", { ascending: false })
        .limit(100);
      return NextResponse.json({ items: data || [] });
    }
    case "collaborations": {
      const { data } = await supabase
        .from("collaboration_enquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);
      return NextResponse.json({ items: data || [] });
    }
    case "contacts": {
      const { data } = await supabase
        .from("contact_enquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);
      return NextResponse.json({ items: data || [] });
    }
    default:
      return NextResponse.json({ error: "Invalid submission type" }, { status: 400 });
  }
}
