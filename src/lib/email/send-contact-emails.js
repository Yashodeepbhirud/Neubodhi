import {
  buildContactAckEmailSubject,
  buildContactAcknowledgementEmailHtml,
  buildContactAcknowledgementEmailText,
  buildContactAdminEmailSubject,
  buildContactSubmissionEmailHtml,
  buildContactSubmissionEmailText,
} from "@/lib/email/contact-templates";
import { loadLogoAttachment } from "@/lib/email/logo-attachment";
import { getSmtpTransporter } from "@/lib/email/smtp-transporter";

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
  const mailAttachments = [logoAttachment];
  const adminSubject = buildContactAdminEmailSubject({ name, subject });
  const ackSubject = buildContactAckEmailSubject({ subject });

  const submissionMail = transporter.sendMail({
    from: `"NeuBodhi Contact" <${senderEmail}>`,
    to: adminRecipients,
    replyTo: email,
    subject: adminSubject,
    html: buildContactSubmissionEmailHtml({ name, email, subject, message }),
    text: buildContactSubmissionEmailText({ name, email, subject, message }),
    attachments: mailAttachments,
  });

  const acknowledgementMail = transporter.sendMail({
    from: `"NeuBodhi Team" <${senderEmail}>`,
    to: email,
    replyTo: senderEmail,
    subject: ackSubject,
    html: buildContactAcknowledgementEmailHtml({
      name,
      subject,
      message,
    }),
    text: buildContactAcknowledgementEmailText({ name, subject, message }),
    attachments: mailAttachments,
  });

  const results = await Promise.allSettled([
    submissionMail,
    acknowledgementMail,
  ]);

  const failures = results
    .map((result, index) =>
      result.status === "rejected"
        ? { index, reason: result.reason }
        : null,
    )
    .filter(Boolean);

  if (failures.length > 0) {
    const label =
      failures.length === 2
        ? "admin notification and acknowledgement"
        : failures[0].index === 0
          ? "admin notification"
          : "acknowledgement";
    console.error(`CONTACT EMAIL ERROR (${label}):`, failures);
    throw failures[0].reason;
  }
}
