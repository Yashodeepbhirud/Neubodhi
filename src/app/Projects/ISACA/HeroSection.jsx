"use client";

import { useState } from "react";

export default function HeroSection() {
  const features = [
    {
      title: "GPS-Based Navigation",
      description:
        "GPS-driven localization for intelligent maritime navigation",
    },
    {
      title: "Autopilot-Enabled",
      description: "Pre-set waypoints and adaptive course correction",
    },
    {
      title: "Remote Manual Override",
      description:
        "Control from land-based or on board operator stations when necessary",
    },
    {
      title: "Path Optimization Algorithms",
      description:
        "Incorporates terrain data, marine traffic and enviromental conditions to compute the most efficient and safest navigation path",
    },
    {
      title: "Fail-Safe Redundancy",
      description:
        "Ensure missions continuity through intelligent error correction and fallback systems",
    },
    {
      title: "Dead-Reckoning",
      description:
        "INS(Inertial Navigation System) offers 1% distance travelled performance in GPS/GNSS denied conditions",
    },
  ];

  const [openIndex, setOpenIndex] = useState([]);

  return (
    <section className="w-full overflow-hidden px-4 sm:px-6 lg:px-20 pt-6">
      {/* HERO */}
      <div className="relative mx-auto max-w-8xl rounded-[40px] sm:rounded-[72px] overflow-hidden h-64 sm:h-[520px] md:h-[720px]">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/ISACA PROJECT DEMO VIDEO.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col justify-between h-full p-6 sm:p-10">
          {/* Title */}
          <div className="w-full ">
            <h1 className="text-neutral-50 text-4xl sm:text-6xl lg:text-[141px] font-semibold sm:font-bold font-['Orbitron'] tracking-widest">
              AUTONOMOUS
            </h1>

            <p className="text-white text-base sm:text-4xl mt-2 font-['Orbitron']">
              Vessel
            </p>
          </div>

          {/* Bottom Bar */}
          <div className="flex items-center justify-between text-white text-sm sm:text-3xl font-['Orbitron']">
            <span>2025</span>
            <div className="flex flex-col items-center gap-2 mx-auto text-slate-50 -translate-x-12">
              {/* Mouse */}
              <div className="hidden sm:flex w-5 h-8 border-2 border-slate-50 rounded-full  justify-center">
                <span className="w-1 h-2 bg-slate-50 rounded-full mt-2 animate-scroll-dot" />
              </div>

              {/* Text */}
              <span className="hidden sm:block text-sm font-normal font-['Exo_2'] tracking-wide">
                Scroll Down
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-8xl mx-auto py-12 sm:py-24">
        {/* Heading + Description */}
        <div className="max-w-[600px] mb-8 sm:mb-14 text-center sm:text-left">
          <h2 className="text-2xl sm:text-4xl font-normal font-['Orbitron'] text-zinc-900 mb-6">
            What is <span className="font-bold">ISACA</span>?
          </h2>

          <p className="text-neutral-600 leading-relaxed text-sm sm:text-xl font-light font-['Exo_2']">
            The ISACA Autonomous Surface Vehicle (ASV) is a next-generation
            unmanned marine platform engineered to operate independently across
            a wide range of maritime missions.
          </p>
        </div>

        {/* Features + 3D */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Feature List */}
          <ul className="space-y-4">
            {features.map((item, index) => {
              const isOpen = openIndex.includes(index);

              return (
                <li
                  key={index}
                  onClick={() =>
                    setOpenIndex((prev) =>
                      prev.includes(index)
                        ? prev.filter((i) => i !== index)
                        : [...prev, index]
                    )
                  }
                  className={`
    cursor-pointer select-none
    px-5 py-4
    transition-colors duration-75
    ${
      isOpen
        ? "bg-black text-white rounded-2xl"
        : "bg-[#F3F3FF] text-zinc-800 rounded-full"
    }
  `}
                >
                  <div
                    className={`
      grid
      transition-[grid-template-rows] duration-100 ease-out
      ${isOpen ? "grid-rows-[auto_1fr]" : "grid-rows-[auto_0fr]"}
    `}
                  >
                    {/* TITLE ROW */}
                    <div className="flex items-center gap-4">
                      <span
                        className={`
          w-9 h-9 flex items-center justify-center rounded-full
          text-2xl font-semibold
          transition-transform duration-75
          ${
            isOpen
              ? "bg-black text-white rotate-45"
              : "bg-[#F8F8FF] text-[#1B1B1B]"
          }
        `}
                      >
                        +
                      </span>

                      <span className="text-base font-['Exo_2'] font-semibold">
                        {item.title}
                      </span>
                    </div>

                    {/* DESCRIPTION (FAST + VISIBLE) */}
                    <div
                      className={`
        overflow-hidden pl-12
        transition-opacity duration-75
        ${isOpen ? "opacity-100 mt-3" : "opacity-0"}
      `}
                    >
                      <p className="text-base font-['Exo_2'] opacity-90">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* 3D Placeholder */}
          <div className="hidden sm:flex w-full h-[420px] sm:h-[470px] overflow-hidden rounded-3xl border-neutral-300">
            <iframe
              src="https://my.spline.design/iphone14procopy-qijzJmE1z29lTOuY7tAn5lpi/"
              className="w-full h-full translate-y-14 -translate-x-8"
              frameBorder="0"
              allow="autoplay; fullscreen"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
