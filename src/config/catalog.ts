export interface ChallengeItem {
  id: string;
  title: string;
  impact: string;
  story: string;
  category: "cost" | "compliance" | "contracts" | "operations";
}

export const BUSINESS_CHALLENGES: ChallengeItem[] = [
  {
    id: "expensive_legal_consultations",
    title: "Expensive legal consultations",
    impact: "Unpredictable hourly billing delays everyday decisions",
    story: "Founders hesitate to ask routine questions when a brief call triggers high retainer or per-hour fees.",
    category: "cost",
  },
  {
    id: "complicated_statutory_compliance",
    title: "Complicated statutory compliance",
    impact: "Fragmented rules across MCA, labour, tax, and state portals",
    story: "Translating changing Indian regulatory circulars into clear operational actions drains leadership bandwidth.",
    category: "compliance",
  },
  {
    id: "missed_compliance_deadlines",
    title: "Missed compliance deadlines",
    impact: "Late fees and avoidable penalties from scattered spreadsheets",
    story: "Critical annual filings, board minutes, and statutory returns slip through the cracks without unified reminders.",
    category: "compliance",
  },
  {
    id: "unorganised_business_agreements",
    title: "Unorganised business agreements",
    impact: "Signed contracts buried across emails, WhatsApp, and local drives",
    story: "Teams struggle to locate executed vendor MSAs, NDAs, or renewal terms when a dispute or audit occurs.",
    category: "contracts",
  },
  {
    id: "unclear_contractual_risks",
    title: "Unclear contractual risks",
    impact: "One-sided indemnity, lock-in, or IP clauses go unnoticed",
    story: "Growing companies sign enterprise or vendor agreements without knowing which clauses create disproportionate exposure.",
    category: "contracts",
  },
  {
    id: "lack_of_dedicated_legal_teams",
    title: "Lack of dedicated legal teams",
    impact: "Founders, HR, and finance carry legal bottlenecks alone",
    story: "Full-time in-house counsel isn't feasible at early or SME scale, leaving operational teams to improvise.",
    category: "operations",
  },
  {
    id: "posh_compliance_difficulties",
    title: "POSH compliance difficulties",
    impact: "Policies, Internal Committee setup, and annual filings stay incomplete",
    story: "Teams crossing employee thresholds often miss mandatory awareness training, IC documentation, or district officer reporting.",
    category: "compliance",
  },
  {
    id: "dependence_on_generic_templates",
    title: "Dependence on generic online templates",
    impact: "Foreign or outdated copy-paste clauses break under Indian law",
    story: "Unvetted templates miss enforceability nuances, stamp duty context, or business-specific protections.",
    category: "contracts",
  },
  {
    id: "fragmented_legal_documentation",
    title: "Fragmented legal documentation",
    impact: "Offer letters, board resolutions, and policies live in silos",
    story: "Investor due diligence or customer security audits become fire drills because records lack structure and version control.",
    category: "operations",
  },
  {
    id: "limited_accessibility_to_support",
    title: "Limited accessibility to professional legal support",
    impact: "Hard to find vetted, responsive domain expertise at SME budgets",
    story: "Businesses outside metro legal hubs or without warm referrals struggle to reach dependable compliance guidance.",
    category: "cost",
  },
];

export interface EcosystemModule {
  id: string;
  title: string;
  tier: "core_concept" | "future_enhancement";
  badge: string;
  summary: string;
  features: string[];
  previewMetric: string;
  previewStatus: string;
  accent: "emerald" | "mint" | "forest";
  colSpan?: string;
}

export const ECOSYSTEM_MODULES: EcosystemModule[] = [
  {
    id: "posh_compliance",
    title: "POSH Compliance",
    tier: "core_concept",
    badge: "Core Concept Module",
    summary:
      "End-to-end workplace safety compliance workflow built around Indian statutory obligations.",
    features: [
      "Customisable POSH policies",
      "Internal Committee documentation",
      "Employee awareness and training",
      "Compliance tracking",
      "Documentation management",
      "Compliance reminders",
    ],
    previewMetric: "IC Charter & Training Log",
    previewStatus: "Illustrative Workflow",
    accent: "emerald",
    colSpan: "lg:col-span-2",
  },
  {
    id: "agreement_management",
    title: "Agreement Management",
    tier: "core_concept",
    badge: "Core Concept Module",
    summary:
      "Structured contract lifecycle control from guided drafting through renewal milestones.",
    features: [
      "Customisable business agreements",
      "Contract drafting assistance",
      "Agreement review",
      "Clause identification",
      "Contract lifecycle management",
      "Expiry and renewal reminders",
    ],
    previewMetric: "Clause & Renewal Tracker",
    previewStatus: "Illustrative Workflow",
    accent: "mint",
    colSpan: "lg:col-span-2",
  },
  {
    id: "legal_documentation",
    title: "Legal Documentation",
    tier: "core_concept",
    badge: "Core Concept Module",
    summary:
      "Consistent, India-focused corporate and employment documentation in one structured vault.",
    features: [
      "Business document templates",
      "Corporate policies",
      "Legal declarations",
      "Board resolutions",
      "Employment documentation",
      "Confidentiality agreements",
      "Centralised document repository",
    ],
    previewMetric: "Unified Corporate Vault",
    previewStatus: "Illustrative Workflow",
    accent: "forest",
    colSpan: "lg:col-span-2",
  },
  {
    id: "compliance_management",
    title: "Compliance Management",
    tier: "core_concept",
    badge: "Core Concept Module",
    summary:
      "Personalised statutory compliance calendars, task ownership, and auditable completion history.",
    features: [
      "Personalised compliance calendar",
      "Compliance obligation tracking",
      "Deadline reminders",
      "Compliance dashboard",
      "Compliance history",
      "Task management",
    ],
    previewMetric: "Obligation Calendar",
    previewStatus: "Illustrative Workflow",
    accent: "emerald",
    colSpan: "lg:col-span-2",
  },
  {
    id: "intelligent_legal_assistant",
    title: "Potential Intelligent Legal Assistant",
    tier: "future_enhancement",
    badge: "Potential Future Enhancement",
    summary:
      "Exploratory AI-assisted workflows designed to clarify plain-language risks without replacing counsel.",
    features: [
      "Contract summarisation",
      "Clause explanations",
      "Legal information assistance",
      "Document analysis",
      "Potential risk identification",
      "Intelligent document search",
    ],
    previewMetric: "Clause Plain-Text Digest",
    previewStatus: "Concept Exploration",
    accent: "mint",
    colSpan: "lg:col-span-3",
  },
  {
    id: "professional_legal_support",
    title: "Potential Professional Legal Support",
    tier: "future_enhancement",
    badge: "Potential Future Enhancement",
    summary:
      "Proposed pathway connecting growing businesses with qualified legal practitioners when human judgement matters.",
    features: [
      "Access to qualified legal professionals",
      "Consultation requests",
      "Document review assistance",
      "Customised legal support",
    ],
    previewMetric: "Structured Review Queue",
    previewStatus: "Concept Exploration",
    accent: "emerald",
    colSpan: "lg:col-span-3",
  },
];

export const ROADMAP_STAGES = [
  {
    step: 1,
    title: "Understanding business challenges",
    status: "completed" as const,
    summary:
      "Mapping operational pain points across SME founders, HR teams, and startup operators in India.",
    detail:
      "Analysing friction around contract reviews, scattered statutory calendars, and workplace compliance obligations.",
  },
  {
    step: 2,
    title: "Market research",
    status: "current" as const,
    summary:
      "Actively evaluating market demand, spending baselines, and readiness gaps across industries.",
    detail:
      "Current Active Phase: Collecting structured evidence via readiness assessments and ecosystem conversations.",
  },
  {
    step: 3,
    title: "Customer feedback",
    status: "current" as const,
    summary:
      "Co-designing feature priorities, pricing models, and workflow UX directly with early respondents.",
    detail:
      "Current Active Phase: Gathering multi-step survey responses and feature value rankings from prospective users.",
  },
  {
    step: 4,
    title: "Concept validation",
    status: "current" as const,
    summary:
      "Stress-testing interactive prototypes and workflow assumptions before committing engineering scope.",
    detail:
      "Current Active Phase: Validating core modules (POSH, Agreements, Documentation, Compliance) with real businesses.",
  },
  {
    step: 5,
    title: "MVP development",
    status: "upcoming" as const,
    summary:
      "Engineering the initial core modules prioritised through customer validation data.",
    detail:
      "Planned Phase: Scoped strictly around validated pain points, security standards, and reliability.",
  },
  {
    step: 6,
    title: "Pilot testing",
    status: "upcoming" as const,
    summary:
      "Controlled hands-on onboarding with selected pilot companies and legal/HR advisors.",
    detail:
      "Planned Phase: Iterative workflow refinement using real-world business feedback before broader access.",
  },
  {
    step: 7,
    title: "Early access",
    status: "upcoming" as const,
    summary:
      "Gradual invitations extended to waitlisted organisations as core capabilities stabilise.",
    detail:
      "Planned Phase: Priority onboarding for early-access waitlist participants and research contributors.",
  },
  {
    step: 8,
    title: "Commercial launch",
    status: "upcoming" as const,
    summary:
      "Full public availability once pilot learnings, compliance safeguards, and pricing tiers are validated.",
    detail:
      "Future Milestone: Timeline remains intentionally unfixed until validation and pilot quality benchmarks are met.",
  },
] as const;

export const VISION_PRINCIPLES = [
  {
    id: "accessibility",
    title: "Accessibility",
    tagline: "Legal infrastructure within reach of every growing team",
    description:
      "Whether a business has 8 employees or 250, structured compliance tools shouldn't be locked behind enterprise software budgets or opaque networks.",
  },
  {
    id: "affordability",
    title: "Affordability",
    tagline: "Predictable technology designed for SME economics",
    description:
      "By automating repetitive documentation, tracking, and readiness workflows, technology can dramatically lower routine compliance overhead.",
  },
  {
    id: "simplicity",
    title: "Simplicity",
    tagline: "Clear workflows instead of dense legal jargon",
    description:
      "Founders, HR managers, and finance leads deserve guided checklists, plain-language clause insights, and calm deadline visibility.",
  },
  {
    id: "trust",
    title: "Trust",
    tagline: "Privacy-first architecture and clear human boundaries",
    description:
      "Software should empower informed operational decisions and complement qualified legal professionals — never overpromise or obscure boundaries.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "What is this platform about?",
    a: "We are developing an integrated LegalTech and compliance management SaaS concept tailored for Indian SMEs, startups, and growing organisations. The envisioned platform brings together agreement workflows, POSH compliance, structured legal documentation, and statutory deadline tracking in a single workspace.",
  },
  {
    q: "Who is this platform designed for?",
    a: "It is being designed primarily for startup founders, SME owners, HR professionals, finance and operations leads, and growing companies in India that need dependable compliance and contract structure without the cost of a full-time in-house legal department.",
  },
  {
    q: "Is the product currently available?",
    a: "No. The platform is currently in the pre-launch concept validation, market research, and proof-of-concept stage. All dashboard interfaces and previews shown on this website are illustrative product concepts created to demonstrate the vision and gather feedback.",
  },
  {
    q: "Why are you collecting feedback?",
    a: "Too many software tools are built in isolation from real business operations. By gathering honest feedback on your challenges, feature priorities, and budget expectations before full development, we ensure the platform solves genuine problems rather than hypothetical ones.",
  },
  {
    q: "Is early-access registration free?",
    a: "Yes. Joining the early-access waiting list is completely free and carries zero obligation, commitment, or paid subscription.",
  },
  {
    q: "How can my business participate in pilot testing?",
    a: "You can indicate pilot interest directly within the Market Validation Survey, the Early Access registration form, or the Community & Collaboration section. When pilot development begins, interested respondents who consented to follow-up will be contacted to evaluate fit.",
  },
  {
    q: "Will the platform replace legal professionals?",
    a: "No. Technology is meant to simplify day-to-day documentation, tracking, reminders, and visibility—not to replace qualified advocates, company secretaries, or compliance professionals. Complex legal judgements and representation always belong with qualified professionals.",
  },
  {
    q: "Will my feedback remain confidential?",
    a: "Yes. Research responses are used strictly for product validation and aggregated market insight. You may even submit the feedback survey anonymously. Please avoid uploading or typing confidential contracts, employee personal records, or sensitive case details into open text boxes.",
  },
  {
    q: "Can legal professionals participate?",
    a: "Yes. Advocates, corporate counsel, company secretaries, compliance consultants, and HR leaders are warmly invited to collaborate via the Community & Collaboration form or Early Access waitlist to help shape workflows and potential advisory pathways.",
  },
  {
    q: "When will the platform launch?",
    a: "We have intentionally not published fixed launch dates yet. Progression from concept validation to MVP development, pilot testing, and commercial launch depends on validation insights and building the core experience reliably.",
  },
  {
    q: "How much will the platform cost?",
    a: "Final pricing has not been set. The pricing tiers shown inside the feedback survey are strictly market research questions intended to understand SME affordability expectations and willingness to pay.",
  },
  {
    q: "Can I suggest additional features?",
    a: "Absolutely. Both the final step of our Market Validation Survey and the Community & Collaboration section include dedicated space for feature suggestions and workflow ideas.",
  },
] as const;

export const INDUSTRIES = [
  "SaaS & Technology",
  "E-commerce & D2C",
  "Manufacturing & Industrial",
  "Professional & Consulting Services",
  "Healthcare & Healthtech",
  "Fintech & Financial Services",
  "EdTech & Education",
  "Logistics & Supply Chain",
  "Retail & Hospitality",
  "Media, Marketing & Agencies",
  "Real Estate & Construction",
  "Other",
] as const;

export const COMPANY_SIZES = [
  "Solo / Pre-revenue",
  "Micro Business",
  "Small Business",
  "Medium Enterprise",
  "Venture-backed Startup",
  "Growth-stage Company",
] as const;

export const EMPLOYEE_BANDS = [
  "1–9 employees",
  "10–24 employees",
  "25–49 employees",
  "50–99 employees",
  "100–249 employees",
  "250+ employees",
] as const;

export const BUSINESS_STRUCTURES = [
  "Private Limited Company (Pvt Ltd)",
  "Limited Liability Partnership (LLP)",
  "One Person Company (OPC)",
  "Partnership Firm",
  "Sole Proprietorship",
  "Section 8 / Non-profit",
  "Unincorporated / Pre-incorporation",
  "Other",
] as const;

export const SURVEY_PREFERRED_FEATURES = [
  "POSH compliance",
  "Contract drafting",
  "Contract review",
  "Agreement management",
  "Compliance reminders",
  "Business documentation",
  "Legal information assistant",
  "Professional legal consultations",
  "Centralised compliance dashboard",
] as const;

export const WILLINGNESS_TO_PAY_OPTIONS = [
  "Below ₹500",
  "₹500–₹999",
  "₹1,000–₹2,499",
  "₹2,500–₹4,999",
  "₹5,000+",
  "Depends on the available features",
  "Not interested in a paid subscription",
] as const;

export const EARLY_ACCESS_ROLES = [
  "Startup founder",
  "SME owner",
  "Entrepreneur",
  "HR professional",
  "Corporate professional",
  "Legal professional",
  "Potential pilot customer",
  "Industry expert",
  "Strategic partner",
  "Other interested individual",
] as const;

export const COLLABORATION_CATEGORIES = [
  { id: "product_feedback", label: "Product feedback" },
  { id: "pilot_testing", label: "Pilot testing" },
  { id: "professional_collaboration", label: "Professional collaboration" },
  { id: "industry_research", label: "Industry research" },
  { id: "feature_suggestions", label: "Feature suggestions" },
  { id: "general_enquiries", label: "General enquiries" },
] as const;

export const LEAD_STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "research_interview_scheduled", label: "Research interview scheduled" },
  { value: "pilot_interested", label: "Pilot interested" },
  { value: "pilot_onboarded", label: "Pilot onboarded" },
  { value: "converted", label: "Converted" },
  { value: "not_interested", label: "Not interested" },
] as const;
