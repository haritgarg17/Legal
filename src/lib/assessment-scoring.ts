/**
 * Transparent, Rule-Based Business Legal Readiness Assessment Engine
 * ---------------------------------------------------------------------------
 * Informational diagnostic only — does NOT constitute legal advice,
 * a statutory compliance certification, or a professional legal audit.
 */

export type ExistingLegalSupportOption =
  | "dedicated_in_house"
  | "external_retainer"
  | "ad_hoc_lawyer"
  | "ca_cs_only"
  | "none_founder_managed";

export type ContractManagementOption =
  | "central_clm_with_alerts"
  | "shared_drive_structured"
  | "email_and_folders"
  | "templates_ad_hoc"
  | "no_formal_process";

export type PoshAwarenessOption =
  | "policy_ic_training_active"
  | "policy_only_no_training"
  | "aware_not_implemented"
  | "unsure_threshold_rules";

export type ComplianceTrackingOption =
  | "automated_calendar_owner"
  | "spreadsheet_periodic"
  | "external_advisor_dependent"
  | "reactive_only";

export type DocumentationPracticeOption =
  | "standardised_vetted_vault"
  | "mixed_templates_folders"
  | "outdated_or_copied"
  | "minimal_missing";

export type DeadlineManagementOption =
  | "proactive_30_day_alerts"
  | "calendar_reminders_manual"
  | "last_minute_rushes"
  | "missed_or_uncertain";

export interface AssessmentInput {
  industry: string;
  companySize: string;
  businessStructure: string;
  employeeCountBand: string;
  existingLegalSupport: ExistingLegalSupportOption;
  contractManagement: ContractManagementOption;
  poshAwareness: PoshAwarenessOption;
  complianceTracking: ComplianceTrackingOption;
  documentationPractice: DocumentationPracticeOption;
  deadlineManagement: DeadlineManagementOption;
}

export interface ImprovementRecommendation {
  area: "Agreements" | "Documentation" | "POSH Readiness" | "Compliance Tracking";
  priority: "High" | "Medium" | "Maintain";
  title: string;
  rationale: string;
  pointsImpact: string;
}

export interface AssessmentResultOutput {
  overallScore: number;
  agreementScore: number;
  documentationScore: number;
  poshScore: number;
  complianceScore: number;
  readinessTier:
    | "Structured Foundation"
    | "Developing Framework"
    | "Moderate Exposure"
    | "High Operational Gap";
  scoringBreakdown: {
    dimension: string;
    score: number;
    maxScore: number;
    ruleSummary: string;
  }[];
  suggestedImprovements: ImprovementRecommendation[];
  disclaimer: string;
}

const CONTRACT_SCORE_MAP: Record<ContractManagementOption, number> = {
  central_clm_with_alerts: 82,
  shared_drive_structured: 66,
  email_and_folders: 42,
  templates_ad_hoc: 28,
  no_formal_process: 12,
};

const LEGAL_SUPPORT_BONUS_MAP: Record<ExistingLegalSupportOption, number> = {
  dedicated_in_house: 18,
  external_retainer: 15,
  ca_cs_only: 10,
  ad_hoc_lawyer: 7,
  none_founder_managed: 0,
};

const DOCUMENTATION_SCORE_MAP: Record<DocumentationPracticeOption, number> = {
  standardised_vetted_vault: 86,
  mixed_templates_folders: 54,
  outdated_or_copied: 30,
  minimal_missing: 14,
};

const COMPLIANCE_TRACKING_MAP: Record<ComplianceTrackingOption, number> = {
  automated_calendar_owner: 52,
  spreadsheet_periodic: 36,
  external_advisor_dependent: 32,
  reactive_only: 12,
};

const DEADLINE_MANAGEMENT_MAP: Record<DeadlineManagementOption, number> = {
  proactive_30_day_alerts: 48,
  calendar_reminders_manual: 33,
  last_minute_rushes: 18,
  missed_or_uncertain: 6,
};

export function isTenPlusEmployees(employeeBand: string): boolean {
  return employeeBand !== "1–9 employees";
}

function clamp100(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function calculateAssessmentScore(
  input: AssessmentInput
): AssessmentResultOutput {
  const tenPlus = isTenPlusEmployees(input.employeeCountBand);
  const supportBonus = LEGAL_SUPPORT_BONUS_MAP[input.existingLegalSupport];

  // 1. Agreement Management Preparedness (0-100)
  const agreementScore = clamp100(
    CONTRACT_SCORE_MAP[input.contractManagement] + supportBonus
  );

  // 2. Documentation Preparedness (0-100)
  // Structured entities (Pvt Ltd / LLP) carry slightly stricter statutory record expectations
  const corporateFormalityModifier =
    input.businessStructure.includes("Private Limited") ||
    input.businessStructure.includes("LLP")
      ? 0
      : 4;
  const documentationScore = clamp100(
    DOCUMENTATION_SCORE_MAP[input.documentationPractice] +
      Math.round(supportBonus * 0.6) +
      corporateFormalityModifier
  );

  // 3. POSH Awareness Score (0-100)
  let poshScore = 0;
  switch (input.poshAwareness) {
    case "policy_ic_training_active":
      poshScore = 96;
      break;
    case "policy_only_no_training":
      poshScore = tenPlus ? 52 : 76;
      break;
    case "aware_not_implemented":
      poshScore = tenPlus ? 24 : 46;
      break;
    case "unsure_threshold_rules":
      poshScore = tenPlus ? 10 : 32;
      break;
  }

  // 4. Compliance Management Preparedness (0-100)
  const complianceScore = clamp100(
    COMPLIANCE_TRACKING_MAP[input.complianceTracking] +
      DEADLINE_MANAGEMENT_MAP[input.deadlineManagement]
  );

  // Weighted overall preparedness index (25% each across the 4 operational pillars)
  const overallScore = clamp100(
    agreementScore * 0.25 +
      documentationScore * 0.25 +
      poshScore * 0.25 +
      complianceScore * 0.25
  );

  let readinessTier: AssessmentResultOutput["readinessTier"] =
    "High Operational Gap";
  if (overallScore >= 80) readinessTier = "Structured Foundation";
  else if (overallScore >= 60) readinessTier = "Developing Framework";
  else if (overallScore >= 40) readinessTier = "Moderate Exposure";

  const suggestedImprovements: ImprovementRecommendation[] = [];

  if (agreementScore < 75) {
    suggestedImprovements.push({
      area: "Agreements",
      priority: agreementScore < 45 ? "High" : "Medium",
      title: "Centralise contracts and track renewal & indemnity clauses",
      rationale:
        "Moving agreements out of scattered email threads into a searchable repository with renewal alerts reduces missed lock-in dates and unreviewed commercial risks.",
      pointsImpact: "25% weight in preparedness index",
    });
  } else {
    suggestedImprovements.push({
      area: "Agreements",
      priority: "Maintain",
      title: "Standardise clause playbooks as deal volume scales",
      rationale:
        "Your contract storage has strong fundamentals. Periodic clause-level review checklists help preserve consistency across vendors and customers.",
      pointsImpact: "25% weight in preparedness index",
    });
  }

  if (documentationScore < 75) {
    suggestedImprovements.push({
      area: "Documentation",
      priority: documentationScore < 45 ? "High" : "Medium",
      title: "Replace generic templates with India-aligned corporate & HR records",
      rationale:
        "Unvetted online templates often omit Indian governing-law, IP assignment, and employment protections required during investor diligence or disputes.",
      pointsImpact: "25% weight in preparedness index",
    });
  }

  if (poshScore < 75) {
    suggestedImprovements.push({
      area: "POSH Readiness",
      priority: tenPlus || poshScore < 40 ? "High" : "Medium",
      title: tenPlus
        ? "Formalise POSH policy, Internal Committee records, and annual awareness"
        : "Adopt a foundational workplace anti-harassment policy early",
      rationale: tenPlus
        ? "For organisations with 10 or more employees in India, POSH compliance typically expects an Internal Committee, employee awareness sessions, and annual reporting records."
        : "Even below 10 employees, establishing a clear written policy and reporting channel builds trust and prepares your HR function before headcount scales.",
      pointsImpact: "25% weight in preparedness index",
    });
  }

  if (complianceScore < 75) {
    suggestedImprovements.push({
      area: "Compliance Tracking",
      priority: complianceScore < 45 ? "High" : "Medium",
      title: "Shift from reactive filings to an obligation calendar with early alerts",
      rationale:
        "Assigning clear ownership and 15–30 day advance reminders across ROC, tax, labour, and sector obligations eliminates last-minute penalty risk.",
      pointsImpact: "25% weight in preparedness index",
    });
  }

  return {
    overallScore,
    agreementScore,
    documentationScore,
    poshScore,
    complianceScore,
    readinessTier,
    scoringBreakdown: [
      {
        dimension: "Agreement Management",
        score: agreementScore,
        maxScore: 100,
        ruleSummary:
          "Scored from contract storage/workflow discipline (up to 82 pts) + legal review support posture (up to 18 pts).",
      },
      {
        dimension: "Legal Documentation",
        score: documentationScore,
        maxScore: 100,
        ruleSummary:
          "Scored from template standardisation & repository hygiene (up to 86 pts) + review support & entity posture.",
      },
      {
        dimension: "POSH Awareness & Readiness",
        score: poshScore,
        maxScore: 100,
        ruleSummary: tenPlus
          ? "Weighted for 10+ employee headcount: checks policy, Internal Committee structure, and periodic awareness."
          : "Weighted for <10 employee headcount: assesses early policy adoption and threshold preparedness.",
      },
      {
        dimension: "Compliance & Deadlines",
        score: complianceScore,
        maxScore: 100,
        ruleSummary:
          "Combined score from obligation tracking method (up to 52 pts) + advance deadline alert lead time (up to 48 pts).",
      },
    ],
    suggestedImprovements,
    disclaimer:
      "This indicative score is strictly informational and educational. It does not constitute legal advice, a statutory compliance certification, or a professional legal audit.",
  };
}
