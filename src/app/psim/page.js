"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ProjectFeatures from "../../components/projects/ProjectFeatures";
import ProjectCTA from "@/components/projects/ProjectCTA";

const stats = [
  {
    value: "3",
    title: "Types of user control roles with vary authorities",
  },
  {
    value: "6+",
    title: "Incidents modules tracking available",
  },
  {
    value: "7",
    title: "Number of active sensors as of now used for tracking",
  },
  {
    value: "24/7",
    title: "Continues security surveillance available",
  },
];

const coreFeatures = [
  "Real-Time Multi-Camera Analytics",
  "Helmet/Hardhat Violation Detection",
  "Face Recognition & Attendance",
  "License Plate Detection",
  "Crane Utilization Tracking",
  "Incident Sync & SOP Workflow",
  "Live Alerts & Notifications",
  "Report Export (CSV/Excel/PDF)",
];

const featureTabs = [
  {
    title: "Smart Portal",
    image: "/images/smart-portal.png",
    description:
      "Surveillance AI v3 is a full-stack, AI-powered surveillance platform that processes multi- camera RTSP feeds in real time using NVIDIA Triton-hosted YOLO models",
  },
  {
    title: "Advanced Modules",
    image: "/images/advanced-modules.png",
    description:
      "It detects safety violations (helmet/hardhat),tracks people and vehicles, recognizes faces, and monitors crane activity for operational safety",
  },
  {
    title: "Stronghold Protection",
    image: "/images/stronghold-protection.png",
    description:
      "The system enables rapid detection, incident logging, and response through automated monitoring, centralized dashboards, alerts, and workflow-driven incident management",
  },
  {
    title: "AI - Human Driven",
    image: "/images/ai-human-driven.png",
    description:
      "Its innovation is continuous 24/7 background AI processing with human-in-the-loop controls for acknowledgement,escalation, and action",
  },
];

const featuresData = {
  heading: "Key Platform Highlights",
  description:
    "A snapshot of the platform's key capabilities, operational scale, and real-time monitoring performance",
  backgroundImage: "/rectangle23.svg",
  cards: [
    {
      value: "3",
      text: "Types of user control roles with vary authorities",
      variant: "default",
    },
    {
      value: "6+",
      text: "Incidents modules tracking available",
      variant: "primary",
    },
    {
      value: "7",
      text: "Number of active sensors as of now used for tracking",
      variant: "default",
    },
    {
      value: "24/7",
      text: "Continues security surveillance available",
      variant: "default",
    },
  ],
};

const chatbotHighlights = [
  "Fast insights gathering",
  "Multi language model",
  "Detailed insights",
  "Fast & precise",
  "Voice inputs",
  "Context-aware detection",
];

const pipelineDetails = [
  {
    title: "Smart Detect",
    description:
      "Camera sensors ingest video streams and apply AI models for rapid threat identification.",
  },
  {
    title: "Incident Intelligence Engine",
    description:
      "Synchronizes incidents from violation sources and manages status transitions, acknowledgements, false-positive marking, notes, and SOP/report actions.",
  },
  {
    title: "Sensor Telemetry & Monitoring",
    description:
      "Aggregates intrusion, sound, smoke, temperature, and environmental telemetry from multiple sensor types for stronger safety situational awareness.",
  },
];

function FeatureRow({ item, index }) {
  const [open, setOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className={`w-full text-left transition-all duration-200 ease-in-out focus:outline-none ${
          open
            ? "bg-[#1B1B1B] text-white rounded-[28px] px-8 py-8 shadow-xl"
            : "bg-[#F7F8FF] text-[#1C1C33] rounded-[28px] px-6 py-6 border border-slate-100"
        }`}
        aria-expanded={open}
        aria-controls={`feature-desc-${index}`}
      >
        <div className="flex items-start gap-6">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
              open ? "bg-white/10 text-white" : "bg-white text-slate-700"
            }`}
          >
            <span className={`text-lg font-bold`}>{open ? "×" : "+"}</span>
          </div>

          <div className="flex-1">
            <div className="font-semibold text-lg">{item.title}</div>
            {open && (
              <p
                id={`feature-desc-${index}`}
                className="mt-3 text-sm font-light text-slate-200"
              >
                {item.description}
              </p>
            )}
          </div>
        </div>
      </button>
    </div>
  );
}

export default function Page() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [openIndexes, setOpenIndexes] = useState([]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F8FF] text-[#1C1C33]">
      <section
        className="relative overflow-hidden min-h-[520px] sm:min-h-[680px]"
        style={{
          background:
            "linear-gradient(180deg, #F8F8FF 0%, rgba(223, 235, 255, 0.50) 54.33%, #E3DEF2 100%)",
        }}
      >
        <div className="relative w-full">
          {/* Hero Layout */}
          <div className="relative flex flex-col lg:flex-row items-start justify-between pt-8 sm:pt-10 px-5 sm:px-8 lg:px-16 xl:px-20 min-h-[520px] sm:min-h-[680px] lg:min-h-[820px]">
            {/* Left Content */}
            <div className="relative z-20 flex w-full flex-col">
              <p className="font-orbitron text-[16px] sm:text-[24px] lg:text-[32px] font-normal leading-none tracking-[-0.01em] text-[#1B1B1B] mb-3 sm:mb-4">
                Artificial Intelligence for
              </p>

              <h1 className="w-full scale-x-[1.02] sm:scale-x-[1.04] lg:scale-x-[1.25] origin-left font-orbitron text-[42px] xs:text-[52px] sm:text-[82px] md:text-[120px] lg:text-[150px] xl:text-[150px] font-semibold leading-[0.9] sm:leading-[0.8] bg-[linear-gradient(90deg,#1B1B1B_0%,#6C5A9D_100%)] bg-clip-text text-transparent whitespace-nowrap">
                SURVEILLANCE
              </h1>

              <p className="font-orbitron text-[18px] sm:text-[24px] lg:text-[32px] font-normal leading-none tracking-[-0.03em] text-[#1B1B1B] mt-3 sm:mt-4">
                2026
              </p>
            </div>

            {/* Right Image */}
            <div className="relative mt-10 sm:mt-14 lg:mt-0 lg:absolute right-[-12%] bottom-[-0.1%] sm:right-[-8%] lg:right-[-10%] xl:right-[0.01%] z-10 self-center lg:self-auto">
              {/* Glow */}
              <div className="absolute right-[18%] bottom-[18%] h-[180px] w-[180px] sm:h-60 sm:w-60 lg:h-[260px] lg:w-[260px] rounded-full bg-[#6C5A9D]/20 blur-3xl" />

              {/* Laptop Image */}
              <div className="w-[340px] xs:w-[420px] sm:w-[760px] md:w-[920px] lg:w-[1180px] xl:w-[860px]">
                <Image
                  src="/images/main-psim-screen.png"
                  alt="Surveillance AI Dashboard"
                  width={1800}
                  height={1200}
                  priority
                  className="w-full h-auto object-contain select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Surveillance Feature Section */}
      <section className="relative px-4 py-14 sm:py-20 sm:px-6 lg:px-12 xl:px-16 bg-[#F3F2F8] overflow-hidden">
        <div className="mx-auto max-w-[1440px]">
          {/* Heading */}
          <div className="flex flex-col items-center text-center">
            <h2 className="font-orbitron text-[26px] sm:text-[40px] lg:text-[54px] leading-[1.08] tracking-[-0.04em] text-[#1B1B1B]">
              <span className="font-extralight">What is a</span>{" "}
              <span className="font-semibold">Surveillance AI?</span>
            </h2>
            <div className="mt-4 h-1 w-11 rounded-full bg-[#1B1B1B]" />

            <p className="mt-6 sm:mt-8 px-2 text-center text-[#808080] font-['Exo_2'] text-[20px] font-light leading-[40px] tracking-[1px]">
              AI-Powered Industrial Safety &amp; Surveillance Platform
            </p>
          </div>

          {/* Tabs */}
          <div className="mt-10 sm:mt-14 overflow-x-auto scrollbar-hide px-1 py-2 sm:px-0">
            <div className="flex flex-wrap font-['Exo_2'] justify-center items-center gap-3 sm:gap-4 mx-auto pb-1">
              {featureTabs.map((feature, index) => {
                const icons = [
                  "/icons/smart-portal-icon.svg",
                  "/icons/modules-icon.png",
                  "/icons/protection-icon.png",
                  "/icons/ai-icon.png",
                ];

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveFeature(index)}
                    className={`inline-flex items-center gap-2.5 shrink-0 rounded-2xl sm:rounded-[14px] border px-4 sm:px-5 py-2.5 sm:py-3 font-inter text-[13px] sm:text-[14px] font-medium transition-all duration-300 ${
                      activeFeature === index
                        ? "border-[#1B1B1B] bg-[#1B1B1B] text-white"
                        : "border-transparent bg-transparent text-[#9A9AA4] hover:text-[#1B1B1B]"
                    }`}
                  >
                    {/* Icon */}
                    <Image
                      src={icons[index]}
                      alt={feature.title}
                      width={18}
                      height={18}
                      className={`object-contain transition-all duration-300 ${
                        activeFeature === index
                          ? "brightness-0 invert"
                          : "opacity-80"
                      }`}
                    />

                    {/* Text */}
                    {feature.title}
                  </button>
                );
              })}
            </div>
          </div>
          {/* Image Section */}
          <div className="relative mx-auto mt-10 sm:mt-14 max-w-[1240px]">
            {/* Glow */}
            <div className="absolute inset-0 rounded-[32px] sm:rounded-[42px] bg-[#6C5A9D]/5 blur-3xl" />

            {/* IMAGE WRAPPER (IMPORTANT FIX HERE) */}
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-[22px] sm:rounded-[34px]">
              {featureTabs.map((tab, index) => (
                <Image
                  key={tab.title}
                  src={tab.image}
                  alt={tab.title}
                  fill
                  priority={index === activeFeature}
                  className={`object-cover rounded-[22px] sm:rounded-[34px] transition-opacity duration-700 ease-in-out ${
                    activeFeature === index
                      ? "opacity-100 z-20"
                      : "opacity-0 z-0"
                  }`}
                />
              ))}
            </div>

            {/* Description */}
            <p className="mt-5 sm:mt-6 px-3 text-center text-[20px] font-['Exo_2'] leading-[1.7] text-[#808080] max-w-5xl mx-auto">
              {featureTabs[activeFeature].description}
            </p>
          </div>
        </div>
      </section>

      <ProjectFeatures data={featuresData} />

      <section className="px-4 py-12 sm:px-6 lg:px-20 bg-white">
        <div className="mx-auto max-w-8xl">
          {/* Heading */}
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="font-orbitron text-[32px] sm:text-[40px] lg:text-[50px] leading-[1.1] tracking-[-0.03em] text-[#1B1B1B]">
              Core Product Features
            </h2>

            {/* Center Line */}
            <div className="mt-4 h-0.5 w-12 rounded-full bg-[#1B1B1B]" />
          </div>

          {/* Accordion Grid */}
          <div className="grid gap-8 md:grid-cols-2 items-start font-['Exo_2']">
            {coreFeatures
              .map((title, idx) => {
                const descriptions = [
                  "GPS-driven localization for intelligent maritime navigation",
                  "Pre-set waypoints and adaptive course correction",
                  "Control from land-based or onboard operator stations when necessary",
                  "Incorporate terrain data, marine traffic, and environmental conditions to compute the most efficient and safest navigation path",
                  "Ensure missions continuity through intelligent error correction and fallback systems",
                  "INS (Inertial Navigation System) offers 1% distance travelled performance in GPS/GNSS denied conditions",
                  "INS (Inertial Navigation System) offers 1% distance travelled performance in GPS/GNSS denied conditions",
                  "INS (Inertial Navigation System) offers 1% distance travelled performance in GPS/GNSS denied conditions",
                ];

                return {
                  title,
                  description: descriptions[idx],
                };
              })
              .map((item, index) => {
                const isOpen = openIndexes.includes(index);

                return (
                  <div
                    key={item.title}
                    className={`overflow-hidden rounded-[36px] border transition-all duration-500 flex flex-col ${
                      isOpen
                        ? "border-[#1B1B1B] bg-[#1B1B1B]"
                        : "border-[#ECEAF3] bg-[#F3F3FF]"
                    }`}
                  >
                    {/* Header */}
                    <button
                      onClick={() => {
                        if (isOpen) {
                          setOpenIndexes(
                            openIndexes.filter((item) => item !== index),
                          );
                        } else {
                          setOpenIndexes([...openIndexes, index]);
                        }
                      }}
                      className="flex w-full flex-row-reverse items-center justify-between gap-6 px-5 py-2 sm:px-7 sm:py-4 text-right"
                    >
                      <h3
                        className={`flex-1 text-start font-inter text-[16px] sm:text-[18px] font-medium leading-[1.4] transition-colors duration-300 ${
                          isOpen ? "text-white" : "text-[#1B1B1B]"
                        }`}
                      >
                        {item.title}
                      </h3>

                      {/* Plus / Close Icon */}
                      <div
                        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                          isOpen ? "bg-transparent" : "bg-white"
                        }`}
                      >
                        <span
                          className={`absolute inset-0 flex items-center justify-center -translate-y-[2px] text-[26px] leading-none transition-all duration-500 ${
                            isOpen
                              ? "rotate-45 text-white"
                              : "rotate-0 text-[#1B1B1B]"
                          }`}
                        >
                          +
                        </span>
                      </div>
                    </button>
                    {/* Expand Content */}
                    <div
                      className={`grid transition-all duration-500 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-2 sm:px-[6.2rem] sm:pb-2">
                          <p
                            className={`max-w-[92%] font-inter text-[16px] sm:text-[18px] font-light leading-[1.5] transition-colors duration-300 ${
                              isOpen ? "text-[#D6D6E0]" : "text-[#6F6F79]"
                            }`}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#1B1B1B] px-4 py-14 sm:py-20 text-white sm:px-6 lg:px-20">
        <div className="mx-auto max-w-8xl">
          {/* Heading */}
          <div className="text-center">
            <p className="text-[18px] sm:text-2xl font-orbitron text-[#969696] translate-y-8 sm:translate-y-15 lg:translate-y-20">
              Introducing our own smart
            </p>

            <h2 className="font-orbitron font-semibold text-[3.3rem] xs:text-[4.5rem] sm:text-[7rem] lg:text-[10rem] translate-y-8 sm:translate-y-15 lg:translate-y-28 leading-[0.92] tracking-[-0.02em] bg-[linear-gradient(90deg,#A07DBE_0%,#C07EBE_100%)] bg-clip-text text-transparent wrap-break-word">
              Chatbot
            </h2>
          </div>

          <div className="relative mx-auto flex w-full max-w-5xl items-center justify-center">
            {/* Left floating pills */}
            <div className="pointer-events-none absolute left-0 top-0 hidden lg:block lg:pointer-events-none h-full w-[260px]">
              {/* Pill 1 */}
              <div className="absolute -left-50 top-[-10%]">
                <div className="flex items-center gap-4 rounded-full bg-white/95 px-7 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-md">
                  <div
                    className="h-10 w-10 shrink-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #D9B8FF 0%, #A855F7 55%, #7C3AED 100%)",
                      boxShadow: "0 0 25px rgba(168,85,247,0.45)",
                    }}
                  />
                  <div className="font-inter text-[15px] font-['Exo_2'] font-medium text-[#1B1B1B] whitespace-nowrap">
                    {chatbotHighlights[0]}
                  </div>
                </div>
              </div>

              {/* Pill 3 */}
              <div className="absolute -left-40 top-[38%]">
                <div className="flex items-center gap-4 rounded-full bg-white/95 px-7 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-md">
                  <div
                    className="h-10 w-10 shrink-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #D9B8FF 0%, #A855F7 55%, #7C3AED 100%)",
                      boxShadow: "0 0 25px rgba(168,85,247,0.45)",
                    }}
                  />
                  <div className="font-inter text-[15px] font-['Exo_2'] font-medium text-[#1B1B1B] whitespace-nowrap">
                    {chatbotHighlights[2]}
                  </div>
                </div>
              </div>

              {/* Pill 5 */}
              <div className="absolute -left-28 bottom-[7%]">
                <div className="flex items-center gap-4 rounded-full bg-white/95 px-7 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-md">
                  <div
                    className="h-10 w-10 shrink-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #D9B8FF 0%, #A855F7 55%, #7C3AED 100%)",
                      boxShadow: "0 0 25px rgba(168,85,247,0.45)",
                    }}
                  />
                  <div className="font-inter text-[15px] font-['Exo_2'] font-medium text-[#1B1B1B] whitespace-nowrap">
                    {chatbotHighlights[4]}
                  </div>
                </div>
              </div>
            </div>

            {/* Right floating pills */}
            <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[260px] lg:block">
              {/* Pill 2 */}
              <div className="absolute left-44 top-[-18%]">
                <div className="flex items-center gap-4 rounded-full bg-white/95 px-7 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-md">
                  <div
                    className="h-10 w-10 shrink-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #D9B8FF 0%, #A855F7 55%, #7C3AED 100%)",
                      boxShadow: "0 0 25px rgba(168,85,247,0.45)",
                    }}
                  />
                  <div className="font-inter text-[15px] font-['Exo_2'] font-medium text-[#1B1B1B] whitespace-nowrap">
                    {chatbotHighlights[1]}
                  </div>
                </div>
              </div>

              {/* Pill 4 */}
              <div className="absolute left-70 top-[38%]">
                <div className="flex items-center gap-4 rounded-full bg-white/95 px-7 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-md">
                  <div
                    className="h-10 w-10 shrink-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #D9B8FF 0%, #A855F7 55%, #7C3AED 100%)",
                      boxShadow: "0 0 25px rgba(168,85,247,0.45)",
                    }}
                  />
                  <div className="font-inter text-[15px] font-['Exo_2'] font-medium text-[#1B1B1B] whitespace-nowrap">
                    {chatbotHighlights[3]}
                  </div>
                </div>
              </div>

              {/* Pill 6 */}
              <div className="absolute left-52 bottom-[1%]">
                <div className="flex items-center gap-4 rounded-full bg-white/95 px-7 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-md">
                  <div
                    className="h-10 w-10 shrink-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #D9B8FF 0%, #A855F7 55%, #7C3AED 100%)",
                      boxShadow: "0 0 25px rgba(168,85,247,0.45)",
                    }}
                  />
                  <div className="font-inter text-[15px] font-['Exo_2'] font-medium text-[#1B1B1B] whitespace-nowrap">
                    {chatbotHighlights[5]}
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop */}
            <div className="relative z-10 mt-8 sm:mt-0 w-full max-w-[90vw] sm:max-w-[700px] lg:max-w-[980px] translate-y-[22%] sm:translate-y-[8%] lg:translate-y-[16%]">
              {/* Outer Glow */}
              <div className="absolute inset-0 rounded-[32px] sm:rounded-[42px] bg-[#A855F7]/10 blur-3xl" />

              {/* Laptop Container */}
              <div className="relative overflow-hidden rounded-[24px] sm:rounded-[34px]">
                {/* Inner Shadow */}
                <div className="absolute inset-0 rounded-[24px] sm:rounded-[34px] ring-1 ring-white/10" />

                <Image
                  src="/images/chatbot.png"
                  alt="SAI chatbot preview"
                  width={1400}
                  height={900}
                  priority
                  className="relative z-10 w-full h-auto object-contain rounded-[24px] sm:rounded-[34px] select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f5fa] py-20 overflow-hidden">
        <div className="mx-auto w-full max-w-8xl px-6 lg:px-20">
          {/* TOP SECTION */}
          <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
            {/* LEFT CONTENT */}
            <div className="flex flex-col items-center text-center">
              {/* Badge */}
              <div className="rounded-full bg-[#efeff5] px-6 py-3 font-['Exo_2'] text-[13px] font-medium text-[#5e5e66]">
                How we detect?
              </div>

              {/* Heading */}
              <h2 className="mt-10 text-[28px] sm:text-[32px] font-['Exo_2'] font-normal leading-[1.2] text-[#1c1c1f]">
                Vision Inference Pipeline
              </h2>

              {/* Description */}
              <p className="mt-8 max-w-[700px] text-center font-['Exo_2'] text-[20px] font-light leading-normal text-[#808080]">
                Processes RTSP feeds through Triton-hosted YOLO models for
                person/vehicle/PPE/crane detections. This is the core perception
                layer that drives all downstream automation
              </p>

              {/* Camera Sensor */}
              <div className="mt-16 sm:mt-20 flex flex-col items-center">
                <div className="flex h-[42px] w-[42px] items-center justify-center">
                  <Image
                    src="/icons/camera-icon.png"
                    alt="Camera Icon"
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>

                <p className="mt-4 text-center font-['Exo_2'] text-[16px] font-medium leading-normal text-[#1B1B1B]">
                  Camera Sensors
                </p>

                <p className="mt-1 text-center font-['Exo_2'] text-[16px] font-normal leading-normal text-[#808080]">
                  6 Active as of now
                </p>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center">
              <div className="relative flex w-full items-center justify-center px-2 sm:px-6 py-6 sm:py-10">
                <Image
                  src="/images/cap-screen.png"
                  alt="dashboard"
                  width={760}
                  height={470}
                  className="w-full max-w-[760px] object-contain lg:scale-[1.02]"
                />
              </div>
            </div>
          </div>

          {/* BOTTOM SECTION */}
          <div className="mt-16 grid gap-20 lg:grid-cols-2 lg:gap-24">
            {/* LEFT */}
            <div className="flex flex-col items-center text-center">
              {/* Badge */}
              <div className="rounded-full font-['Exo_2'] bg-[#efeff5] px-6 py-3 text-[13px] font-normal text-[#5e5e66]">
                Smart Detect
              </div>

              {/* Heading */}
              <h3 className="mt-10 text-[28px] sm:text-[32px] font-['Exo_2'] font-normal leading-[1.2] text-[#1c1c1f]">
                Incident Intelligence Engine
              </h3>

              {/* Text */}
              <p className="mt-8 max-w-[700px] text-center font-['Exo_2'] text-[20px] font-light leading-normal text-[#808080]">
                Synchronizes incidents from violation sources and manages status
                transitions, acknowledgements, false-positive marking, notes,
                and SOP/report actions. This converts raw detections into
                managed operational incidents.
              </p>

              {/* Smart Incidents Management */}
              <div className="mt-10 flex flex-col items-center">
                <div className="flex h-[42px] w-[42px] items-center justify-center">
                  <Image
                    src="/icons/settings-icon.png"
                    alt="Settings Icon"
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain aspect-square"
                  />
                </div>

                <p className="mt-4 text-center font-['Exo_2'] text-[16px] font-medium leading-normal text-[#1B1B1B]">
                  Smart Incidents Management
                </p>

                <p className="mt-1 text-center font-['Exo_2'] text-[16px] font-normal leading-normal text-[#808080]">
                  AI based detection with manual interventions
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col items-center text-center">
              {/* Badge */}
              <div className="rounded-full bg-[#efeff5] px-6 py-3 font-['Exo_2'] text-[13px] font-medium text-[#5e5e66]">
                Multi Sensor System
              </div>

              {/* Heading */}
              <h3 className="mt-14 text-[28px] sm:text-[32px] font-normal font-['Exo_2'] leading-[1.2] text-[#1c1c1f]">
                Sensor Telemetry & Monitoring
              </h3>

              {/* Text */}
              <p className="mt-8 max-w-[700px] text-center font-['Exo_2'] text-[20px] font-light leading-normal text-[#808080]">
                Aggregates intrusion, sound, smoke, temperature, and
                environmental telemetry from multiple sensor types. It adds
                context beyond vision-only surveillance for stronger safety
                situational awareness
              </p>

              {/* Features */}
              <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-12">
                {/* Fire Detection */}
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-10 w-10 items-center justify-center">
                    <Image
                      src="/icons/fire-icon.png"
                      alt="Fire Icon"
                      width={24}
                      height={24}
                      className="h-6 w-6 object-contain aspect-square"
                    />
                  </div>

                  <p className="mt-4 text-center font-['Exo_2'] text-[16px] font-medium leading-normal text-[#1B1B1B]">
                    Fire Detection
                  </p>

                  <p className="mt-1 text-center font-['Exo_2'] text-[16px] font-normal leading-normal text-[#808080]">
                    Protect before cause
                  </p>
                </div>

                {/* Noise Detection */}
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-10 w-10 items-center justify-center">
                    <Image
                      src="/icons/noise-icon.png"
                      alt="Noise Icon"
                      width={24}
                      height={24}
                      className="h-6 w-6 object-contain aspect-square"
                    />
                  </div>

                  <p className="mt-4 text-center font-['Exo_2'] text-[16px] font-medium leading-normal text-[#1B1B1B]">
                    Noise Detection
                  </p>

                  <p className="mt-1 text-center font-['Exo_2'] text-[16px] font-normal leading-normal text-[#808080]">
                    Manage noise levels
                  </p>
                </div>

                {/* Temperature Detection */}
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-10 w-10 items-center justify-center">
                    <Image
                      src="/icons/temp-icon.png"
                      alt="Temperature Icon"
                      width={24}
                      height={24}
                      className="h-6 w-6 object-contain aspect-square"
                    />
                  </div>

                  <p className="mt-4 text-center font-['Exo_2'] text-[16px] font-medium leading-normal text-[#1B1B1B]">
                    Temperature Detection
                  </p>

                  <p className="mt-1 text-center font-['Exo_2'] text-[16px] font-normal leading-normal text-[#808080]">
                    Inform radical activities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectCTA
        data={{
          backgroundImage: "/images/cta.png",
          foregroundImage: "/rectangle41.svg",
          title: "Secure Your Organization Now",
          description:
            "Industries, Schools, Hospitals, etc. no matter where you work at, our smart intelligence covers everything",
          buttonText: "Connect Now",
          buttonLink: "/contact",
        }}
      />
    </main>
  );
}
