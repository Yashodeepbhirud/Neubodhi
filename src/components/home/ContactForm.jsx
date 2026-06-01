"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import clsx from "clsx";

export default function ContactForm({
  variant = "dark",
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
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isActive =
    name.trim() && email.trim() && subject.trim() && (showMessageField ? message.trim() : true);

  const isLight = variant === "light";

  useEffect(() => {
    if (!submitted) return;

    const timer = setTimeout(() => {
      setSubmitted(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [submitted]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isActive) return;

    try {
      setLoading(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        alert(data?.error || "Failed to send message");
      }
    } catch (error) {
      console.error("Contact form submission failed:", error);
      alert("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = isLight
    ? "self-stretch h-12 p-4 border-b border-violet-100 placeholder:text-neutral-400 text-zinc-900 text-base font-normal font-['Exo_2'] outline-none focus:outline-none focus:ring-0"
    : "w-full bg-transparent border-b border-[#3A3A3A] py-3 text-white placeholder:text-[#7A7A7A] text-[14px] outline-none focus:outline-none focus:ring-0";

  const textareaClass = isLight
    ? "self-stretch h-24 p-4 border-b border-violet-100 placeholder:text-neutral-400 text-zinc-900 text-base font-normal font-['Exo_2'] resize-none outline-none focus:outline-none focus:ring-0"
    : "w-full bg-transparent border-b border-[#3A3A3A] py-3 text-white placeholder:text-[#7A7A7A] text-[14px] resize-none outline-none focus:outline-none focus:ring-0";

  return (
    <>
      {submitted ? (
        <div className={`space-y-4 ${isLight ? "" : "max-w-[520px]"}`}>
          <div className={`font-normal font-['Orbitron'] ${isLight ? "self-stretch text-zinc-900 text-5xl" : "text-white text-4xl"}`}>
            {successTitle}
          </div>
          <div className={`text-neutral-400 text-base font-light font-['Exo_2'] leading-5 ${isLight ? "w-96" : ""}`}>
            {successDescription}
          </div>
        </div>
      ) : isLight ? (
        <>
          <div className="self-stretch flex flex-col justify-center items-start gap-4">
            <h1 className={clsx("self-stretch text-zinc-900 text-3xl lg:text-5xl font-normal font-['Orbitron']", titleClassName)}>
              {title}
            </h1>
            {description && (
              <p className={clsx("w-96 text-neutral-400 text-base font-light font-['Exo_2'] leading-5", descriptionClassName)}>
                {description}
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="self-stretch flex flex-col gap-8">
            <div className="self-stretch flex flex-col gap-4">
              <input
                placeholder="Your Name*"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />

              <input
                placeholder="Your Email*"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                type="email"
                required
                autoComplete="email"
              />

              <input
                placeholder="Subject*"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={inputClass}
                required
              />

              {showMessageField && (
                <textarea
                  placeholder="Your Message*"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={textareaClass}
                  required
                />
              )}
            </div>

            <button
              type="submit"
              disabled={!isActive || loading}
              className={`self-stretch p-4 relative rounded-xl inline-flex justify-start items-center gap-2.5 ${
                isActive ? "bg-indigo-700" : "bg-neutral-400"
              } disabled:cursor-not-allowed`}
            >
              <span className="text-neutral-200 text-base font-semibold font-['Exo_2']">
                {loading ? "Sending..." : buttonText}
              </span>
              <div className="size-9 p-1.5 bg-slate-50 rounded-lg flex items-center justify-center ml-auto">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="#18181B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
          </form>
        </>
      ) : (
        <>
          {title && (
            <h1 className={clsx(titleClassName)}>
              {title}
            </h1>
          )}

          {description && (
            <p className={clsx(descriptionClassName)}>
              {description}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <input
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />

            <input
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />

            <input
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={inputClass}
            />

            {showMessageField && (
              <textarea
                placeholder={textareaPlaceholder}
                rows={textareaRows}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${inputClass} resize-none`}
              />
            )}

            <button
              type="submit"
              disabled={!isActive || loading}
              className={`
                group relative w-full h-16 overflow-hidden rounded-2xl
                flex items-center justify-between px-6 font-['Exo_2']
                transition-all duration-300
                ${isActive ? "bg-[#484AB8]" : "bg-[#6F6F6F] cursor-not-allowed"}
              `}
            >
              <span className="text-white font-semibold z-10">
                {loading ? "Sending..." : buttonText}
              </span>

              <span
                className={`
                  absolute right-2 w-12 h-12 rounded-xl flex items-center justify-center
                  transition-all duration-500 ease-in-out
                  ${isActive ? "bg-white text-black group-hover:w-125 group-hover:rounded-2xl" : "bg-[#B5B5B5] text-[#777]"}
                `}
              >
                <Image
                  src="/icons/Back button.svg"
                  alt="Hover SVG"
                  width={24}
                  height={24}
                  className={isActive ? "group-hover:-rotate-45" : ""}
                />
              </span>
            </button>
          </form>
        </>
      )}
    </>
  );
}
