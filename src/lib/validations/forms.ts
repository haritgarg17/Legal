import { z } from "zod";

const utmFields = {
  utm_source: z.string().max(120).optional().nullable(),
  utm_medium: z.string().max(120).optional().nullable(),
  utm_campaign: z.string().max(160).optional().nullable(),
  referrer: z.string().max(500).optional().nullable(),
};

const spamFields = {
  /** Hidden honeypot field — must stay empty */
  website: z.string().max(200).optional().default(""),
  /** Client render timestamp (ms) for bot speed protection */
  formStartedAt: z.number().optional(),
};

export const assessmentSubmissionSchema = z.object({
  sessionId: z.string().min(6).max(128),
  industry: z.string().min(2).max(120),
  companySize: z.string().min(2).max(120),
  businessStructure: z.string().min(2).max(120),
  employeeCountBand: z.string().min(2).max(80),
  existingLegalSupport: z.enum([
    "dedicated_in_house",
    "external_retainer",
    "ad_hoc_lawyer",
    "ca_cs_only",
    "none_founder_managed",
  ]),
  contractManagement: z.enum([
    "central_clm_with_alerts",
    "shared_drive_structured",
    "email_and_folders",
    "templates_ad_hoc",
    "no_formal_process",
  ]),
  poshAwareness: z.enum([
    "policy_ic_training_active",
    "policy_only_no_training",
    "aware_not_implemented",
    "unsure_threshold_rules",
  ]),
  complianceTracking: z.enum([
    "automated_calendar_owner",
    "spreadsheet_periodic",
    "external_advisor_dependent",
    "reactive_only",
  ]),
  documentationPractice: z.enum([
    "standardised_vetted_vault",
    "mixed_templates_folders",
    "outdated_or_copied",
    "minimal_missing",
  ]),
  deadlineManagement: z.enum([
    "proactive_30_day_alerts",
    "calendar_reminders_manual",
    "last_minute_rushes",
    "missed_or_uncertain",
  ]),
  ...utmFields,
  ...spamFields,
});

export const assessmentEmailSchema = z.object({
  assessmentResultId: z.string().uuid(),
  email: z.string().email("Please enter a valid email address").max(160),
  fullName: z.string().max(120).optional().default(""),
  companyName: z.string().max(160).optional().default(""),
  participateInResearch: z.boolean().default(false),
  consent: z.literal(true, {
    message: "Please confirm communication consent to receive your score.",
  }),
  ...spamFields,
});

export const surveySubmissionSchema = z
  .object({
    sessionId: z.string().max(128).optional(),
    isAnonymous: z.boolean().default(false),
    // Step 1
    companyName: z.string().max(160).optional().default(""),
    designation: z.string().min(2, "Please select or enter your designation").max(120),
    industry: z.string().min(2, "Please select an industry").max(120),
    businessSize: z.string().min(2, "Please select business size").max(120),
    employeeCountBand: z.string().min(2, "Please select employee range").max(80),
    businessLocation: z.string().min(2, "Please provide city/state").max(140),
    businessStructure: z.string().min(2, "Please select business structure").max(120),
    // Step 2
    currentLegalManagement: z.string().min(2, "Please indicate how legal tasks are managed").max(200),
    hasInHouseLegal: z.boolean(),
    worksWithExternalCounsel: z.boolean(),
    legalAssistanceFrequency: z.string().min(2).max(120),
    biggestChallenges: z.array(z.string().max(160)).min(1, "Select at least one challenge"),
    deadlineTrackingDifficulty: z.string().min(2).max(120),
    currentMonthlyLegalSpend: z.string().min(2).max(120),
    // Step 3
    preferredFeatures: z.array(z.string().max(160)).min(1, "Select at least one preferred feature"),
    mostValuableFeature: z.string().min(2, "Select your highest-value feature").max(160),
    // Step 4
    willingnessToPayTier: z.string().min(2, "Please choose a research pricing option").max(120),
    // Step 5
    participationInterests: z.array(z.string().max(120)).default([]),
    fullName: z.string().max(140).optional().default(""),
    email: z
      .string()
      .max(160)
      .optional()
      .default("")
      .refine((v) => !v || z.string().email().safeParse(v).success, {
        message: "Please provide a valid email address",
      }),
    phoneOrWhatsapp: z.string().max(40).optional().default(""),
    additionalSuggestions: z.string().max(2500).optional().default(""),
    communicationConsented: z.boolean().default(false),
    ...utmFields,
    ...spamFields,
  })
  .superRefine((data, ctx) => {
    const hasContact = Boolean(data.email?.trim() || data.phoneOrWhatsapp?.trim());
    if (!data.isAnonymous && hasContact && !data.communicationConsented) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["communicationConsented"],
        message:
          "Please confirm follow-up communication consent or submit anonymously without contact details.",
      });
    }
  });

export const earlyAccessSchema = z.object({
  fullName: z.string().min(2, "Please enter your name").max(140),
  companyName: z.string().max(160).optional().default(""),
  email: z.string().email("Please enter a valid work or personal email").max(160),
  phone: z.string().max(40).optional().default(""),
  professionalRole: z.string().min(2, "Please choose your role").max(120),
  areasOfInterest: z
    .array(z.string().max(140))
    .min(1, "Select at least one area of interest"),
  pilotPreference: z.enum([
    "yes_eager",
    "interested_later",
    "updates_only",
  ]),
  communicationConsented: z.literal(true, {
    message: "Please confirm consent so we can send early-access updates.",
  }),
  ...utmFields,
  ...spamFields,
});

export const collaborationEnquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your name").max(140),
  email: z.string().email("Please enter a valid email address").max(160),
  phone: z.string().max(40).optional().default(""),
  organisationOrPractice: z.string().max(180).optional().default(""),
  participantType: z.string().min(2, "Select your background").max(120),
  enquiryCategory: z.enum([
    "product_feedback",
    "pilot_testing",
    "professional_collaboration",
    "industry_research",
    "feature_suggestions",
    "general_enquiries",
  ]),
  message: z
    .string()
    .min(10, "Please share at least a brief summary (10+ characters)")
    .max(3000),
  communicationConsented: z.literal(true, {
    message: "Please confirm consent to allow a response to your enquiry.",
  }),
  ...utmFields,
  ...spamFields,
});

export const contactEnquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your name").max(140),
  email: z.string().email("Please enter a valid email address").max(160),
  phone: z.string().max(40).optional().default(""),
  companyName: z.string().max(160).optional().default(""),
  enquiryType: z.enum([
    "general_enquiry",
    "collaboration",
    "pilot_testing",
    "feature_suggestion",
    "data_deletion_request",
    "privacy_request",
  ]),
  subject: z.string().min(3, "Please provide a short subject").max(180),
  message: z.string().min(10, "Please add details (at least 10 characters)").max(3000),
  communicationConsented: z.literal(true, {
    message: "Please confirm communication consent so we can respond.",
  }),
  ...utmFields,
  ...spamFields,
});

export const analyticsEventSchema = z.object({
  sessionId: z.string().min(4).max(128),
  eventName: z
    .string()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9_.:-]+$/i),
  pagePath: z.string().max(250).default("/"),
  section: z.string().max(120).optional().nullable(),
  utm_source: z.string().max(120).optional().nullable(),
  utm_medium: z.string().max(120).optional().nullable(),
  utm_campaign: z.string().max(160).optional().nullable(),
  referrer: z.string().max(500).optional().nullable(),
  deviceType: z.string().max(40).optional().nullable(),
  metadata: z.record(z.string(), z.unknown()).optional().default({}),
});

export const adminLeadUpdateSchema = z.object({
  status: z
    .enum([
      "new",
      "contacted",
      "qualified",
      "research_interview_scheduled",
      "pilot_interested",
      "pilot_onboarded",
      "converted",
      "not_interested",
    ])
    .optional(),
  tags: z.array(z.string().min(1).max(40)).max(20).optional(),
  assignedTo: z.string().uuid().nullable().optional(),
  nextFollowUpAt: z.string().datetime().nullable().optional(),
  isQualified: z.boolean().optional(),
  pilotInterested: z.boolean().optional(),
  followUpNote: z.string().max(2000).optional(),
});
