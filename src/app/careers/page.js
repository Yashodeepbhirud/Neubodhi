"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import jobs from "@/data/careers";
import { ArrowRight, ArrowLeft, ArrowUp } from "@/components/ui/icons";
import {
  CELEBRATE_ICON_SRC,
  validateCareersApplication,
  validateResumeFile,
} from "@/lib/careers-application";

const INITIAL_FORM = {
  fullName: "",
  experience: "",
  githubPortfolio: "",
  currentCtc: "",
};

/** Align with Navbar.jsx inner container (max-w-8xl + horizontal padding). */
const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

const JOB_LIST_GRID =
  "md:grid-cols-[minmax(0,1.1fr)_minmax(72px,0.35fr)_minmax(0,1.5fr)_auto] md:gap-6 lg:gap-8";

/** Navbar is in normal flow (not fixed) — modest top padding only. */
const PAD_TOP_LIST = "pt-10 sm:pt-12";
const PAD_TOP_DETAIL = "pt-4 sm:pt-6";
const PAD_TOP_SUCCESS = "pt-10 sm:pt-12";

export default function CareersPage() {
  const fileInputRef = useRef(null);
  const [view, setView] = useState("LIST");
  const [activeJob, setActiveJob] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [resumeError, setResumeError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const resetApplicationForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setResumeError("");
    setSubmitError("");
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openJobDetail = (job) => {
    setActiveJob(job);
    resetApplicationForm();
    setView("DETAIL");
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateApplication = () => {
    const result = validateCareersApplication({
      fullName: form.fullName,
      experience: form.experience,
      githubPortfolio: form.githubPortfolio,
      currentCtc: form.currentCtc,
      resumeFile: file,
    });

    setErrors(result.errors);
    setResumeError(result.resumeError);
    return result.valid;
  };

  const handleResumeChange = (event) => {
    const selected = event.target.files?.[0] ?? null;
    setSubmitError("");

    if (!selected) {
      setFile(null);
      setResumeError("");
      return;
    }

    const error = validateResumeFile(selected);
    if (error) {
      setFile(null);
      setResumeError(error);
      event.target.value = "";
      return;
    }

    setFile(selected);
    setResumeError("");
  };

  const submitResume = async (event) => {
    event?.preventDefault?.();
    setSubmitError("");

    if (!validateApplication()) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("fullName", form.fullName.trim());
      formData.append("experience", form.experience.trim());
      const portfolio = form.githubPortfolio.trim();
      if (portfolio) {
        formData.append("githubPortfolio", portfolio);
      }
      const ctc = form.currentCtc.trim();
      if (ctc) {
        formData.append("currentCtc", ctc);
      }
      if (activeJob?.title) {
        formData.append("position", activeJob.title);
      }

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

      resetApplicationForm();
      setView("SUCCESS");
    } catch {
      setSubmitError("Network error. Please check your connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full border-0 border-b bg-transparent py-3 font-exo2 text-base text-[#1B1B1B] placeholder:font-light placeholder:text-[#969696] outline-none transition-colors focus:border-[#1B1B1B] ${
      errors[field] ? "border-red-500" : "border-[#C4C4C4]"
    }`;

  const goToList = () => {
    resetApplicationForm();
    setActiveJob(null);
    setView("LIST");
  };

  return (
    <main className="min-h-screen w-full bg-[#F8F8FF] font-exo2 text-base text-[#969696]">
      {/* LIST VIEW */}
      {view === "LIST" && (
        <section
          className={`${PAGE_SHELL} pb-16 sm:pb-20 lg:pb-24 ${PAD_TOP_LIST}`}
        >
            <h1 className="text-center font-orbitron text-2xl font-normal leading-[1.2] tracking-tight text-[#1B1B1B] sm:text-3xl md:text-4xl lg:text-5xl">
              Join the team{" "}
              <span className="block md:inline">behind the future of work</span>
            </h1>

            <p className="mt-4 text-center font-exo2 text-sm font-light leading-relaxed text-[#969696] sm:mt-5 sm:text-base md:mt-6 md:text-lg">
              Apply to the position best suitable for you!
            </p>

            <div className="mt-10 w-full border-t border-[#E0E0E0] sm:mt-12 md:mt-14 lg:mt-16 xl:mt-20">
              <div
                className={`hidden w-full items-center border-b border-[#E0E0E0] py-6 md:grid md:py-7 lg:py-8 ${JOB_LIST_GRID}`}
              >
                <img
                  src="/icons/mingcute-suitcase-2-fill.svg"
                  alt=""
                  className="h-4 w-5 opacity-70"
                />
                <img
                  src="/icons/fluent-location-16-filled.svg"
                  alt=""
                  className="h-5 w-4 opacity-70"
                />
                <img
                  src="/icons/solar-pen-bold.svg"
                  alt=""
                  className="h-5 w-5 opacity-70"
                />
                <span className="sr-only">Actions</span>
              </div>

              {jobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => openJobDetail(job)}
                  className={`grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-4 border-b border-[#E0E0E0] py-6 sm:gap-5 sm:py-7 md:items-center md:py-8 lg:py-9 xl:py-10 ${JOB_LIST_GRID}`}
                >
                  <div className="min-w-0 pr-2 md:pr-0">
                    <h3 className="font-orbitron text-xl font-semibold leading-tight text-[#1B1B1B] sm:text-2xl md:text-[26px] lg:text-3xl lg:font-bold xl:text-[32px]">
                      {job.title}
                    </h3>
                    <p className="mt-1 font-orbitron text-sm font-normal text-[#969696] sm:text-base md:mt-1.5 lg:text-lg xl:text-xl">
                      {job.department}
                    </p>
                    <p className="mt-2 font-orbitron text-sm text-[#969696] md:hidden">
                      {job.location}
                    </p>
                    <p className="mt-2 font-exo2 text-xs leading-[1.6] text-[#969696] sm:text-sm md:hidden">
                      {job.skills}
                    </p>
                  </div>

                  <p className="hidden min-w-0 self-center justify-self-start font-orbitron text-base font-normal text-[#969696] md:block lg:text-lg xl:text-xl">
                    {job.location}
                  </p>

                  <p className="hidden min-w-0 justify-self-start self-center font-exo2 text-sm font-normal leading-[1.65] text-[#969696] md:block md:text-base lg:leading-[1.7] xl:text-lg">
                    {job.skills}
                  </p>

                  <div className="flex aspect-square h-10 w-10 shrink-0 items-center justify-center justify-self-end rounded-full border border-[#1B1B1B] text-[#1B1B1B] sm:h-11 sm:w-11 md:h-12 md:w-12 md:justify-self-start lg:h-[52px] lg:w-[52px]">
                    <span className="flex scale-[0.6] items-center justify-center sm:scale-[0.68] md:scale-75 lg:scale-100">
                      <ArrowRight />
                    </span>
                  </div>
                </div>
              ))}
            </div>
        </section>
      )}

      {/* DETAIL VIEW */}
      {view === "DETAIL" && activeJob && (
        <section
          className={`${PAGE_SHELL} pb-16 lg:pb-24 ${PAD_TOP_DETAIL}`}
        >
            <button
              type="button"
              onClick={goToList}
              className="mb-4 flex cursor-pointer items-center gap-2 font-exo2 text-sm text-[#969696] sm:mb-6"
            >
              <ArrowLeft /> Back to Careers
            </button>

            <h1 className="mb-8 text-center font-orbitron text-3xl font-semibold text-[#1B1B1B] sm:mb-10 md:text-4xl lg:mb-12 lg:text-5xl">
              {activeJob.title}
            </h1>

            <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:items-start lg:gap-12">
              <div className="min-w-0 space-y-8">
                <div>
                  <h3 className="mb-4 font-orbitron text-lg font-semibold text-[#1B1B1B]">
                    Job Description
                  </h3>
                  <p className="font-exo2 text-sm leading-[1.7] text-[#969696] sm:text-base">
                    {activeJob.description}
                  </p>
                </div>

                <div>
                  <h3 className="mb-4 font-orbitron text-lg font-semibold text-[#1B1B1B]">
                    Key Responsibilities
                  </h3>
                  <ul className="ml-5 list-disc space-y-2.5 font-exo2 text-sm leading-[1.7] text-[#969696] sm:text-base">
                    {activeJob.responsibilities.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="min-w-0 space-y-8">
                <div>
                  <h3 className="mb-4 font-orbitron text-lg font-semibold text-[#1B1B1B]">
                    Candidate Requirements
                  </h3>
                  <ul className="ml-5 list-disc space-y-2.5 font-exo2 text-sm leading-[1.7] text-[#969696] sm:text-base">
                    {activeJob.requirements.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-4 font-orbitron text-lg font-semibold text-[#1B1B1B]">
                    Familiar Tools
                  </h3>
                  <ul className="ml-5 list-disc space-y-2.5 font-exo2 text-sm leading-[1.7] text-[#969696] sm:text-base">
                    {activeJob.tools.map((tool, i) => (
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
                      className="mt-1.5 font-exo2 text-sm text-red-500"
                    >
                      {errors.fullName}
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
                      className="mt-1.5 font-exo2 text-sm text-red-500"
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
                      className="mt-1.5 font-exo2 text-sm text-red-500"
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
                      className="mt-1.5 font-exo2 text-sm text-red-500"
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
                      className={`font-exo2 text-sm ${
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
                      className="mt-1.5 font-exo2 text-sm text-red-500"
                    >
                      {resumeError}
                    </p>
                  )}
                  <p className="mt-1 font-exo2 text-xs text-[#969696]">
                    PDF, DOC, or DOCX · max 5 MB
                  </p>
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 font-exo2 text-sm text-red-600"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#5A5A5A] font-exo2 text-base text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors hover:bg-[#1B1B1B] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Submitting..." : "Submit Resume"}
                  <ArrowRight />
                </button>
              </form>
            </div>
        </section>
      )}

      {/* SUCCESS */}
      {view === "SUCCESS" && (
        <section
          className={`${PAGE_SHELL} flex min-h-[calc(100dvh-5rem)] flex-col pb-16 ${PAD_TOP_SUCCESS}`}
        >
          <button
            type="button"
            onClick={goToList}
            className="mb-10 inline-flex w-fit cursor-pointer items-center gap-2 font-exo2 text-base text-[#1B1B1B]"
          >
            <ArrowLeft /> Openings
          </button>

          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <Image
              src={CELEBRATE_ICON_SRC}
              alt=""
              width={48}
              height={48}
              className="mx-auto mb-5 h-10 w-10 sm:mb-6 sm:h-12 sm:w-12"
              priority
            />
            <h1 className="font-orbitron text-2xl font-semibold leading-tight text-[#1B1B1B] sm:text-3xl md:text-4xl lg:text-5xl">
              Application Successfully Submitted!
            </h1>
            <p className="mt-3 max-w-lg font-exo2 text-sm font-light leading-relaxed text-[#969696] sm:mt-4 sm:text-base md:text-lg">
              You will hear back from us soon if you get shortlisted!
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
