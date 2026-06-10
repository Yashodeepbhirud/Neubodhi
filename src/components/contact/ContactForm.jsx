"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import {
  isContactFormComplete,
  sanitizeContactEmail,
  sanitizeContactName,
  validateContactForm,
} from "@/lib/contact-form";

const VARIANT_STYLES = {
  light: {
    input:
      "contact-autofill-light w-full border-0 border-b border-violet-100 bg-transparent p-4 font-body text-base text-zinc-900 placeholder:text-neutral-400 outline-none focus:border-indigo-700",
    inputError: "border-red-500 focus:border-red-500",
    textarea:
      "contact-autofill-light w-full resize-none border-0 border-b border-violet-100 bg-transparent p-4 font-body text-base text-zinc-900 placeholder:text-neutral-400 outline-none focus:border-indigo-700",
    title: "font-display text-3xl font-normal text-zinc-900 lg:text-5xl",
    description: "font-body text-base font-light leading-5 text-neutral-400",
    successTitle: "font-display text-4xl font-normal text-zinc-900 lg:text-5xl",
    successDescription: "font-body text-base font-light leading-5 text-neutral-400",
    button:
      "group relative flex h-16 w-full cursor-pointer items-center justify-between overflow-hidden rounded-2xl px-6 font-body transition-all duration-300 disabled:cursor-not-allowed",
    buttonActive: "bg-[#484AB8]",
    buttonInactive: "bg-[#6F6F6F]",
    buttonLabel: "z-10 font-semibold text-white",
    formGap: "flex flex-col gap-8",
    fieldsGap: "flex flex-col gap-4",
    headerGap: "flex flex-col gap-4",
    surface: "",
    submitError:
      "rounded-lg border border-red-200 bg-red-50 px-3 py-2 font-body text-sm text-red-600",
  },
  dark: {
    input:
      "contact-autofill-dark w-full border-0 border-b border-[#3A3A3A] bg-transparent py-3 font-body text-sm text-white placeholder:text-[#7A7A7A] outline-none focus:border-white",
    inputError: "border-red-500 focus:border-red-500",
    textarea:
      "contact-autofill-dark w-full resize-none border-0 border-b border-[#3A3A3A] bg-transparent py-3 font-body text-sm text-white placeholder:text-[#7A7A7A] outline-none focus:border-white",
    title: "font-display text-3xl font-bold text-white md:text-4xl",
    description: "font-body text-[#CFCFCF]",
    successTitle: "font-display text-4xl font-normal text-white",
    successDescription: "font-body text-base font-light text-neutral-400",
    button:
      "group relative flex h-16 w-full cursor-pointer items-center justify-between overflow-hidden rounded-2xl px-6 font-body transition-all duration-300 disabled:cursor-not-allowed",
    buttonActive: "bg-[#484AB8]",
    buttonInactive: "bg-[#6F6F6F]",
    buttonLabel: "z-10 font-semibold text-white",
    formGap: "space-y-8",
    fieldsGap: "space-y-8",
    headerGap: "space-y-4",
    surface: "bg-[#1B1B1B]",
    submitError:
      "rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 font-body text-sm text-red-400",
  },
};

export default function ContactForm({
  variant = "dark",
  className,
  title,
  description,
  titleClassName,
  descriptionClassName,
  buttonText = "Let's Connect",
  successTitle = "We have successfully received your request!",
  successDescription = "Our team will get back to you shortly.",
  textareaPlaceholder = "Enter Message",
  textareaRows = 3,
  showMessageField = true,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const styles = VARIANT_STYLES[variant] ?? VARIANT_STYLES.dark;
  const isLight = variant === "light";

  const canSubmit = isContactFormComplete({
    name,
    email,
    subject,
    message,
    requireMessage: showMessageField,
  });

  const isButtonEnabled = canSubmit && !loading;

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => setSubmitted(false), 5000);
    return () => clearTimeout(timer);
  }, [submitted]);

  const clearFieldError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateField = (field) => {
    const result = validateContactForm({
      name,
      email,
      subject,
      message,
      requireMessage: showMessageField,
    });

    setErrors((prev) => {
      const next = { ...prev };
      if (result.errors[field]) {
        next[field] = result.errors[field];
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const fieldClass = (field) =>
    clsx(styles.input, errors[field] && styles.inputError);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");

    const result = validateContactForm({
      name,
      email,
      subject,
      message,
      requireMessage: showMessageField,
    });

    setErrors(result.errors);
    if (!result.valid) return;

    try {
      setLoading(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.values),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        if (data.errors && typeof data.errors === "object") {
          setErrors(data.errors);
        }
        setSubmitError(data.error || "Failed to send message. Please try again.");
        return;
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setSubmitError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className={clsx("space-y-4", styles.surface, className)}>
        <div className={styles.successTitle}>{successTitle}</div>
        <p className={styles.successDescription}>{successDescription}</p>
      </div>
    );
  }

  return (
    <div className={clsx("w-full", styles.surface, className)}>
      {(title || description) && (
        <header className={clsx(styles.headerGap, isLight ? "mb-10" : "mb-8")}>
          {title && (
            <h2
              className={clsx(
                styles.title,
                "whitespace-pre-line",
                titleClassName,
              )}
            >
              {title}
            </h2>
          )}
          {description && (
            <p className={clsx(styles.description, descriptionClassName)}>
              {description}
            </p>
          )}
        </header>
      )}

      <form onSubmit={handleSubmit} className={styles.formGap} noValidate>
        <div className={styles.fieldsGap}>
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              disabled={loading}
              placeholder={isLight ? "Your Name*" : "Your Name"}
              value={name}
              onChange={(e) => {
                setName(sanitizeContactName(e.target.value));
                clearFieldError("name");
              }}
              onBlur={() => validateField("name")}
              className={fieldClass("name")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="mt-1.5 font-body text-sm text-red-500"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">
              Your email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              disabled={loading}
              placeholder={isLight ? "Your Email*" : "Your Email"}
              value={email}
              onChange={(e) => {
                setEmail(sanitizeContactEmail(e.target.value));
                clearFieldError("email");
              }}
              onBlur={() => validateField("email")}
              className={fieldClass("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-1.5 font-body text-sm text-red-500"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-subject" className="sr-only">
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              autoComplete="off"
              disabled={loading}
              placeholder={isLight ? "Subject*" : "Subject"}
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                clearFieldError("subject");
              }}
              onBlur={() => validateField("subject")}
              className={fieldClass("subject")}
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            />
            {errors.subject && (
              <p
                id="contact-subject-error"
                role="alert"
                className="mt-1.5 font-body text-sm text-red-500"
              >
                {errors.subject}
              </p>
            )}
          </div>

          {showMessageField && (
            <div>
              <label htmlFor="contact-message" className="sr-only">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                disabled={loading}
                placeholder={isLight ? "Your Message*" : textareaPlaceholder}
                rows={textareaRows}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearFieldError("message");
                }}
                onBlur={() => validateField("message")}
                className={clsx(
                  styles.textarea,
                  errors.message && styles.inputError,
                )}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-1.5 font-body text-sm text-red-500"
                >
                  {errors.message}
                </p>
              )}
            </div>
          )}
        </div>

        {submitError && (
          <p role="alert" className={styles.submitError}>
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={!isButtonEnabled}
          aria-busy={loading}
          className={clsx(
            styles.button,
            loading && "animate-pulse",
            isButtonEnabled ? styles.buttonActive : styles.buttonInactive,
          )}
        >
          <span className={styles.buttonLabel}>
            {loading ? "Sending..." : buttonText}
          </span>
          <span
            className={clsx(
              "absolute right-2 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black transition-all duration-500 ease-in-out",
              loading && "bg-[#E8E8E8]",
              isButtonEnabled &&
                "group-hover:w-[calc(100%-1rem)] group-hover:rounded-2xl",
            )}
          >
            {loading ? (
              <span
                className="inline-block size-6 animate-spin rounded-full border-2 border-[#484AB8] border-t-transparent"
                aria-hidden
              />
            ) : (
              <Image
                src="/icons/back-button.svg"
                alt=""
                width={24}
                height={24}
                className={clsx(isButtonEnabled && "group-hover:-rotate-45")}
              />
            )}
          </span>
        </button>
      </form>
    </div>
  );
}
