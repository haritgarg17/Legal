import { NextResponse } from "next/server";
import type { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { evaluateSpamSignal } from "@/lib/spam-guard";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { SupabaseClient } from "@supabase/supabase-js";

export type GuardedParseSuccess<T> = {
  ok: true;
  data: T;
  ip: string;
  userAgent: string | null;
};

export type GuardedParseFailure = {
  ok: false;
  response: NextResponse;
};

export async function parseAndGuardPublicSubmission<T extends { website?: string; formStartedAt?: number }>(
  request: Request,
  schema: z.ZodType<T>,
  rateLimitBucket: string,
  maxPerMinute = 10
): Promise<GuardedParseSuccess<T> | GuardedParseFailure> {
  const ip = getClientIp(request);
  const rl = await checkRateLimit(`${rateLimitBucket}:${ip}`, maxPerMinute, 60_000);

  if (!rl.allowed) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "Too many submissions in a short window. Please wait a moment and try again.",
          code: "RATE_LIMITED",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(Math.max(1, Math.ceil((rl.resetAt - Date.now()) / 1000))),
          },
        }
      ),
    };
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Invalid JSON request body.", code: "INVALID_JSON" },
        { status: 400 }
      ),
    };
  }

  const parsed = schema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "Validation failed. Please review the highlighted fields.",
          code: "VALIDATION_ERROR",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      ),
    };
  }

  const spam = evaluateSpamSignal({
    website: parsed.data.website,
    formStartedAt: parsed.data.formStartedAt,
  });

  if (spam.isSpam) {
    // Return silent generic success for honeypot hits or 400 for ultra-fast bot submissions
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "Submission could not be verified. Please try again naturally.",
          code: "SPAM_BLOCKED",
        },
        { status: 400 }
      ),
    };
  }

  return {
    ok: true,
    data: parsed.data,
    ip,
    userAgent: request.headers.get("user-agent"),
  };
}

export function requireServiceDb():
  | { ok: true; supabase: SupabaseClient }
  | { ok: false; response: NextResponse } {
  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error:
            "Database integration is not yet configured. Please set Supabase environment variables to persist submissions.",
          code: "DB_NOT_CONFIGURED",
        },
        { status: 503 }
      ),
    };
  }
  return { ok: true, supabase };
}
