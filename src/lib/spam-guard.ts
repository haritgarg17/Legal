import { createHash } from "node:crypto";

export interface SpamCheckInput {
  website?: string;
  formStartedAt?: number;
}

export function evaluateSpamSignal(input: SpamCheckInput): {
  isSpam: boolean;
  reason?: string;
} {
  // 1. Honeypot trap triggered
  if (input.website && input.website.trim().length > 0) {
    return { isSpam: true, reason: "honeypot_filled" };
  }

  // 2. Superhuman instant submission (< 900ms after mounting)
  if (
    typeof input.formStartedAt === "number" &&
    input.formStartedAt > 0 &&
    Date.now() - input.formStartedAt < 900
  ) {
    return { isSpam: true, reason: "submitted_too_fast" };
  }

  return { isSpam: false };
}

export function hashPrivacyValue(value: string): string {
  const salt =
    process.env.PRIVACY_HASH_SALT || "default-dev-privacy-salt-change-me";
  return createHash("sha256").update(`${salt}:${value}`).digest("hex").slice(0, 24);
}
