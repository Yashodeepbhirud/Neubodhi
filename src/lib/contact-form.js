import { isValidEmail } from "@/lib/email/utils";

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

  if (!trimmedName) {
    errors.name = "Please enter your name.";
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email.";
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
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

  if (requireMessage && !trimmedMessage) {
    return false;
  }

  return isValidEmail(trimmedEmail);
}
