import {
  buildEmailFooter,
  buildEmailHeader,
  buildEmailLayout,
  TEXT_COLOR,
} from "@/lib/email/layout";
import { escapeHtml } from "@/lib/email/utils";

const SUCCESS_GREEN = "#1F7A3A";

export function buildContactSubmissionEmailHtml({ name, email, subject, message }) {
  return buildEmailLayout({
    pageTitle: "New Contact Form Submission",
    headerHtml: buildEmailHeader({
      title: "New Contact Form Submission",
    }),
    bodyHtml: `
      <div style="font-size:20px;line-height:1.4;font-weight:700;color:${TEXT_COLOR};margin-bottom:16px;">Hello Team,</div>
      <div style="font-size:16px;line-height:1.85;color:${TEXT_COLOR};margin-bottom:24px;max-width:560px;">
        <p style="margin:0 0 12px 0;">${escapeHtml(name)} has submitted the contact form on the Neubodhi website.</p>
        <table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;">
          <tr>
            <td style="padding:6px 0;font-size:16px;font-weight:700;color:${TEXT_COLOR};width:80px;vertical-align:top;">Email:</td>
            <td style="padding:6px 0;font-size:16px;font-weight:700;color:${TEXT_COLOR};vertical-align:top;">${escapeHtml(email)}</td>
          </tr>
          <tr>
            <td style="padding:6px 0;font-size:16px;font-weight:700;color:${TEXT_COLOR};width:80px;vertical-align:top;">Subject:</td>
            <td style="padding:6px 0;font-size:16px;font-weight:700;color:${TEXT_COLOR};vertical-align:top;">${escapeHtml(subject)}</td>
          </tr>
          <tr>
            <td style="padding:6px 0;font-size:16px;font-weight:700;color:${TEXT_COLOR};width:80px;vertical-align:top;">Message:</td>
            <td style="padding:6px 0;font-size:16px;font-weight:700;color:${TEXT_COLOR};vertical-align:top;">${escapeHtml(message)}</td>
          </tr>
        </table>
      </div>
      <div style="margin-top:24px;font-size:15px;line-height:1.85;color:${TEXT_COLOR};">
        Please check the details above and respond to the user at your earliest convenience.
      </div>
    `,
    footerHtml: buildEmailFooter(),
  });
}

export function buildContactSubmissionEmailText({ name, email, subject, message }) {
  return `New Contact Form Submission

Hello Team,

A new user has submitted the contact form on the Neubodhi website.

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

Please check the details above and respond to the user at your earliest convenience.`;
}

export function buildContactAcknowledgementEmailHtml({ name }) {
  return buildEmailLayout({
    pageTitle: "We Received Your Message",
    headerHtml: buildEmailHeader({
      title: "Thank You for Reaching Out",
    }),
    bodyHtml: `
      <div style="text-align:center;margin-bottom:24px;">
        <div style="width:82px;height:82px;border-radius:999px;border:2px solid ${SUCCESS_GREEN};background-color:${SUCCESS_GREEN};color:#FFFFFF;display:inline-block;text-align:center;line-height:78px;font-size:48px;font-weight:700;margin-bottom:18px;">&#10003;</div>
        <div style="font-size:30px;line-height:1.2;font-weight:700;color:${TEXT_COLOR};margin-bottom:12px;">Hello ${escapeHtml(name)},</div>
        <div style="font-size:16px;line-height:1.85;color:${TEXT_COLOR};max-width:520px;margin:0 auto;">
          Thank you for contacting Neubodhi. We have successfully received your message and our team will review it shortly.
        </div>
        <div style="margin-top:18px;font-size:16px;line-height:1.85;color:${TEXT_COLOR};max-width:520px;margin-left:auto;margin-right:auto;">
          We appreciate your interest and will get back to you as soon as possible.
        </div>
      </div>
      <div style="margin-top:28px;text-align:center;font-size:16px;line-height:1.8;color:${TEXT_COLOR};">
        Best Regards
      </div>
      <div style="margin-top:4px;text-align:center;font-size:18px;line-height:1.4;font-weight:700;color:${TEXT_COLOR};">
        Neubodhi Team
      </div>
    `,
    footerHtml: buildEmailFooter(),
  });
}

export function buildContactAcknowledgementEmailText({ name }) {
  return `Hello ${name},

Thank you for contacting Neubodhi. We have successfully received your message and our team will review it shortly.

We appreciate your interest and will get back to you as soon as possible.

Best Regards,
Neubodhi Team`;
}
