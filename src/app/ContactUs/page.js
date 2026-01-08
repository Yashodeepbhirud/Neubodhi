"use client";

import { useState } from "react";
import Image from "next/image";

export default function ContactUsContent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const isActive = name.trim() && email.trim() && message.trim();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, message }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } else {
      alert("Failed to send message");
    }
  };

  return (
    <main className="w-full bg-[#F7F7FB] overflow-hidden">
      <section className="w-full px-4 lg:px-20 py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          {/* LEFT FORM */}
          <div>
            <h1 className="font-['Orbitron'] text-[32px] lg:text-[48px] leading-[1.15] text-[#1B1B1B] mb-4 lg:mb-5">
              Let’s Build The
              <br />
              Future Together!
            </h1>

            <p className="text-[#9A9A9A] text-[14px] lg:text-[16px] mb-10 lg:mb-14 max-w-[420px]">
              Looking to build intelligent, reliable engineering systems? Let’s
              talk.
            </p>

            {/*  FORM SUBMISSION */}
            <form
              onSubmit={handleSubmit}
              className="max-w-[420px] space-y-8 lg:space-y-10"
            >
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className={`w-full bg-transparent border-b py-3 text-[14px]
                ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}`}
              />

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                className={`w-full bg-transparent border-b py-3 text-[14px]
                ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}`}
              />

              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your Message"
                className={`w-full bg-transparent border-b py-3 text-[14px]
                ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}`}
              />

              <button
                type="submit"
                disabled={!isActive || loading}
                className={`
                  group relative w-full h-16 overflow-hidden rounded-2xl
                  flex items-center justify-between px-6
                  ${isActive ? "bg-[#484AB8]" : "bg-[#B5B5B5]"}
                `}
              >
                <span className="text-white font-semibold z-10">
                  {loading ? "Sending..." : "Let’s Connect"}
                </span>

                <span className="absolute right-2 w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                  <Image
                    src="/icons/Back button.svg"
                    alt="Arrow"
                    width={24}
                    height={24}
                  />
                </span>
              </button>
            </form>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className="
    relative
    w-full
    max-w-[652px]
    aspect-[652/541]
    rounded-[24px]
    sm:rounded-[36px]
    lg:rounded-[72px]
    overflow-hidden
    mx-auto lg:mx-0
  "
          >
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
