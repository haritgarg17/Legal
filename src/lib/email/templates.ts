import { brandConfig } from "@/config/brand";
import type { AssessmentResultOutput } from "@/lib/assessment-scoring";

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function wrapEmailLayout(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:24px;background-color:#020A06;color:#F0FDF4;font-family:Inter,system-ui,-apple-system,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#061510;border:1px solid rgba(110,231,183,0.2);border-radius:16px;padding:32px;">
    <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#6EE7B7;margin-bottom:8px;">
      ${escapeHtml(brandConfig.name)} · ${escapeHtml(brandConfig.stageLabel)}
    </div>
    <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#F0FDF4;">${escapeHtml(title)}</h1>
    <div style="font-size:15px;line-height:1.65;color:#A3BDB3;">
      ${bodyHtml}
    </div>
    <hr style="border:none;border-top:1px solid rgba(110,231,183,0.16);margin:28px 0 18px;" />
    <p style="margin:0 0 8px;font-size:12px;line-height:1.5;color:#A3BDB3;">
      ${escapeHtml(brandConfig.preLaunchDisclaimer)}
    </p>
    <p style="margin:0;font-size:12px;color:#7D9B8F;">
      ${escapeHtml(brandConfig.identityNotice)} · To request deletion of your submitted details, contact ${escapeHtml(brandConfig.privacyEmail)}.
    </p>
  </div>
</body>
</html>`;
}

export function buildEarlyAccessEmail(params: {
  fullName: string;
  professionalRole: string;
  areasOfInterest: string[];
  alreadyRegistered?: boolean;
}) {
  const safeName = escapeHtml(params.fullName || "there");
  const safeRole = escapeHtml(params.professionalRole);
  const interests = params.areasOfInterest.map(escapeHtml).join(", ");
  const subject = params.alreadyRegistered
    ? `${brandConfig.name} — Your Early-Access Preferences Were Updated`
    : `Welcome to the ${brandConfig.name} Early-Access Community`;

  const html = wrapEmailLayout(
    subject,
    `
    <p>Hi ${safeName},</p>
    <p>${
      params.alreadyRegistered
        ? "We received your updated preferences on our pre-launch early-access waiting list."
        : "Thank you for joining the early-access waiting list for our upcoming LegalTech and compliance platform."
    }</p>
    <ul style="padding-left:18px;color:#e2e8f0;">
      <li><strong>Registered role:</strong> ${safeRole}</li>
      <li><strong>Areas of interest:</strong> ${interests || "General updates"}</li>
    </ul>
    <p>As a reminder, this platform is currently in <strong>concept validation and market research</strong>. Early-access registration is completely free and does not create any subscription or billing obligation.</p>
    `
  );

  return { subject, html };
}

export function buildSurveyThankYouEmail(params: { fullName?: string }) {
  const safeName = escapeHtml(params.fullName?.trim() || "Research Participant");
  const subject = `Thank you for shaping ${brandConfig.name}`;
  const html = wrapEmailLayout(
    subject,
    `
    <p>Hi ${safeName},</p>
    <p>Thank you for sharing your real-world business compliance challenges, feature priorities, and budget feedback in our market validation survey.</p>
    <p>Your perspective directly guides what we prioritise in our proof-of-concept and upcoming pilot workflows. If you opted into research discussions or pilot interest, we will only reach out via the contact details you consented to share.</p>
    `
  );
  return { subject, html };
}

export function buildAssessmentSummaryEmail(params: {
  fullName?: string;
  result: AssessmentResultOutput;
}) {
  const safeName = escapeHtml(params.fullName?.trim() || "Business Leader");
  const subject = `Your Indicative Legal Readiness Summary (${params.result.overallScore}/100)`;
  const gaps = params.result.suggestedImprovements
    .map(
      (item) =>
        `<li style="margin-bottom:8px;"><strong>${escapeHtml(item.area)} (${escapeHtml(item.priority)}):</strong> ${escapeHtml(item.title)} — ${escapeHtml(item.rationale)}</li>`
    )
    .join("");

  const html = wrapEmailLayout(
    subject,
    `
    <p>Hi ${safeName},</p>
    <p>Here is a copy of your indicative Business Legal Readiness Assessment summary:</p>
    <div style="background:#0B2119;border:1px solid rgba(110,231,183,0.25);border-radius:12px;padding:16px;margin:16px 0;">
      <p style="margin:0 0 8px;font-size:18px;color:#F0FDF4;"><strong>Overall Indicative Score: ${params.result.overallScore}/100</strong> (${escapeHtml(params.result.readinessTier)})</p>
      <p style="margin:0;font-size:13px;color:#A3BDB3;">
        Agreement Management: ${params.result.agreementScore}/100 ·
        Documentation: ${params.result.documentationScore}/100 ·
        POSH Awareness: ${params.result.poshScore}/100 ·
        Compliance Tracking: ${params.result.complianceScore}/100
      </p>
    </div>
    <p><strong>Suggested Focus Areas:</strong></p>
    <ul style="padding-left:18px;">${gaps}</ul>
    <p style="font-size:13px;color:#94a3b8;"><em>${escapeHtml(params.result.disclaimer)}</em></p>
    `
  );
  return { subject, html };
}

export function buildEnquiryAcknowledgementEmail(params: {
  fullName: string;
  categoryLabel: string;
}) {
  const safeName = escapeHtml(params.fullName);
  const safeCat = escapeHtml(params.categoryLabel);
  const subject = `We received your ${params.categoryLabel} submission`;
  const html = wrapEmailLayout(
    subject,
    `
    <p>Hi ${safeName},</p>
    <p>Thank you for reaching out under <strong>${safeCat}</strong>. Your message has been logged for review by our pre-launch product research team.</p>
    <p>Because the platform is currently in pre-launch concept validation, responses are reviewed selectively as we coordinate research conversations and pilot readiness.</p>
    `
  );
  return { subject, html };
}
