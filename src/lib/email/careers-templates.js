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

export function buildCareersAdminEmailSubject({ name, position }) {
  const safeName = normalizeHeaderValue(name);
  const safePosition = normalizeHeaderValue(position || "General application");
  return `[Neubodhi Careers] ${safePosition} — ${safeName}`;
}

export function buildCareersAckEmailSubject({ position }) {
  const safePosition = normalizeHeaderValue(position || "your application");
  return `[Neubodhi] We received your application: ${safePosition}`;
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

function buildPortfolioCell(githubPortfolio) {
  if (!githubPortfolio) {
    return escapeHtml("—");
  }

  const href = /^https?:\/\//i.test(githubPortfolio)
    ? githubPortfolio
    : `https://${githubPortfolio}`;

  return `<a href="${escapeHtml(href)}" style="color:${BRAND_ACCENT};text-decoration:none;font-weight:500;word-break:break-all;">${escapeHtml(githubPortfolio)}</a>`;
}

function buildCareersDetailsTable({
  name,
  email,
  position,
  experience,
  githubPortfolio,
  currentCtc,
  resumeFileName,
}) {
  const safeEmail = escapeHtml(email);
  const rowDefs = [
    ["Name", escapeHtml(name)],
    [
      "Email",
      `<a href="mailto:${safeEmail}" style="color:${BRAND_ACCENT};text-decoration:none;font-weight:500;word-break:break-all;">${safeEmail}</a>`,
    ],
    ["Position", escapeHtml(position || "Not specified")],
    ["Experience", `${escapeHtml(experience)} years`],
    ["Portfolio", buildPortfolioCell(githubPortfolio)],
  ];

  if (currentCtc) {
    rowDefs.push(["Current CTC", escapeHtml(currentCtc)]);
  }

  rowDefs.push(["Resume", escapeHtml(resumeFileName)]);

  const rows = rowDefs.map(([label, valueHtml], index) =>
    buildFieldRow(label, valueHtml, { isLast: index === rowDefs.length - 1 }),
  );

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:28px 0 0 0;">
      ${rows.join("")}
    </table>
  `;
}

export function buildCareersSubmissionEmailHtml(fields) {
  const submittedAt = formatSubmittedAt();
  const siteUrl = escapeHtml(DEFAULT_SITE_URL);

  const inner = `
    <h1 class="headline" style="font-size:26px;line-height:1.3;font-weight:700;color:${TEXT_COLOR};margin:0 0 12px 0;">
      Hello Team,
    </h1>
    <p class="copy-lead" style="font-size:17px;line-height:1.75;color:${TEXT_COLOR};margin:0 0 12px 0;">
      A new job application was submitted on
      <a href="${siteUrl}/careers" style="color:${BRAND_ACCENT};text-decoration:none;font-weight:600;">Neubodhi Careers</a>.
      The resume is attached. Use <strong>Reply</strong> to contact the applicant.
    </p>
    <p class="copy-muted" style="font-size:14px;line-height:1.6;color:${MUTED_COLOR};margin:0;">
      ${escapeHtml(submittedAt)} (IST)
    </p>
    ${buildCareersDetailsTable(fields)}
    <p class="copy-muted" style="font-size:14px;line-height:1.6;color:${MUTED_COLOR};margin:28px 0 0 0;">
      Please review the application and resume when you can.
    </p>
  `;

  return buildEmailLayout({
    pageTitle: "New Careers Application",
    headerHtml: buildEmailHeader({
      title: "New Job Application",
    }),
    bodyHtml: buildEmailBodyContent(inner),
    footerHtml: buildEmailFooter(DEFAULT_SITE_URL),
  });
}

export function buildCareersSubmissionEmailText(fields) {
  const submittedAt = formatSubmittedAt();
  const {
    name,
    email,
    position,
    experience,
    githubPortfolio,
    currentCtc,
    resumeFileName,
  } = fields;

  return `${buildCareersAdminEmailSubject({ name, position })}

Hello Team,

A new job application was submitted on ${DEFAULT_SITE_URL}/careers.
${submittedAt} (IST)

Name: ${name}
Email: ${email}
Position: ${position || "Not specified"}
Experience: ${experience} years
Portfolio: ${githubPortfolio || "—"}
Current CTC: ${currentCtc || "—"}
Resume file: ${resumeFileName}

The resume is attached to this email.`;
}

export function buildCareersAcknowledgementEmailHtml({
  name,
  position,
}) {
  const roleLabel = escapeHtml(position || "the role you applied for");

  const inner = `
    <h1 class="headline" style="font-size:26px;line-height:1.3;font-weight:700;color:${TEXT_COLOR};margin:0 0 16px 0;">
      Hello ${escapeHtml(name)},
    </h1>
    <p class="copy-lead" style="font-size:17px;line-height:1.75;color:${TEXT_COLOR};margin:0 0 14px 0;">
      Thank you for applying to <strong>Neubodhi</strong>. We have received your application for
      <strong>${roleLabel}</strong> and our team will review it shortly.
    </p>
    <p class="copy-lead" style="font-size:17px;line-height:1.75;color:${TEXT_COLOR};margin:0 0 28px 0;">
      If you are shortlisted, we will contact you by email. You can reply to this message if you need to update your application.
    </p>
    <p style="margin:32px 0 0 0;font-size:15px;line-height:1.6;color:${TEXT_COLOR};">
      Best regards,<br />
      <strong style="font-size:16px;">Neubodhi Team</strong>
    </p>
  `;

  return buildEmailLayout({
    pageTitle: "Application Received",
    headerHtml: buildEmailHeader({
      title: "Application Received",
    }),
    bodyHtml: buildEmailBodyContent(inner),
    footerHtml: buildEmailFooter(DEFAULT_SITE_URL),
  });
}

export function buildCareersAcknowledgementEmailText({ name, position }) {
  return `${buildCareersAckEmailSubject({ position })}

Hello ${name},

Thank you for applying to Neubodhi. We have received your application for ${position || "the role you applied for"} and our team will review it shortly.

If you are shortlisted, we will contact you by email.

Best regards,
Neubodhi Team`;
}
