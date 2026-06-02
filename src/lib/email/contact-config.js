import { trimText } from "@/lib/email/utils";

export function getContactMailConfig() {
  const { SMTP_USER, SMTP_PASS, RECEIVER_EMAIL, HR_EMAIL, OWNER_EMAIL } =
    process.env;

  const senderEmail = trimText(SMTP_USER);
  const adminRecipients = Array.from(
    new Set(
      [RECEIVER_EMAIL, HR_EMAIL, OWNER_EMAIL].map(trimText).filter(Boolean)
    )
  );

  if (!senderEmail || !SMTP_PASS || adminRecipients.length === 0) {
    return {
      ok: false,
      error:
        "Server configuration error: set SMTP_USER, SMTP_PASS, and at least one admin recipient (RECEIVER_EMAIL, HR_EMAIL, or OWNER_EMAIL).",
    };
  }

  return {
    ok: true,
    senderEmail,
    adminRecipients,
  };
}
