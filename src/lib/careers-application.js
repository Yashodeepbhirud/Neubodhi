export const RESUME_MAX_BYTES = 5 * 1024 * 1024;

export const ALLOWED_RESUME_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];

import { isValidEmail } from "@/lib/email/utils";

export const CELEBRATE_ICON_SRC = "/icons/mingcute-celebrate-fill.svg";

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
  } else if (name.length < 2) {
    errors.fullName = "Please enter at least 2 characters.";
  } else if (name.length > 100) {
    errors.fullName = "Name must be 100 characters or fewer.";
  }

  const emailValue = (email ?? "").trim();
  if (!emailValue) {
    errors.email = "Please enter your email.";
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
    if (years < 0 || years > 50) {
      errors.experience = "Experience must be between 0 and 50 years.";
    }
  }

  const portfolio = (githubPortfolio ?? "").trim();
  if (portfolio && !isValidUrl(portfolio)) {
    errors.githubPortfolio = "Please enter a valid portfolio or profile URL.";
  }

  const ctc = (currentCtc ?? "").trim();
  if (ctc && !/^\d+(\.\d+)?$/.test(ctc)) {
    errors.currentCtc = "CTC must be a number (e.g. 12 or 12.5).";
  }

  resumeError = validateResumeFile(resumeFile);

  return {
    errors,
    resumeError,
    valid: Object.keys(errors).length === 0 && !resumeError,
  };
}
