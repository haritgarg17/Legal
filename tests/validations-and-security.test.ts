import { describe, expect, it } from "vitest";
import {
  earlyAccessSchema,
  surveySubmissionSchema,
} from "@/lib/validations/forms";
import { evaluateSpamSignal } from "@/lib/spam-guard";
import { checkRateLimit } from "@/lib/rate-limit";
import { sanitizeCsvCell } from "@/lib/utils";

describe("Validation Schemas, Security & Anti-Spam", () => {
  it("allows anonymous survey submission without contact details", () => {
    const parsed = surveySubmissionSchema.safeParse({
      isAnonymous: true,
      designation: "Founder / Co-founder",
      industry: "SaaS & Technology",
      businessSize: "Small Business",
      employeeCountBand: "10–24 employees",
      businessLocation: "Bengaluru",
      businessStructure: "Private Limited Company (Pvt Ltd)",
      currentLegalManagement: "Founder managed",
      hasInHouseLegal: false,
      worksWithExternalCounsel: true,
      legalAssistanceFrequency: "Monthly",
      biggestChallenges: ["Expensive legal consultations"],
      deadlineTrackingDifficulty: "Occasionally",
      currentMonthlyLegalSpend: "₹5,000–₹15,000",
      preferredFeatures: ["POSH compliance"],
      mostValuableFeature: "POSH compliance",
      willingnessToPayTier: "₹1,000–₹2,499",
      participationInterests: [],
      communicationConsented: false,
    });

    expect(parsed.success).toBe(true);
  });

  it("requires explicit consent when email is provided in non-anonymous survey", () => {
    const parsed = surveySubmissionSchema.safeParse({
      isAnonymous: false,
      email: "founder@example.com",
      designation: "Founder / Co-founder",
      industry: "SaaS & Technology",
      businessSize: "Small Business",
      employeeCountBand: "10–24 employees",
      businessLocation: "Mumbai",
      businessStructure: "Private Limited Company (Pvt Ltd)",
      currentLegalManagement: "Founder managed",
      hasInHouseLegal: false,
      worksWithExternalCounsel: false,
      legalAssistanceFrequency: "Quarterly",
      biggestChallenges: ["Missed compliance deadlines"],
      deadlineTrackingDifficulty: "Frequently",
      currentMonthlyLegalSpend: "Under ₹2,000",
      preferredFeatures: ["Compliance reminders"],
      mostValuableFeature: "Compliance reminders",
      willingnessToPayTier: "₹500–₹999",
      communicationConsented: false,
    });

    expect(parsed.success).toBe(false);
  });

  it("enforces consent on early access registration", () => {
    const failed = earlyAccessSchema.safeParse({
      fullName: "Aarav Test",
      email: "aarav@example.com",
      professionalRole: "Startup founder",
      areasOfInterest: ["POSH compliance"],
      pilotPreference: "yes_eager",
      communicationConsented: false,
    });
    expect(failed.success).toBe(false);
  });

  it("detects honeypot and superhuman submission speeds", () => {
    expect(
      evaluateSpamSignal({ website: "http://spam.invalid", formStartedAt: 1000 })
        .isSpam
    ).toBe(true);
    expect(
      evaluateSpamSignal({ website: "", formStartedAt: Date.now() - 100 })
        .isSpam
    ).toBe(true);
    expect(
      evaluateSpamSignal({ website: "", formStartedAt: Date.now() - 5000 })
        .isSpam
    ).toBe(false);
  });

  it("rate limits excessive requests in memory fallback", async () => {
    const key = `test-bucket-${Date.now()}`;
    const r1 = await checkRateLimit(key, 2, 60_000);
    const r2 = await checkRateLimit(key, 2, 60_000);
    const r3 = await checkRateLimit(key, 2, 60_000);
    expect(r1.allowed).toBe(true);
    expect(r2.allowed).toBe(true);
    expect(r3.allowed).toBe(false);
  });

  it("neutralizes spreadsheet formula injection in CSV export", () => {
    expect(sanitizeCsvCell("=CMD|'/C calc'!A0")).toBe(`"'=CMD|'/C calc'!A0"`);
    expect(sanitizeCsvCell("+SUM(1,2)")).toBe(`"'+SUM(1,2)"`);
    expect(sanitizeCsvCell("Normal Business")).toBe(`"Normal Business"`);
  });
});
