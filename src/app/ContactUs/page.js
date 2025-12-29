"use client";

import { useState } from "react";
import Image from "next/image";

export default function ContactUsContent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const isActive = name.trim() && email.trim() && message.trim();

  return (
    <main className="w-full bg-[#F7F7FB] overflow-hidden">
      {/* ================= CONTACT SECTION ================= */}
      <section className="w-full px-4 lg:px-20 py-16 lg:py-24">
        <div
          className="
            mx-auto max-w-[1320px]
            grid grid-cols-1 lg:grid-cols-2
            gap-14 lg:gap-24
            items-center
          "
        >
          {/* ================= LEFT FORM ================= */}
          <div>
            <h1 className="font-['Orbitron'] text-[32px] lg:text-[48px] leading-[1.15] text-[#1B1B1B] mb-4 lg:mb-5">
              Let’s Build The
              <br />
              Future Together!
            </h1>

            <p className="text-[#9A9A9A] text-[14px] lg:text-[16px] mb-10 lg:mb-14 max-w-[420px]">
              Looking to build intelligent, reliable engineering systems?
              Let’s talk.
            </p>

            <form className="max-w-[420px] space-y-8 lg:space-y-10">
              {/* Name */}
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className={`
                  w-full bg-transparent border-b py-3 text-[14px]
                  ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}
                  text-[#1B1B1B] placeholder-[#9A9A9A]
                  focus:outline-none
                `}
              />

              {/* Email */}
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                className={`
                  w-full bg-transparent border-b py-3 text-[14px]
                  ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}
                  text-[#1B1B1B] placeholder-[#9A9A9A]
                  focus:outline-none
                `}
              />

              {/* Message */}
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your Message"
                className={`
                  w-full bg-transparent border-b py-3 text-[14px] resize-none
                  ${isActive ? "border-[#4B4ACF]" : "border-[#E0E0E0]"}
                  text-[#1B1B1B] placeholder-[#9A9A9A]
                  focus:outline-none
                `}
              />

              {/* Button */}
              <button
                disabled={!isActive}
                className={`
                  mt-4 w-full flex items-center justify-between
                  px-6 py-3 rounded-lg text-[14px]
                  transition-all duration-300
                  ${isActive
                    ? "bg-[#4B4ACF] text-white cursor-pointer"
                    : "bg-[#B5B5B5] text-white cursor-not-allowed"
                  }
                `}
              >
                Let’s Connect
                <span
                  className={`
                    px-2 py-1 rounded-md bg-white text-sm
                    ${isActive ? "text-[#4B4ACF]" : "text-[#B5B5B5]"}
                  `}
                >
                  →
                </span>
              </button>
            </form>
          </div>

          {/* ================= RIGHT IMAGE ================= */}
          <div
            className="
              relative w-full
              h-[260px] sm:h-[380px] lg:h-[540px]
              rounded-[36px] lg:rounded-[72px]
              overflow-hidden
            "
          >
            <Image
              src="/Rectangle 53.svg"
              alt="Handshake"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>
    </main>
  );
}
