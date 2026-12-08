import { describe, expect, it, vi, beforeEach } from "vitest";

vi.mock("@/lib/supabase/admin", () => ({
  createAdminSupabaseClient: vi.fn(() => null),
}));

vi.mock("@/lib/auth/admin-auth", () => ({
  getVerifiedAdminContext: vi.fn(async () => null),
  canWriteAdmin: vi.fn(() => false),
}));

import { GET as healthGet } from "@/app/api/health/route";
import { POST as assessmentPost } from "@/app/api/assessment/route";
import { POST as earlyAccessPost } from "@/app/api/early-access/route";
import { GET as adminOverviewGet } from "@/app/api/admin/overview/route";

describe("API Route Handlers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("GET /api/health returns pre-launch stage and integration flags", async () => {
    const res = await healthGet();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe("ok");
    expect(body.stage).toBe("pre-launch-concept-validation");
  });

  it("POST /api/assessment computes transparent score even when DB is unconfigured", async () => {
    const req = new Request("http://localhost:3000/api/assessment", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.1" },
      body: JSON.stringify({
        sessionId: "session-test-1234",
        industry: "SaaS & Technology",
        companySize: "Small Business",
        businessStructure: "Private Limited Company (Pvt Ltd)",
        employeeCountBand: "10–24 employees",
        existingLegalSupport: "ad_hoc_lawyer",
        contractManagement: "email_and_folders",
        poshAwareness: "aware_not_implemented",
        complianceTracking: "spreadsheet_periodic",
        documentationPractice: "mixed_templates_folders",
        deadlineManagement: "calendar_reminders_manual",
        formStartedAt: Date.now() - 4000,
      }),
    });

    const res = await assessmentPost(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.result.overallScore).toBeGreaterThan(0);
    expect(body.result.overallScore).toBeLessThanOrEqual(100);
    expect(body.persisted).toBe(false);
  });

  it("POST /api/early-access rejects honeypot spam submissions", async () => {
    const req = new Request("http://localhost:3000/api/early-access", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.2" },
      body: JSON.stringify({
        fullName: "Bot User",
        email: "bot@example.com",
        professionalRole: "Startup founder",
        areasOfInterest: ["POSH compliance"],
        pilotPreference: "yes_eager",
        communicationConsented: true,
        website: "https://spam-link.example",
        formStartedAt: Date.now() - 5000,
      }),
    });

    const res = await earlyAccessPost(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.code).toBe("SPAM_BLOCKED");
  });

  it("GET /api/admin/overview returns 401 when unauthenticated", async () => {
    const res = await adminOverviewGet();
    expect(res.status).toBe(401);
  });
});
