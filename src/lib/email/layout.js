import { getEmailLogoUrl } from "@/lib/email/logo-url";
import { escapeHtml } from "@/lib/email/utils";

const PAGE_BG = "#F3F3F5";
const CARD_BORDER = "#E2E2E8";
const DIVIDER_COLOR = "#EBEBEF";
const TEXT_COLOR = "#1B1B1B";
const MUTED_COLOR = "#64646E";
const BRAND_ACCENT = "#484AB8";
const HEADER_BG = "#1B1B1B";
const HEADER_LINE = "#D7D7D7";
const FOOTER_BG = "#F7F7F9";
const COPYRIGHT_YEAR = new Date().getFullYear();
const DEFAULT_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://neubodhi.in";

const EMAIL_STYLES = `
  body, table, td, p, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
  table { border-collapse: collapse; mso-table-lspace: 0; mso-table-rspace: 0; }
  img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
  .email-shell { width: 100% !important; max-width: 100% !important; }
  .email-body-cell { padding: 36px 8% 40px 8%; text-align: left; }
  .email-header-cell { padding: 40px 8% 36px 8%; text-align: center; }
  .email-footer-cell { padding: 22px 8% 24px 8%; text-align: center; }
  .copy-lead { font-size: 17px; line-height: 1.75; color: ${TEXT_COLOR}; margin: 0 0 16px 0; }
  .copy-muted { font-size: 14px; line-height: 1.6; color: ${MUTED_COLOR}; margin: 0; }
  .headline { font-size: 26px; line-height: 1.3; font-weight: 700; color: ${TEXT_COLOR}; margin: 0 0 12px 0; }
  @media only screen and (max-width: 620px) {
    .email-body-cell { padding: 28px 20px 32px 20px !important; }
    .email-header-cell { padding: 32px 20px 28px 20px !important; }
    .email-footer-cell { padding: 20px 20px 22px 20px !important; }
    .headline { font-size: 22px !important; }
    .field-label { display: block !important; width: 100% !important; padding-bottom: 4px !important; }
    .field-value { display: block !important; width: 100% !important; padding-bottom: 16px !important; }
  }
`;

function buildLogoImage(width = 148, alt = "NeuBodhi", siteUrl = DEFAULT_SITE_URL) {
  const logoUrl = escapeHtml(getEmailLogoUrl(siteUrl));

  return `
    <img
      src="${logoUrl}"
      width="${width}"
      alt="${escapeHtml(alt)}"
      draggable="false"
      style="display:block;margin:0 auto;width:${width}px;max-width:72%;height:auto;border:0;outline:none;text-decoration:none;"
    />
  `;
}

export function buildEmailLayout({ pageTitle, headerHtml, bodyHtml, footerHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>${escapeHtml(pageTitle)}</title>
    <style type="text/css">${EMAIL_STYLES}</style>
  </head>
  <body style="margin:0;padding:0;width:100%;background-color:${PAGE_BG};font-family:Arial,Helvetica,sans-serif;color:${TEXT_COLOR};">
    <table role="presentation" class="email-shell" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background-color:${PAGE_BG};">
      <tr>
        <td align="center" style="padding:0;">
          <table role="presentation" class="email-shell" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:100%;background-color:#FFFFFF;border-top:1px solid ${CARD_BORDER};border-bottom:1px solid ${CARD_BORDER};">
            <tr>
              <td style="padding:0;">${headerHtml}</td>
            </tr>
            <tr>
              <td class="email-body-cell" style="background-color:#FFFFFF;width:100%;">${bodyHtml}</td>
            </tr>
            <tr>
              <td style="padding:0;">${footerHtml}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildEmailHeader({ title }) {
  const logoHtml = buildLogoImage(148);

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background-color:${HEADER_BG};">
      <tr>
        <td class="email-header-cell" align="center">
          <div style="line-height:0;margin-bottom:16px;">${logoHtml}</div>
          <div style="margin:0 auto 14px;width:64px;height:2px;border-radius:999px;background-color:${HEADER_LINE};"></div>
          <div style="font-size:18px;line-height:1.5;color:#E8E8EC;font-weight:400;">${escapeHtml(title)}</div>
        </td>
      </tr>
    </table>
  `;
}

export function buildEmailFooter(siteUrl = DEFAULT_SITE_URL) {
  const safeUrl = escapeHtml(siteUrl);

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background-color:${FOOTER_BG};border-top:1px solid ${CARD_BORDER};">
      <tr>
        <td class="email-footer-cell" align="center">
          <span style="font-size:12px;line-height:1.7;color:${MUTED_COLOR};">
            &copy; ${COPYRIGHT_YEAR}
            <a href="${safeUrl}" style="color:${BRAND_ACCENT};text-decoration:none;font-weight:600;">NeuBodhi</a>.
            All rights reserved.
          </span>
        </td>
      </tr>
    </table>
  `;
}

/** Full-width body wrapper (no max-width column). */
export function buildEmailBodyContent(innerHtml) {
  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;">
      <tr>
        <td align="left" style="width:100%;font-family:Arial,Helvetica,sans-serif;">
          ${innerHtml}
        </td>
      </tr>
    </table>
  `;
}

export {
  TEXT_COLOR,
  MUTED_COLOR,
  CARD_BORDER,
  FOOTER_BG,
  DIVIDER_COLOR,
  BRAND_ACCENT,
  DEFAULT_SITE_URL,
};
