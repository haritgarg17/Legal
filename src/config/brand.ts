/**
 * Central Brand & Pre-Launch Identity Configuration
 * ---------------------------------------------------------------------------
 * This file is the single source of truth for the temporary, independent
 * product identity. Change values here or override via environment variables
 * before public deployment.
 *
 * STRICT BRANDING POLICY:
 * - No existing company, founder, developer, agency, or partner references.
 * - Clearly communicates pre-launch concept validation status.
 * - Entity / Data Controller fields remain explicit configurable placeholders
 *   requiring legal verification before public deployment.
 */

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "http://localhost:3000";

export const brandConfig = {
  /** Independent temporary product name (working concept title) */
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "NormaGrid",
  /** Short badge indicating pre-launch status */
  stageLabel: "Pre-Launch Concept Validation",
  /** Working title disclaimer for footer/headers */
  identityNotice:
    "Independent Pre-Launch Product Concept (Temporary Working Identity)",
  tagline:
    process.env.NEXT_PUBLIC_BRAND_TAGLINE ||
    "Unified Legal & Compliance Infrastructure for Growing Indian Businesses",
  shortDescription:
    "An upcoming LegalTech and compliance SaaS platform currently in concept validation and market research for Indian SMEs, startups, and growing businesses.",
  siteUrl,
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.invalid",
  privacyEmail:
    process.env.NEXT_PUBLIC_PRIVACY_EMAIL ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    "privacy@example.invalid",
  /** Configurable placeholders for legal review prior to public launch */
  legalEntityPlaceholder:
    process.env.NEXT_PUBLIC_DATA_CONTROLLER_LABEL ||
    "[Proposed Legal Entity / Data Controller — Configure Prior to Public Deployment]",
  jurisdictionPlaceholder:
    process.env.NEXT_PUBLIC_JURISDICTION_LABEL ||
    "[Jurisdiction & Registered Address — Configure Prior to Public Deployment]",
  draftPolicyNotice:
    "DRAFT FOR PRE-LAUNCH VALIDATION ONLY — Requires formal legal review and completion of data controller details before general public deployment.",
  preLaunchDisclaimer:
    "Pre-Launch Notice: This platform is currently in the concept validation, market research, and proof-of-concept stage. It is not yet commercially operational, does not constitute a law firm or legal practice, and no information, dashboard preview, or readiness score on this site constitutes legal advice or statutory compliance certification.",
  /** Placeholder social URLs — intentionally inert until official launch channels are configured */
  socialLinks: [
    { label: "LinkedIn (Pre-Launch Channel)", href: "#early-access", placeholder: true },
    { label: "X / Updates (Pre-Launch Channel)", href: "#early-access", placeholder: true },
    { label: "Community Forum (Upcoming)", href: "#community", placeholder: true },
  ],
  seoKeywords: [
    "LegalTech for SMEs",
    "Business compliance management",
    "POSH compliance solutions",
    "Agreement management software",
    "Legal documentation for startups",
    "Affordable business legal solutions",
    "SME compliance platform",
    "Indian startup legal compliance",
    "Contract lifecycle management India",
  ],
} as const;
