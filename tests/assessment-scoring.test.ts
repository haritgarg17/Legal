import { describe, expect, it } from "vitest";
import { calculateAssessmentScore } from "@/lib/assessment-scoring";

describe("Business Legal Readiness Assessment Engine", () => {
  it("computes high scores for well-structured organisations", () => {
    const res = calculateAssessmentScore({
      industry: "SaaS & Technology",
      companySize: "Medium Enterprise",
      businessStructure: "Private Limited Company (Pvt Ltd)",
      employeeCountBand: "50–99 employees",
      existingLegalSupport: "dedicated_in_house",
      contractManagement: "central_clm_with_alerts",
      poshAwareness: "policy_ic_training_active",
      complianceTracking: "automated_calendar_owner",
      documentationPractice: "standardised_vetted_vault",
      deadlineManagement: "proactive_30_day_alerts",
    });

    expect(res.overallScore).toBeGreaterThanOrEqual(95);
    expect(res.agreementScore).toBe(100);
    expect(res.poshScore).toBe(96);
    expect(res.complianceScore).toBe(100);
    expect(res.readinessTier).toBe("Structured Foundation");
    expect(res.disclaimer).toContain("does not constitute legal advice");
  });

  it("penalises 10+ employee organisations lacking POSH implementation", () => {
    const largeTeam = calculateAssessmentScore({
      industry: "Manufacturing & Industrial",
      companySize: "Small Business",
      businessStructure: "Private Limited Company (Pvt Ltd)",
      employeeCountBand: "25–49 employees",
      existingLegalSupport: "ad_hoc_lawyer",
      contractManagement: "email_and_folders",
      poshAwareness: "unsure_threshold_rules",
      complianceTracking: "spreadsheet_periodic",
      documentationPractice: "mixed_templates_folders",
      deadlineManagement: "last_minute_rushes",
    });

    const microTeam = calculateAssessmentScore({
      industry: "Manufacturing & Industrial",
      companySize: "Micro Business",
      businessStructure: "Private Limited Company (Pvt Ltd)",
      employeeCountBand: "1–9 employees",
      existingLegalSupport: "ad_hoc_lawyer",
      contractManagement: "email_and_folders",
      poshAwareness: "unsure_threshold_rules",
      complianceTracking: "spreadsheet_periodic",
      documentationPractice: "mixed_templates_folders",
      deadlineManagement: "last_minute_rushes",
    });

    expect(largeTeam.poshScore).toBe(10);
    expect(microTeam.poshScore).toBe(32);
    expect(largeTeam.suggestedImprovements.some((s) => s.area === "POSH Readiness" && s.priority === "High")).toBe(true);
  });

  it("produces deterministic bounded scores between 0 and 100", () => {
    const low = calculateAssessmentScore({
      industry: "Other",
      companySize: "Micro Business",
      businessStructure: "Sole Proprietorship",
      employeeCountBand: "10–24 employees",
      existingLegalSupport: "none_founder_managed",
      contractManagement: "no_formal_process",
      poshAwareness: "unsure_threshold_rules",
      complianceTracking: "reactive_only",
      documentationPractice: "minimal_missing",
      deadlineManagement: "missed_or_uncertain",
    });

    expect(low.overallScore).toBeGreaterThanOrEqual(0);
    expect(low.overallScore).toBeLessThanOrEqual(25);
    expect(low.readinessTier).toBe("High Operational Gap");
    expect(low.scoringBreakdown).toHaveLength(4);
  });
});
