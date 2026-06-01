"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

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
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isActive =
    name.trim() && email.trim() && subject.trim() && message.trim();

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

  const inputClass = `w-full bg-transparent border-b py-3 text-[14px] outline-none focus:outline-none focus:ring-0 ${
    isLight
      ? isActive
        ? "border-[#4B4ACF]"
        : "border-[#E0E0E0]"
      : "border-[#3A3A3A] text-white placeholder:text-[#7A7A7A]"
  }`;

  return (
    <>
      {submitted ? (
        <div className={`space-y-4 ${isLight ? "max-w-[420px]" : "max-w-[520px]"}`}>
          <div className={`font-normal font-['Orbitron'] ${isLight ? "self-stretch text-zinc-900 text-5xl" : "text-white text-4xl"}`}>
            {successTitle}
          </div>
          <div className={`text-neutral-400 text-base font-light font-['Exo_2'] leading-5 ${isLight ? "w-96" : ""}`}>
            {successDescription}
          </div>
        </div>
      ) : (
        <>
          {title && (
            <h1 className={titleClassName || (isLight ? "font-['Orbitron'] text-[32px] lg:text-[48px] leading-[1.15] text-[#1B1B1B] mb-4 lg:mb-5" : "")}>
              {title}
            </h1>
          )}

          {description && (
            <p className={descriptionClassName || (isLight ? "text-[#9A9A9A] text-[14px] lg:text-[16px] mb-10 lg:mb-14 max-w-[420px]" : "")}>
              {description}
            </p>
          )}

          <form onSubmit={handleSubmit} className={`space-y-8 ${isLight ? "lg:space-y-10 max-w-[420px]" : ""}`}>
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
              {...(isLight ? { type: "email", required: true, autoComplete: "email" } : {})}
            />

            <input
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={inputClass}
              {...(isLight ? { required: true } : {})}
            />

            <textarea
              placeholder={textareaPlaceholder}
              rows={textareaRows}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${inputClass} resize-none`}
              {...(isLight ? { required: true } : {})}
            />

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
                  ${isActive ? `bg-white text-black ${isLight ? "group-hover:w-100" : "group-hover:w-125"} group-hover:rounded-2xl` : "bg-[#B5B5B5] text-[#777]"}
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
