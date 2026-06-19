import { Resend } from "resend";

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(opts: SendEmailOptions): Promise<void> {
  if (!process.env.RESEND_API_KEY) {
    console.warn("[email] RESEND_API_KEY not set — skipping email to", opts.to);
    return;
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = `${process.env.FROM_NAME ?? "Hasanpur Connect"} <${process.env.FROM_EMAIL ?? "onboarding@resend.dev"}>`;
  try {
    const result = await resend.emails.send({
      from,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
    });
    if (result.error) {
      console.error("[email] Resend error sending to", opts.to, "—", JSON.stringify(result.error));
    } else {
      console.log("[email] Sent to", opts.to, "id:", result.data?.id);
    }
  } catch (err) {
    console.error("[email] Exception sending to", opts.to, "—", err);
  }
}
