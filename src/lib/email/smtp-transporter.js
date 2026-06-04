import nodemailer from "nodemailer";
import { trimText } from "@/lib/email/utils";

let cachedTransporter = null;
let cachedTransporterKey = "";

export function getSmtpTransporter() {
  const {
    SMTP_HOST = "smtp.gmail.com",
    SMTP_PORT = "587",
    SMTP_USER,
    SMTP_PASS,
  } = process.env;

  const senderEmail = trimText(SMTP_USER);
  const parsedPort = Number.parseInt(SMTP_PORT, 10);
  const smtpPort = Number.isNaN(parsedPort) ? 587 : parsedPort;
  const cacheKey = `${SMTP_HOST}:${smtpPort}:${senderEmail}`;

  if (cachedTransporter && cachedTransporterKey === cacheKey) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: senderEmail,
      pass: SMTP_PASS,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
  });
  cachedTransporterKey = cacheKey;

  return cachedTransporter;
}

/** Verifies SMTP credentials before sending mail. */
export async function verifySmtpConnection() {
  const transporter = getSmtpTransporter();
  await transporter.verify();
}
