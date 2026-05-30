"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isActive =
    name.trim() && email.trim() && subject.trim() && message.trim();

  useEffect(() => {
    if (!submitted) return;

    const timer = setTimeout(() => {
      setSubmitted(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [submitted]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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

  return (

  <main className="w-full bg-[#F7F7FB] overflow-hidden">
    <section className="w-full px-4 sm:px-6 md:px-10 lg:pl-20 lg:pr-0 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-14 lg:gap-8 xl:gap-12 2xl:gap-24 lg:items-stretch">

        {/* LEFT FORM or SUCCESS */}
        <div className="lg:flex lg:h-full lg:flex-col lg:justify-center">
          {submitted ? (
            <div className="max-w-[420px] space-y-4">
              <div className="self-stretch text-zinc-900 text-5xl font-normal font-['Orbitron']">
                We have successfully received your request!
              </div>
              <div className="w-96 text-neutral-400 text-base font-light font-['Exo_2'] leading-5">
                Our team will get back to you shortly.
              </div>
            </div>
          ) : (
            <>
              <h1 className="font-['Orbitron'] text-[32px] lg:text-[48px] leading-[1.15] text-[#1B1B1B] mb-4 lg:mb-5">
                Let's Build The
                <br />
                Future Together!
              </h1>

              <p className="text-[#9A9A9A] text-[14px] lg:text-[16px] mb-10 lg:mb-14 max-w-[420px]">
                Looking to build intelligent, reliable engineering systems? Let's talk.
              </p>

              <form onSubmit={handleSubmit} className="max-w-[420px] space-y-8 lg:space-y-10">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className={`outline-none focus:outline-none focus:ring-0 w-full bg-transparent border-b py-3 text-[14px]
                  ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}`}
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  type="email"
                  required
                  autoComplete="email"
                  className={`outline-none focus:outline-none focus:ring-0 w-full bg-transparent border-b py-3 text-[14px]
                  ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}`}
                />
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject"
                  required
                  className={`outline-none focus:outline-none focus:ring-0 w-full bg-transparent border-b py-3 text-[14px]
                  ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}`}
                />
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your Message"
                  required
                  className={`outline-none focus:outline-none focus:ring-0 w-full bg-transparent border-b py-3 text-[14px]
                  ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}`}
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
                    {loading ? "Sending..." : "Let’s Connect"}
                  </span>
                  <span
                    className={`
                      absolute right-2 w-12 h-12 rounded-xl flex items-center justify-center
                      transition-all duration-500 ease-in-out
                      ${isActive ? "bg-white text-black group-hover:w-100 group-hover:rounded-2xl" : "bg-[#B5B5B5] text-[#777]"}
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
        </div>

        {/* RIGHT IMAGE — 80px from viewport right edge on desktop (lg:mr-20) */}
        <div className="relative w-full max-w-[652px] aspect-[652/541] min-h-[320px] sm:min-h-[420px] rounded-[24px] sm:rounded-[36px] lg:rounded-[72px] overflow-hidden mx-auto lg:mx-0 lg:ml-auto lg:mr-20 lg:aspect-auto lg:h-full lg:min-h-[560px] lg:w-full lg:max-w-[min(652px,100%)] lg:shrink-0">
          <Image
            src="/Rectangle 53.svg"
            alt="Handshake"
            fill
            priority
            className="object-cover"
          />
        </div>

      </div>
    </section>
  </main>

  );
}
