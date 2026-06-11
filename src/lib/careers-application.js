export const RESUME_MAX_BYTES = 5 * 1024 * 1024;

export const ALLOWED_RESUME_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];

import { isValidEmail } from "@/lib/email/utils";

export const CELEBRATE_ICON_SRC = "/icons/mingcute-celebrate-fill.svg";

/** Letters and single spaces between words (e.g. "Mary Jane"). */
export const FULL_NAME_PATTERN = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

export const MAX_FULL_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 100;
export const MAX_PORTFOLIO_URL_LENGTH = 2048;
export const MAX_EXPERIENCE_YEARS = 50;
export const MAX_CTC_VALUE = 999_999_999;

export function sanitizeFullNameInput(value) {
  return String(value ?? "").replace(/[^a-zA-Z\s]/g, "");
}

export function sanitizeNumericInput(value) {
  const digitsAndDot = String(value ?? "").replace(/[^\d.]/g, "");
  const [whole, ...fraction] = digitsAndDot.split(".");
  if (fraction.length === 0) return whole;
  return `${whole}.${fraction.join("")}`;
}

export function sanitizeEmailInput(value) {
  return String(value ?? "")
    .replace(/\s/g, "")
    .slice(0, MAX_EMAIL_LENGTH);
}

export function isValidFullName(value) {
  const name = (value ?? "").trim();
  if (name.length < 2 || name.length > MAX_FULL_NAME_LENGTH) return false;
  return FULL_NAME_PATTERN.test(name);
}

export function isValidUrl(value) {
  try {
    const url = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    const parsed = new URL(url);
    return Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function getResumeExtension(fileName) {
  const lower = fileName.toLowerCase();
  const index = lower.lastIndexOf(".");
  return index === -1 ? "" : lower.slice(index);
}

export function validateResumeFile(file) {
  if (!file) {
    return "Please upload your resume.";
  }

  const extension = getResumeExtension(file.name);
  if (!ALLOWED_RESUME_EXTENSIONS.includes(extension)) {
    return "Resume must be a PDF, DOC, or DOCX file.";
  }

  if (file.type && !ALLOWED_RESUME_MIME_TYPES.includes(file.type)) {
    return "Resume must be a PDF, DOC, or DOCX file.";
  }

  if (file.size === 0) {
    return "The selected file is empty.";
  }

  if (file.size > RESUME_MAX_BYTES) {
    return "Resume must be 5 MB or smaller.";
  }

  return "";
}

export function validateCareersApplication({
  fullName,
  email,
  experience,
  githubPortfolio,
  currentCtc,
  resumeFile,
}) {
  const errors = {};
  let resumeError = "";

  const name = (fullName ?? "").trim();
  if (!name) {
    errors.fullName = "Please enter your full name.";
  } else if (!isValidFullName(name)) {
    errors.fullName =
      "Name can only contain letters and spaces (e.g. John Doe).";
  }

  const emailValue = sanitizeEmailInput(email).trim();
  if (!emailValue) {
    errors.email = "Please enter your email.";
  } else if (emailValue.length > MAX_EMAIL_LENGTH) {
    errors.email = "Email must be 100 characters or fewer.";
  } else if (!isValidEmail(emailValue)) {
    errors.email = "Please enter a valid email address.";
  }

  const exp = (experience ?? "").trim();
  if (!exp) {
    errors.experience =
      "Please enter your total experience (e.g., 1.5 year).";
  } else if (!/^\d+(\.\d+)?$/.test(exp)) {
    errors.experience = "Experience must be a number (e.g., 1 or 1.5).";
  } else {
    const years = Number.parseFloat(exp);
    if (years < 0 || years > MAX_EXPERIENCE_YEARS) {
      errors.experience = `Experience must be between 0 and ${MAX_EXPERIENCE_YEARS} years.`;
    }
  }

  const portfolio = (githubPortfolio ?? "").trim();
  if (portfolio) {
    if (portfolio.length > MAX_PORTFOLIO_URL_LENGTH) {
      errors.githubPortfolio = "URL must be 2048 characters or fewer.";
    } else if (!isValidUrl(portfolio)) {
      errors.githubPortfolio =
        "Please enter a valid portfolio or profile URL.";
    }
  }

  const ctc = (currentCtc ?? "").trim();
  if (ctc) {
    if (!/^\d+(\.\d+)?$/.test(ctc)) {
      errors.currentCtc = "CTC must be a number (e.g. 12 or 12.5).";
    } else {
      const amount = Number.parseFloat(ctc);
      if (amount <= 0 || amount > MAX_CTC_VALUE) {
        errors.currentCtc = "Please enter a valid CTC amount.";
      }
    }
  }

  resumeError = validateResumeFile(resumeFile);

  return {
    errors,
    resumeError,
    valid: Object.keys(errors).length === 0 && !resumeError,
  };
}

/** Single-field error for inline validation (reuses full application rules). */
export function validateCareersField(field, values) {
  const result = validateCareersApplication(values);
  if (field === "resume") return result.resumeError;
  return result.errors[field] ?? "";
}
