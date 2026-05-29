import {
  buildContactAcknowledgementEmailHtml,
  buildContactAcknowledgementEmailText,
  buildContactSubmissionEmailHtml,
  buildContactSubmissionEmailText,
} from "@/lib/email/contact-templates";
import { loadLogoAttachment } from "@/lib/email/logo-attachment";
import { getSmtpTransporter } from "@/lib/email/smtp-transporter";
import { normalizeHeaderValue } from "@/lib/email/utils";

export async function sendContactEmails({
  senderEmail,
  adminRecipients,
  name,
  email,
  subject,
  message,
}) {
  const logoAttachment = await loadLogoAttachment();
  const transporter = getSmtpTransporter();
  const headerSubject = normalizeHeaderValue(subject);
  const mailAttachments = [logoAttachment];

  const submissionMail = transporter.sendMail({
    from: `"Neubodhi Contact" <${senderEmail}>`,
    to: adminRecipients,
    replyTo: email,
    subject: `New Contact Submission - ${headerSubject}`,
    html: buildContactSubmissionEmailHtml({ name, email, subject, message }),
    text: buildContactSubmissionEmailText({ name, email, subject, message }),
    attachments: mailAttachments,
  });

  const acknowledgementMail = transporter.sendMail({
    from: `"Neubodhi Team" <${senderEmail}>`,
    to: email,
    replyTo: senderEmail,
    subject: "We received your message - Neubodhi",
    html: buildContactAcknowledgementEmailHtml({ name }),
    text: buildContactAcknowledgementEmailText({ name }),
    attachments: mailAttachments,
  });

  const results = await Promise.allSettled([
    submissionMail,
    acknowledgementMail,
  ]);

  if (results[0].status === "rejected") {
    throw results[0].reason;
  }

  if (results[1].status === "rejected") {
    console.error("CONTACT ACK EMAIL ERROR:", results[1].reason);
  }
}
