import { NextResponse } from "next/server";
import { analyticsEventSchema } from "@/lib/validations/forms";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = await checkRateLimit(`analytics:${ip}`, 60, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = analyticsEventSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ ok: true, persisted: false });
  }

  const data = parsed.data;
  await supabase.from("analytics_events").insert({
    session_id: data.sessionId,
    event_name: data.eventName,
    page_path: data.pagePath,
    section: data.section || null,
    utm_source: data.utm_source || null,
    utm_medium: data.utm_medium || null,
    utm_campaign: data.utm_campaign || null,
    referrer: data.referrer || null,
    device_type: data.deviceType || null,
    metadata: data.metadata || {},
  });

  return NextResponse.json({ ok: true, persisted: true });
}
