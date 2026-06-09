export const EMAIL_LOGO_PATH = "/icons/Neubodhi_Logo_white.svg";

export function getEmailLogoUrl(siteUrl) {
  const base = (siteUrl || "https://neubodhi.in").replace(/\/$/, "");
  return `${base}${EMAIL_LOGO_PATH}`;
}
