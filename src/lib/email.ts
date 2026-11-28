import nodemailer from "nodemailer";
import type { NewRfqInput } from "./db";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

export async function sendRfqNotificationEmail(
  rfq: NewRfqInput
): Promise<{ sent: boolean; error?: string }> {
  const host = process.env.SMTP_HOST || "mail.greenpowerge.com";
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER || "info@greenpowerge.com";
  const pass = process.env.SMTP_PASS;

  if (!pass) {
    return { sent: false, error: "SMTP_PASS not configured" };
  }

  const recipients =
    process.env.RFQ_NOTIFY_TO ||
    "info@greenpowerge.com,gpg.energy2000@gmail.com";

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #111c18;">
        <div style="background: #071e16; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
          <div style="font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #ddb75e; font-weight: bold;">
            Green Power Export &amp; Trade Desk
          </div>
          <h2 style="margin: 6px 0 0; font-size: 20px;">
            New Quotation Request (${escapeHtml(rfq.referenceId)})
          </h2>
        </div>
        <div style="border: 1px solid #e2e8f0; border-top: none; padding: 24px; border-radius: 0 0 12px 12px; background: #ffffff;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 160px;"><strong>Reference ID</strong></td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(rfq.referenceId)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Commodity / Line</strong></td><td style="padding: 8px 0; font-weight: bold; color: #0c2e22;">${escapeHtml(rfq.commodity)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Volume / Quantity</strong></td><td style="padding: 8px 0;">${escapeHtml(rfq.quantityMt || "To be confirmed")}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Contact Name</strong></td><td style="padding: 8px 0;">${escapeHtml(rfq.contactName)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Company</strong></td><td style="padding: 8px 0;">${escapeHtml(rfq.companyName || "—")}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Buyer Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(rfq.email)}">${escapeHtml(rfq.email)}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px 0;">${escapeHtml(rfq.phone || "—")}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Incoterms</strong></td><td style="padding: 8px 0;">${escapeHtml(rfq.incoterm)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Packaging</strong></td><td style="padding: 8px 0;">${escapeHtml(rfq.packaging)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Destination Port</strong></td><td style="padding: 8px 0;">${escapeHtml(rfq.destinationPort || "—")}</td></tr>
          </table>
          ${
            rfq.notes
              ? `<div style="margin-top: 16px; padding: 14px; background: #fcfbf7; border: 1px solid #ebe4d3; border-radius: 8px;">
                   <div style="font-size: 12px; font-weight: bold; text-transform: uppercase; color: #a67c25; margin-bottom: 6px;">Buyer Notes</div>
                   <div style="font-size: 14px; white-space: pre-wrap;">${escapeHtml(rfq.notes)}</div>
                 </div>`
              : ""
          }
        </div>
      </div>
    `;

    const text = [
      `New RFQ Received: ${rfq.referenceId}`,
      `Commodity: ${rfq.commodity}`,
      `Volume: ${rfq.quantityMt || "To be confirmed"}`,
      `Name: ${rfq.contactName}`,
      `Company: ${rfq.companyName || "-"}`,
      `Email: ${rfq.email}`,
      `Phone: ${rfq.phone || "-"}`,
      `Incoterms: ${rfq.incoterm}`,
      `Packaging: ${rfq.packaging}`,
      `Destination: ${rfq.destinationPort || "-"}`,
      `Notes: ${rfq.notes || "-"}`,
    ].join("\n");

    await transporter.sendMail({
      from: `"Green Power Website" <${user}>`,
      to: recipients,
      replyTo: rfq.email,
      subject: `[RFQ ${rfq.referenceId}] ${rfq.commodity} — ${rfq.contactName}`,
      text,
      html,
    });

    return { sent: true };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to send SMTP email";
    return { sent: false, error: message };
  }
}
