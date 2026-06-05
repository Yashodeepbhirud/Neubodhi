import {
  buildCareersAckEmailSubject,
  buildCareersAcknowledgementEmailHtml,
  buildCareersAcknowledgementEmailText,
  buildCareersAdminEmailSubject,
  buildCareersSubmissionEmailHtml,
  buildCareersSubmissionEmailText,
} from "@/lib/email/careers-templates";
import { loadLogoAttachment } from "@/lib/email/logo-attachment";
import { getSmtpTransporter } from "@/lib/email/smtp-transporter";

export async function sendCareersEmails({
  senderEmail,
  adminRecipients,
  applicantEmail,
  resumeAttachment,
  applicationFields,
}) {
  const logoAttachment = await loadLogoAttachment();
  const transporter = getSmtpTransporter();
  const { name, position } = applicationFields;

  const adminSubject = buildCareersAdminEmailSubject({ name, position });
  const ackSubject = buildCareersAckEmailSubject({ position });

  const submissionMail = transporter.sendMail({
    from: `"NeuBodhi Careers" <${senderEmail}>`,
    to: adminRecipients,
    replyTo: applicantEmail,
    subject: adminSubject,
    html: buildCareersSubmissionEmailHtml(applicationFields),
    text: buildCareersSubmissionEmailText(applicationFields),
    attachments: [logoAttachment, resumeAttachment],
  });

  const acknowledgementMail = transporter.sendMail({
    from: `"NeuBodhi Team" <${senderEmail}>`,
    to: applicantEmail,
    replyTo: senderEmail,
    subject: ackSubject,
    html: buildCareersAcknowledgementEmailHtml({
      name,
      position,
    }),
    text: buildCareersAcknowledgementEmailText({
      name,
      position,
    }),
    attachments: [logoAttachment],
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
    console.error(`CAREERS EMAIL ERROR (${label}):`, failures);
    throw failures[0].reason;
  }
}
