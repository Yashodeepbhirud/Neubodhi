import { isValidEmail } from "@/lib/email/utils";

/** Letters and spaces only; at least one letter. */
export const CONTACT_NAME_PATTERN = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;

export function sanitizeContactName(value) {
  return (value ?? "").replace(/[^A-Za-z\s]/g, "");
}

export function validateContactName(name) {
  const trimmedName = (name ?? "").trim();

  if (!trimmedName) {
    return "Please enter your name.";
  }

  if (!CONTACT_NAME_PATTERN.test(trimmedName)) {
    return "Name can only contain letters and spaces.";
  }

  return null;
}

/** Letters, numbers, and common email symbols only. */
export const CONTACT_EMAIL_ALLOWED_CHARS = /^[a-zA-Z0-9@._+-]*$/;

export const CONTACT_EMAIL_PATTERN =
  /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function sanitizeContactEmail(value) {
  return (value ?? "").replace(/[^a-zA-Z0-9@._+-]/g, "");
}

export function validateContactEmail(email) {
  const trimmedEmail = (email ?? "").trim();

  if (!trimmedEmail) {
    return "Please enter your email.";
  }

  if (!CONTACT_EMAIL_ALLOWED_CHARS.test(trimmedEmail)) {
    return "Email can only contain letters, numbers, and @ . _ + -";
  }

  if (!CONTACT_EMAIL_PATTERN.test(trimmedEmail) || !isValidEmail(trimmedEmail)) {
    return "Please enter a valid email address.";
  }

  return null;
}

export function validateContactForm({
  name,
  email,
  subject,
  message,
  requireMessage = true,
}) {
  const errors = {};
  const trimmedName = (name ?? "").trim();
  const trimmedEmail = (email ?? "").trim();
  const trimmedSubject = (subject ?? "").trim();
  const trimmedMessage = (message ?? "").trim();

  const nameError = validateContactName(trimmedName);
  if (nameError) {
    errors.name = nameError;
  }

  const emailError = validateContactEmail(trimmedEmail);
  if (emailError) {
    errors.email = emailError;
  }

  if (!trimmedSubject) {
    errors.subject = "Please enter a subject.";
  }

  if (requireMessage && !trimmedMessage) {
    errors.message = "Please enter your message.";
  }

  return {
    errors,
    valid: Object.keys(errors).length === 0,
    values: {
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
    },
  };
}

/** True when every required field is non-empty and email looks valid. */
export function isContactFormComplete({
  name,
  email,
  subject,
  message,
  requireMessage = true,
}) {
  const trimmedName = (name ?? "").trim();
  const trimmedEmail = (email ?? "").trim();
  const trimmedSubject = (subject ?? "").trim();
  const trimmedMessage = (message ?? "").trim();

  if (!trimmedName || !trimmedEmail || !trimmedSubject) {
    return false;
  }

  if (validateContactName(trimmedName)) {
    return false;
  }

  if (requireMessage && !trimmedMessage) {
    return false;
  }

  return !validateContactEmail(trimmedEmail);
}
