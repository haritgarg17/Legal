import { NextResponse } from "next/server";
import {
  isSupabaseAdminConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/env";

export async function GET() {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.EMAIL_FROM?.trim()
  );
  const rateLimitMode =
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
      ? "upstash_redis"
      : "in_memory_fallback";

  return NextResponse.json({
    status: "ok",
    stage: "pre-launch-concept-validation",
    integrations: {
      supabasePublic: isSupabaseConfigured(),
      supabaseService: isSupabaseAdminConfigured(),
      transactionalEmail: emailConfigured,
      rateLimiter: rateLimitMode,
    },
  });
}
