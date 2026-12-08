export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

export const mainNavItems: NavItem[] = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Our Vision", href: "/#vision", sectionId: "vision" },
  { label: "Solutions", href: "/#solutions", sectionId: "solutions" },
  { label: "How It Works", href: "/#how-it-works", sectionId: "how-it-works" },
  { label: "Health Check", href: "/#health-check", sectionId: "health-check" },
  { label: "Share Feedback", href: "/#feedback", sectionId: "feedback" },
  { label: "FAQs", href: "/#faqs", sectionId: "faqs" },
  { label: "Join Early Access", href: "/#early-access", sectionId: "early-access" },
];

export const footerLinks = {
  platform: [
    { label: "Our Vision", href: "/#vision" },
    { label: "Proposed Solutions", href: "/#solutions" },
    { label: "Interactive Preview", href: "/#how-it-works" },
    { label: "Product Roadmap", href: "/#roadmap" },
  ],
  participate: [
    { label: "Readiness Assessment", href: "/#health-check" },
    { label: "Share Feedback", href: "/#feedback" },
    { label: "Early Access", href: "/#early-access" },
    { label: "Collaboration", href: "/#community" },
    { label: "Contact", href: "/contact" },
  ],
  trustAndLegal: [
    { label: "Privacy Policy (Draft)", href: "/privacy" },
    { label: "Terms of Use (Draft)", href: "/terms" },
    { label: "Legal Disclaimer", href: "/disclaimer" },
    { label: "Data Deletion Request", href: "/contact?type=data_deletion_request" },
  ],
} as const;
