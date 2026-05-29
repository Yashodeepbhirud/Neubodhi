import { LOGO_CID } from "@/lib/email/logo-attachment";
import { escapeHtml } from "@/lib/email/utils";

const PAGE_BG = "#F6F6F4";
const CARD_BORDER = "#D8D8D8";
const TEXT_COLOR = "#1B1B1B";
const MUTED_COLOR = "#6B6B6B";
const HEADER_BG = "#1B1B1B";
const HEADER_BG_2 = "#1B1B1B";
const HEADER_LINE = "#D7D7D7";
const FOOTER_BG = "#F4F4F4";
const COPYRIGHT_YEAR = new Date().getFullYear();

function buildLogoImage(width = 156, alt = "Neubodhi") {
  return `
    <img
      src="cid:${LOGO_CID}"
      width="${width}"
      alt="${escapeHtml(alt)}"
      draggable="false"
      style="display:block;margin:0 auto;width:${width}px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none;pointer-events:none;cursor:default;-webkit-user-drag:none;user-select:none;"
    />
  `;
}

export function buildEmailLayout({ pageTitle, headerHtml, bodyHtml, footerHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(pageTitle)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:${PAGE_BG};font-family:Arial,Helvetica,sans-serif;color:${TEXT_COLOR};">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:0;padding:0;background-color:${PAGE_BG};border-collapse:collapse;">
      <tr>
        <td align="center" style="padding:28px 12px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:separate;border-spacing:0;border:1px solid ${CARD_BORDER};border-radius:24px;overflow:hidden;background-color:#FFFFFF;box-shadow:0 18px 42px rgba(15,23,42,0.08);">
            <tr>
              <td style="padding:0;">${headerHtml}</td>
            </tr>
            <tr>
              <td style="background-color:#FFFFFF;padding:36px 40px 40px 40px;">${bodyHtml}</td>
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
  const logoHtml = buildLogoImage(156);

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;background-color:${HEADER_BG};background-image:linear-gradient(135deg, ${HEADER_BG} 0%, ${HEADER_BG_2} 100%);">
      <tr>
        <td style="padding:44px 34px 40px 34px;text-align:center;">
          <div style="display:inline-block;padding:0;margin-bottom:18px;line-height:0;pointer-events:none;user-select:none;">
            ${logoHtml}
          </div>
          <div style="margin:16px auto 0;width:78px;height:2px;border-radius:999px;background-color:${HEADER_LINE};opacity:0.9;"></div>
          <div style="margin-top:18px;font-size:19px;line-height:1.5;color:#E8E8E8;">${escapeHtml(title)}</div>
        </td>
      </tr>
    </table>
  `;
}

export function buildEmailFooter() {
  return `
    <div style="background-color:${FOOTER_BG};border-top:1px solid ${CARD_BORDER};padding:24px 30px 26px 30px;text-align:center;">
      <div style="margin-top:10px;font-size:12px;line-height:1.7;color:${MUTED_COLOR};">&copy; ${COPYRIGHT_YEAR} Neubodhi. All rights reserved.</div>
    </div>
  `;
}

export { TEXT_COLOR };
