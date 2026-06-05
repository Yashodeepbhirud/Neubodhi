import {
  BRAND_ACCENT,
  buildEmailBodyContent,
  buildEmailFooter,
  buildEmailHeader,
  buildEmailLayout,
  DEFAULT_SITE_URL,
  DIVIDER_COLOR,
  MUTED_COLOR,
  TEXT_COLOR,
} from "@/lib/email/layout";
import { escapeHtml, normalizeHeaderValue } from "@/lib/email/utils";

/** Internal notification — visible in the team inbox. */
export function buildContactAdminEmailSubject({ name, subject }) {
  const safeName = normalizeHeaderValue(name);
  const safeSubject = normalizeHeaderValue(subject);
  return `[NeuBodhi Contact] ${safeSubject} — ${safeName}`;
}

/** Auto-reply to the person who submitted the form. */
export function buildContactAckEmailSubject({ subject }) {
  const safeSubject = normalizeHeaderValue(subject);
  return `[NeuBodhi] We received your message: ${safeSubject}`;
}

function buildFieldRow(label, valueHtml, { isLast = false } = {}) {
  const border = isLast ? "none" : `1px solid ${DIVIDER_COLOR}`;

  return `
    <tr>
      <td class="field-label" width="112" valign="top" style="width:112px;padding:14px 16px 14px 0;font-size:12px;line-height:1.4;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;color:${MUTED_COLOR};border-bottom:${border};">
        ${escapeHtml(label)}
      </td>
      <td class="field-value" valign="top" style="padding:14px 0;font-size:16px;line-height:1.65;color:${TEXT_COLOR};border-bottom:${border};">
        ${valueHtml}
      </td>
    </tr>
  `;
}

function buildContactDetailsTable({ name, email, message }) {
  const safeEmail = escapeHtml(email);
  const messageHtml = escapeHtml(message).replace(/\n/g, "<br />");

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:28px 0 0 0;">
      ${buildFieldRow("Name", escapeHtml(name))}
      ${buildFieldRow(
        "Email",
        `<a href="mailto:${safeEmail}" style="color:${BRAND_ACCENT};text-decoration:none;font-weight:500;word-break:break-all;">${safeEmail}</a>`,
      )}
      ${buildFieldRow(
        "Message",
        `<span style="white-space:pre-wrap;word-break:break-word;">${messageHtml}</span>`,
        { isLast: true },
      )}
    </table>
  `;
}

function formatSubmittedAt() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
}

export function buildContactSubmissionEmailHtml({
  name,
  email,
  subject: _subject,
  message,
}) {
  const submittedAt = formatSubmittedAt();
  const siteUrl = escapeHtml(DEFAULT_SITE_URL);

  const inner = `
    <h1 class="headline" style="font-size:26px;line-height:1.3;font-weight:700;color:${TEXT_COLOR};margin:0 0 12px 0;">
      Hello Team,
    </h1>
    <p class="copy-lead" style="font-size:17px;line-height:1.75;color:${TEXT_COLOR};margin:0 0 12px 0;">
      Someone submitted the contact form on
      <a href="${siteUrl}" style="color:${BRAND_ACCENT};text-decoration:none;font-weight:600;">NeuBodhi</a>.
      Use <strong>Reply</strong> to respond directly to them.
    </p>
    <p class="copy-muted" style="font-size:14px;line-height:1.6;color:${MUTED_COLOR};margin:0;">
      ${escapeHtml(submittedAt)} (IST)
    </p>
    ${buildContactDetailsTable({ name, email, message })}
    <p class="copy-muted" style="font-size:14px;line-height:1.6;color:${MUTED_COLOR};margin:28px 0 0 0;">
      Please review and respond when you can.
    </p>
  `;

  return buildEmailLayout({
    pageTitle: "New Contact Form Submission",
    headerHtml: buildEmailHeader({
      title: "New Contact Form Submission",
    }),
    bodyHtml: buildEmailBodyContent(inner),
    footerHtml: buildEmailFooter(DEFAULT_SITE_URL),
  });
}

export function buildContactSubmissionEmailText({
  name,
  email,
  subject,
  message,
}) {
  const submittedAt = formatSubmittedAt();

  return `${buildContactAdminEmailSubject({ name, subject })}

Hello Team,

Someone submitted the contact form on ${DEFAULT_SITE_URL}.
${submittedAt} (IST)

Name: ${name}
Email: ${email}

Message:
${message}

---
Please review and respond when you can.`;
}

export function buildContactAcknowledgementEmailHtml({
  name,
  subject: _subject,
  message,
}) {
  const messageHtml = escapeHtml(message).replace(/\n/g, "<br />");

  const inner = `
    <h1 class="headline" style="font-size:26px;line-height:1.3;font-weight:700;color:${TEXT_COLOR};margin:0 0 16px 0;">
      Hello ${escapeHtml(name)},
    </h1>
    <p class="copy-lead" style="font-size:17px;line-height:1.75;color:${TEXT_COLOR};margin:0 0 14px 0;">
      Thank you for contacting <strong>NeuBodhi</strong>. We have received your message and our team will review it shortly.
    </p>
    <p class="copy-lead" style="font-size:17px;line-height:1.75;color:${TEXT_COLOR};margin:0 0 28px 0;">
      We will reply shortly. If your request is urgent, reply to this email.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-top:1px solid ${DIVIDER_COLOR};">
      <tr>
        <td style="padding:22px 0 0 0;font-size:15px;line-height:1.75;color:${TEXT_COLOR};white-space:pre-wrap;word-break:break-word;">
          ${messageHtml}
        </td>
      </tr>
    </table>
    <p style="margin:32px 0 0 0;font-size:15px;line-height:1.6;color:${TEXT_COLOR};">
      Best regards,<br />
      <strong style="font-size:16px;">NeuBodhi Team</strong>
    </p>
  `;

  return buildEmailLayout({
    pageTitle: "We Received Your Message",
    headerHtml: buildEmailHeader({
      title: "Thank You for Reaching Out",
    }),
    bodyHtml: buildEmailBodyContent(inner),
    footerHtml: buildEmailFooter(DEFAULT_SITE_URL),
  });
}

export function buildContactAcknowledgementEmailText({ name, subject, message }) {
  return `${buildContactAckEmailSubject({ subject })}

Hello ${name},

Thank you for contacting NeuBodhi. We have received your message and our team will review it shortly.

We will reply shortly. If your request is urgent, reply to this email.

Your message:
${message}

Best regards,
NeuBodhi Team`;
}
