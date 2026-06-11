"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUp } from "@/components/ui/icons";
import {
  MAX_EMAIL_LENGTH,
  sanitizeEmailInput,
  sanitizeFullNameInput,
  sanitizeNumericInput,
  validateCareersApplication,
  validateCareersField,
  validateResumeFile,
} from "@/lib/careers-application";

const FORM_FIELDS = [
  "fullName",
  "email",
  "experience",
  "githubPortfolio",
  "currentCtc",
  "resume",
];

const FIELD_SANITIZERS = {
  fullName: sanitizeFullNameInput,
  email: sanitizeEmailInput,
  experience: sanitizeNumericInput,
  currentCtc: sanitizeNumericInput,
};

const INITIAL_FORM = {
  fullName: "",
  email: "",
  experience: "",
  githubPortfolio: "",
  currentCtc: "",
};

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function CareerJobDetail({ job }) {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [resumeError, setResumeError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const getFormSnapshot = (overrides = {}) => ({
    fullName: overrides.fullName ?? form.fullName,
    email: overrides.email ?? form.email,
    experience: overrides.experience ?? form.experience,
    githubPortfolio: overrides.githubPortfolio ?? form.githubPortfolio,
    currentCtc: overrides.currentCtc ?? form.currentCtc,
    resumeFile: overrides.resumeFile !== undefined ? overrides.resumeFile : file,
  });

  const setFieldError = (field, message) => {
    if (field === "resume") {
      setResumeError(message);
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const validateField = (field, snapshot = getFormSnapshot()) => {
    const message = validateCareersField(field, snapshot);
    setFieldError(field, message);
    return !message;
  };

  const touchField = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleFieldBlur = (field) => {
    touchField(field);
    validateField(field);
  };

  const updateField = (field, value) => {
    const sanitize = FIELD_SANITIZERS[field];
    const nextValue = sanitize ? sanitize(value) : value;
    const nextForm = { ...form, [field]: nextValue };
    setForm(nextForm);
    if (touched[field]) {
      validateField(field, getFormSnapshot({ [field]: nextValue }));
    }
  };

  const validateApplication = () => {
    setTouched(
      Object.fromEntries(FORM_FIELDS.map((field) => [field, true])),
    );

    const result = validateCareersApplication(getFormSnapshot());
    setErrors(result.errors);
    setResumeError(result.resumeError);
    return result.valid;
  };

  const handleResumeChange = (event) => {
    const selected = event.target.files?.[0] ?? null;
    setSubmitError("");

    if (!selected) {
      setFile(null);
      if (touched.resume) {
        setResumeError(validateResumeFile(null));
      } else {
        setResumeError("");
      }
      return;
    }

    const error = validateResumeFile(selected);
    if (error) {
      setFile(null);
      setResumeError(error);
      touchField("resume");
      event.target.value = "";
      return;
    }

    setFile(selected);
    setResumeError("");
    touchField("resume");
  };

  const handleResumeBlur = () => {
    touchField("resume");
    validateField("resume");
  };

  const submitResume = async (event) => {
    event.preventDefault();
    setSubmitError("");

    if (!validateApplication()) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("fullName", form.fullName.trim());
      formData.append("email", form.email.trim());
      formData.append("experience", form.experience.trim());
      const portfolio = form.githubPortfolio.trim();
      if (portfolio) {
        formData.append("githubPortfolio", portfolio);
      }
      const ctc = form.currentCtc.trim();
      if (ctc) {
        formData.append("currentCtc", ctc);
      }
      formData.append("position", job.title);

      const res = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        if (data.resumeError) setResumeError(data.resumeError);
        setSubmitError(
          data.message || "Submission failed. Please try again.",
        );
        return;
      }

      router.push("/careers/apply/success");
    } catch {
      setSubmitError("Network error. Please check your connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full border-0 border-b bg-transparent py-3 font-body text-base text-[#1B1B1B] placeholder:font-light placeholder:text-[#969696] outline-none transition-colors focus:border-[#1B1B1B] ${
      errors[field] ? "border-red-500" : "border-[#C4C4C4]"
    }`;

  return (
    <main className="min-h-screen w-full bg-[#F8F8FF] font-body text-base text-[#969696]">
      <section className={`${PAGE_SHELL} pb-16 lg:pb-24 pt-4 sm:pt-6`}>
        <h1 className="mb-8 text-center font-display text-3xl font-semibold text-[#1B1B1B] sm:mb-10 md:text-4xl lg:mb-12 lg:text-5xl">
          {job.title}
        </h1>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:items-start lg:gap-12">
          <div className="min-w-0 space-y-8">
            <div>
              <h2 className="mb-4 font-display text-lg font-semibold text-[#1B1B1B]">
                Job Description
              </h2>
              <p className="font-body text-sm leading-[1.7] text-[#969696] sm:text-base">
                {job.description}
              </p>
            </div>

            <div>
              <h2 className="mb-4 font-display text-lg font-semibold text-[#1B1B1B]">
                Key Responsibilities
              </h2>
              <ul className="ml-5 list-disc space-y-2.5 font-body text-sm leading-[1.7] text-[#969696] sm:text-base">
                {job.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0 space-y-8">
            <div>
              <h2 className="mb-4 font-display text-lg font-semibold text-[#1B1B1B]">
                Candidate Requirements
              </h2>
              <ul className="ml-5 list-disc space-y-2.5 font-body text-sm leading-[1.7] text-[#969696] sm:text-base">
                {job.requirements.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 font-display text-lg font-semibold text-[#1B1B1B]">
                Familiar Tools
              </h2>
              <ul className="ml-5 list-disc space-y-2.5 font-body text-sm leading-[1.7] text-[#969696] sm:text-base">
                {job.tools.map((tool, i) => (
                  <li key={i}>{tool}</li>
                ))}
              </ul>
            </div>
          </div>

          <form
            noValidate
            onSubmit={submitResume}
            className="min-w-0 space-y-6 md:col-span-2 lg:col-span-1"
          >
            <div>
              <label htmlFor="careers-fullName" className="sr-only">
                Full name
              </label>
              <input
                id="careers-fullName"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                onBlur={() => handleFieldBlur("fullName")}
                placeholder="Your Full Name*"
                className={inputClass("fullName")}
                aria-invalid={!!errors.fullName}
                aria-describedby={
                  errors.fullName ? "careers-fullName-error" : undefined
                }
              />
              {errors.fullName && (
                <p
                  id="careers-fullName-error"
                  className="mt-1.5 font-body text-sm text-red-500"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="careers-email" className="sr-only">
                Email
              </label>
              <input
                id="careers-email"
                type="email"
                autoComplete="email"
                maxLength={MAX_EMAIL_LENGTH}
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                onBlur={() => handleFieldBlur("email")}
                placeholder="Your Email*"
                className={inputClass("email")}
                aria-invalid={!!errors.email}
                aria-describedby={
                  errors.email ? "careers-email-error" : undefined
                }
              />
              {errors.email && (
                <p
                  id="careers-email-error"
                  className="mt-1.5 font-body text-sm text-red-500"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="careers-experience" className="sr-only">
                Years of experience
              </label>
              <input
                id="careers-experience"
                type="text"
                inputMode="decimal"
                value={form.experience}
                onChange={(e) => updateField("experience", e.target.value)}
                onBlur={() => handleFieldBlur("experience")}
                placeholder="Total Number of Experience (e.g. 1.5 year) *"
                className={inputClass("experience")}
                aria-invalid={!!errors.experience}
                aria-describedby={
                  errors.experience ? "careers-experience-error" : undefined
                }
              />
              {errors.experience && (
                <p
                  id="careers-experience-error"
                  className="mt-1.5 font-body text-sm text-red-500"
                >
                  {errors.experience}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="careers-portfolio" className="sr-only">
                Portfolio or profile link (optional)
              </label>
              <input
                id="careers-portfolio"
                type="url"
                value={form.githubPortfolio}
                onChange={(e) =>
                  updateField("githubPortfolio", e.target.value)
                }
                onBlur={() => handleFieldBlur("githubPortfolio")}
                placeholder="Portfolio or GitHub link (optional)"
                className={inputClass("githubPortfolio")}
                aria-invalid={!!errors.githubPortfolio}
                aria-describedby={
                  errors.githubPortfolio
                    ? "careers-portfolio-error"
                    : undefined
                }
              />
              {errors.githubPortfolio && (
                <p
                  id="careers-portfolio-error"
                  className="mt-1.5 font-body text-sm text-red-500"
                >
                  {errors.githubPortfolio}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="careers-ctc" className="sr-only">
                Current CTC (optional)
              </label>
              <input
                id="careers-ctc"
                type="text"
                inputMode="decimal"
                value={form.currentCtc}
                onChange={(e) => updateField("currentCtc", e.target.value)}
                onBlur={() => handleFieldBlur("currentCtc")}
                placeholder="Current CTC (optional)"
                className={inputClass("currentCtc")}
                aria-invalid={!!errors.currentCtc}
                aria-describedby={
                  errors.currentCtc ? "careers-ctc-error" : undefined
                }
              />
              {errors.currentCtc && (
                <p
                  id="careers-ctc-error"
                  className="mt-1.5 font-body text-sm text-red-500"
                >
                  {errors.currentCtc}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="careers-resume" className="sr-only">
                Resume file
              </label>
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onBlur={handleResumeBlur}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`flex h-[100px] w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed bg-transparent text-[#969696] transition-colors hover:border-[#1B1B1B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1B1B] ${
                  resumeError ? "border-red-500" : "border-[#A0A0A0]"
                }`}
                aria-invalid={!!resumeError}
                aria-describedby={
                  resumeError ? "careers-resume-error" : undefined
                }
              >
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#1B1B1B] text-white">
                  <ArrowUp />
                </div>
                <p
                  className={`font-body text-sm ${
                    file ? "text-[#1B1B1B]" : "text-[#969696]"
                  }`}
                >
                  {file ? file.name : "Upload Your Resume"}
                </p>
              </div>
              <input
                id="careers-resume"
                ref={fileInputRef}
                type="file"
                hidden
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleResumeChange}
              />
              {resumeError && (
                <p
                  id="careers-resume-error"
                  className="mt-1.5 font-body text-sm text-red-500"
                >
                  {resumeError}
                </p>
              )}
              <p className="mt-1 font-body text-xs text-[#969696]">
                PDF, DOC, or DOCX · max 5 MB
              </p>
            </div>

            {submitError && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 font-body text-sm text-red-600"
              >
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#5A5A5A] font-body text-base text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors hover:bg-[#1B1B1B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Resume"}
              <ArrowRight />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
