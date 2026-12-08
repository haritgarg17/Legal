import "server-only";
import { Resend } from "resend";

export interface EmailSendResult {
  sent: boolean;
  configured: boolean;
  id?: string;
  reason?: string;
}

export async function sendTransactionalEmail(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();

  if (!apiKey || !from) {
    return {
      sent: false,
      configured: false,
      reason: "RESEND_API_KEY or EMAIL_FROM not configured",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: params.to,
      subject: params.subject,
      html: params.html,
    });

    if (error) {
      return {
        sent: false,
        configured: true,
        reason: error.message,
      };
    }

    return {
      sent: true,
      configured: true,
      id: data?.id,
    };
  } catch (err) {
    return {
      sent: false,
      configured: true,
      reason: err instanceof Error ? err.message : "Email transport failure",
    };
  }
}
