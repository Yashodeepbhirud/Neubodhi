"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import CtaSection from "@/components/CtaSection";
import ProjectFeatures from "@/components/projects/ProjectFeatures";
import {
  nmesHero,
  nmesIntro,
  nmesWhyChange,
  nmesStats,
  nmesApproach,
  nmesArchitecture,
  nmesCoreModules,
  nmesMonitoring,
  nmesOutcomes,
  nmesStatement,
  nmesCta,
} from "@/data/retrofitting";

export default function RetrofittingPage() {
  const [isDarkSection, setIsDarkSection] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const darkSections = document.querySelectorAll(".dark-section");
      let inDark = false;
      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 60 && rect.bottom >= 60) {
          inDark = true;
        }
      });
      setIsDarkSection(inDark);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
   <main className="w-full bg-[#f8f8ff] overflow-x-hidden">
      <HeroSection isDarkSection={isDarkSection} />
      <IntroSection />
      <WhyChangeSection />
   <section className="dark-section pt-20">
  <ProjectFeatures
    data={{
      heading: nmesStats.title,
      description: nmesStats.description,
      backgroundImage: "/rectangle23.svg",
      cards: nmesStats.stats,
    }}
  />
</section>
      <ApproachSection />
      <ArchitectureSection />
      <StatementSection />
      <CoreModulesSection />
      <MonitoringSection />
      <OutcomesSection />
    <div className="pt-20 pb-20">
  <CtaSection
    title={nmesCta.title}
    description={nmesCta.description}
    backgroundImage={nmesCta.backgroundImage}
  />
</div>
    </main>
  );
}

function HeroSection({ isDarkSection }) {
  return (
   <section className="relative w-full overflow-visible bg-gradient-to-b from-[#f8f8ff] from-0% via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#def2fb] to-100% px-5 sm:px-10 lg:px-[80px]">
      <Link
        href="/projects"
    className={`fixed left-4 top-[70px] z-40 flex items-center gap-2 rounded-xl p-3 backdrop-blur-sm transition-all duration-300 sm:left-20 ${
          isDarkSection
            ? "bg-[rgba(30,30,30,0.7)] text-white"
            : "bg-[rgba(245,248,255,0.8)] text-[#1b1b1b]"
        }`}
      >
        <span className={`font-['Exo_2'] text-base font-medium ${
          isDarkSection ? "text-[#f8f8ff]" : "text-[#1b1b1b]"
        }`}>
          ← Back
        </span>
      </Link>

<div className="w-full px-5 sm:px-10 lg:px-[80px] pt-[106px]">
  <p className="text-center font-['Orbitron'] text-2xl font-normal text-[#1b1b1b] sm:text-[32px]">
    {nmesHero.eyebrow}
  </p>
</div>

<div className="w-full">
 <h1
  //className="w-full text-[2rem] sm:text-[4rem] md:text-[5rem] lg:text-[4.3rem] sm:scale-x-[1.0] lg:scale-x-[1.50]  leading-[0.14] sm:leading-[0.8]   bg-gradient-to-r from-[#1b1b1b] to-[#689d5a] bg-clip-text text-center font-['Orbitron'] font-bold leading-tight text-transparent"
 className="w-full bg-gradient-to-r from-[#1b1b1b] to-[#689d5a] bg-clip-text text-left font-['Orbitron'] font-bold leading-none text-transparent"
style={{ fontSize: 'clamp(1.5rem, 10.1vw, 10rem)' }}
>
    {nmesHero.title}
  </h1>
</div>

<div className="relative w-full px-5 sm:px-10 lg:px-[80px]">
  <div className="relative mx-auto mt-[-20px] sm:mt-[-40px] lg:mt-[-80px] h-[180px] w-full max-w-[846px] sm:h-[380px] lg:h-[600px]">
          <Image
            src={nmesHero.boatImage}
            alt="NMES electric boat render"
            fill
            className="object-contain object-center"
            priority
          />
        </div>
      </div>
    </section>
  );
}

function IntroSection() {
  return (
   <section className="w-full px-5 sm:px-10 lg:px-[80.10px] pt-20">
     <div className="flex w-full flex-col items-center gap-2">
        <h2 className="text-center font-['Orbitron'] text-3xl font-normal text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
          {nmesIntro.heading}{" "}
          <span className="font-semibold">{nmesIntro.headingBold}</span>?
        </h2>
        <div className="h-1 w-[20px] rounded-[40px] bg-[#1b1b1b]" />
      <p className="w-full text-center font-['Exo_2'] text-xl font-light leading-8 text-zinc-500">
          {nmesIntro.body}
        </p>
      </div>
    </section>
  );
}

function WhyChangeSection() {
  return (
   <section className="w-full px-5 sm:px-10 lg:px-[80px] pt-20">
     <div className="w-full">
        <div className="mb-8 flex justify-center">
          <div className="rounded-[24px] bg-[#f3f3ff] px-4 py-4">
            <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
              {nmesWhyChange.badge}
            </p>
          </div>
        </div>

        <h2 className="text-center font-['Orbitron'] text-3xl font-semibold leading-[1.2] text-[#1b1b1b] sm:text-[40px]">
          {nmesWhyChange.title}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nmesWhyChange.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 rounded-2xl border border-[#e3e3e3] bg-[#f8f8ff] px-[22px] py-6"
            >
              <div className="flex size-[46px] items-center justify-center rounded-xl border border-[#dddef7] bg-[#f3f3ff]">
                <div className="size-[18px] rounded-[5px] bg-[#1b1b1b]" />
              </div>
              <p className="font-['Exo_2'] text-[17px] font-medium leading-[1.2] text-[#1b1b1b]">
                {item.title}
              </p>
              <p className="font-['Exo_2'] text-sm font-light leading-[1.45] text-[#808080]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


   

function ApproachSection() {
  return (
  <section className="w-full px-5 sm:px-10 lg:px-[80px] py-20">
     <div className="w-full">
        <div className="mb-8 flex flex-col items-center gap-8">
          <div className="rounded-[24px] bg-[#f3f3ff] px-4 py-4">
            <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
              {nmesApproach.badge}
            </p>
          </div>

          <div className="text-center">
            <h2 className="font-['Orbitron'] text-3xl font-medium leading-[1.15] text-[#1b1b1b] sm:text-[40px]">
              {nmesApproach.title}
            </h2>
            <div className="mt-2 flex justify-center">
              <div className="h-1 w-[22px] rounded-[40px] bg-[#1b1b1b]" />
            </div>
          </div>

          <p className="max-w-[1280px] text-center font-['Exo_2'] text-lg font-light leading-[1.52] text-[#808080] sm:text-[20px]">
            {nmesApproach.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {nmesApproach.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 rounded-2xl border border-[#e3e3e3] bg-[#f8f8ff] px-[22px] py-6"
            >
              <div className="flex size-[46px] items-center justify-center rounded-xl border border-[#dddef7] bg-[#f3f3ff]">
                <div className="size-[18px] rounded-[5px] bg-[#1b1b1b]" />
              </div>
              <p className="font-['Exo_2'] text-[17px] font-medium leading-[1.2] text-[#1b1b1b]">
                {item.title}
              </p>
              <p className="font-['Exo_2'] text-sm font-light leading-[1.45] text-[#808080]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArchitectureSection() {
  return (
 <section className="dark-section w-full bg-[#1b1b1b] px-5 sm:px-10 lg:px-[80px] py-20">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-11">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="rounded-[24px] bg-[#f3f3ff] p-4">
            <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
              {nmesArchitecture.badge}
            </p>
          </div>
          <h2 className="font-['Orbitron'] text-3xl font-semibold leading-[1.18] text-[#f8f8ff] sm:text-4xl">
            {nmesArchitecture.title}
          </h2>
          <p className="max-w-[760px] font-['Exo_2'] text-base font-light leading-[1.5] text-[#b7b7b7] sm:text-[17px]">
            {nmesArchitecture.description}
          </p>
        </div>

      <div className="w-full overflow-x-auto">
  <div className="relative flex flex-row min-w-[1200px] items-start justify-between px-4">
    <div className="absolute left-[90px] right-[90px] top-[27px] h-0.5 bg-[#7e80d6]" />
    {nmesArchitecture.steps.map((step) => (
      <div key={step.number} className="flex flex-col items-center w-full">
        <FlowStep {...step} />
      </div>
    ))}
  </div>
</div>
      </div>
    </section>
  );
}

function FlowStep({ number, title, description }) {
  return (
    <div className="relative z-10 flex w-full lg:w-[200px] flex-col items-center text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-[#f8f8ff] ring-4 ring-[#1b1b1b]">
        <span className="font-['Orbitron'] text-base font-semibold text-[#1b1b1b]">
          {number}
        </span>
      </div>
      <p className="mt-6 font-['Orbitron'] text-lg font-semibold text-[#f8f8ff]">
        {title}
      </p>
      <p className="mt-2 font-['Exo_2'] text-[13px] font-light leading-[1.45] text-[#b7b7b7]">
        {description}
      </p>
    </div>
  );
}

function StatementSection() {
  return (
  <section className="w-full px-5 sm:px-10 lg:px-[80px] pt-20 pb-10">
     <div className="flex w-full flex-col items-center gap-8 text-center">
     <h2 className="w-full text-center  font-['Orbitron'] text-2xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl lg:leading-[72px]">
  {nmesStatement.line1} {nmesStatement.line2}
</h2>

       {/* Placeholder for upcoming image/video */}
  <div className="mt-[46px] w-full h-[525px] rounded-2xl bg-zinc-300" />
      </div>
    </section>
  );
}
function CoreModulesSection() {
  return (
 <section className="w-full px-5 sm:px-10 lg:px-[80px] pt-10 pb-20">
     <div className="w-full">
        <div className="mb-8 flex justify-center">
          <div className="rounded-[24px] bg-[#f3f3ff] px-4 py-4">
            <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
              {nmesCoreModules.badge}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nmesCoreModules.modules.map((module) => (
            <div
              key={module.title}
              className="flex flex-col gap-3 rounded-2xl border border-[#e3e3e3] bg-[#f8f8ff] px-6 py-7"
            >
              <div className="flex size-[48px] items-center justify-center rounded-xl border border-[#dddef7] bg-[#f3f3ff]">
                <div className="size-[20px] rounded-[6px] bg-[#1b1b1b]" />
              </div>
              <p className="font-['Exo_2'] text-[16px] font-medium leading-[1.2] text-[#1b1b1b]">
                {module.title}
              </p>
              <p className="font-['Exo_2'] text-sm font-light leading-[1.5] text-[#808080]">
                {module.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MonitoringSection() {
  return (
  <section className="w-full px-5 sm:px-10 lg:px-[80px] py-20">
     <div className="flex w-full flex-col items-center gap-9">
        <div className="flex flex-col items-center gap-4 text-center">
       <h2 className="w-full max-w-[900px] text-center font-['Exo_2'] text-3xl font-semibold leading-tight text-zinc-900 sm:text-4xl lg:text-6xl lg:leading-[76.80px]">
  {nmesMonitoring.title}
</h2>
        <p className="w-full font-['Exo_2'] text-lg font-light leading-[1.6] text-[#808080] sm:text-[17px] sm:leading-[27.2px]">
            {nmesMonitoring.description}
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {nmesMonitoring.features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-2 rounded-2xl border border-[#e3e3e3] bg-[#f8f8ff] px-[18px] py-[22px]"
            >
              <div className="h-1 w-[28px] rounded-[2px] bg-[#1b1b1b]" />
              <p className="font-['Exo_2'] text-[16px] font-semibold leading-[1.2] text-[#1b1b1b]">
                {feature.title}
              </p>
              <p className="font-['Exo_2'] text-xs font-light leading-[1.4] text-[#808080]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OutcomesSection() {
  return (
<section className="dark-section w-full bg-[#1b1b1b] px-5 sm:px-10 lg:px-[80px] py-20">
    <div className="flex w-full flex-col items-center gap-8">
        <div className="rounded-[24px] bg-[#f3f3ff] px-4 py-4">
          <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
            {nmesOutcomes.badge}
          </p>
        </div>

        <h2 className="text-center font-['Orbitron'] text-3xl font-semibold leading-[1.2] text-[#f8f8ff] sm:text-[34px]">
          {nmesOutcomes.title}
        </h2>

        <p className="max-w-[900px] text-center font-['Exo_2'] text-base font-light leading-[1.52] text-[#969696] sm:text-[18px]">
          {nmesOutcomes.description}
        </p>

        {/* 4 outcome cards */}
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {nmesOutcomes.outcomes.map((outcome) => (
            <div
              key={outcome.title}
              className="flex flex-col gap-3 rounded-2xl border border-[#e3e3e3] bg-[#f8f8ff] px-6 py-7"
            >
              <div className="flex size-[46px] items-center justify-center rounded-xl border border-[#dddef7] bg-[#f3f3ff]">
                <div className="size-[18px] rounded-[5px] bg-[#1b1b1b]" />
              </div>
              <p className="font-['Exo_2'] text-[17px] font-medium leading-[1.22] text-[#1b1b1b]">
                {outcome.title}
              </p>
              <p className="font-['Exo_2'] text-sm font-light leading-[1.48] text-[#808080]">
                {outcome.description}
              </p>
            </div>
          ))}
        </div>

     {/* Fuel cost comparison chart */}
<div className="w-full rounded-[20px] bg-slate-50 px-4 py-6 sm:px-9 sm:py-8 outline outline-1 outline-offset-[-1px] outline-neutral-200 flex flex-col gap-6">
  <p className="font-['Exo_2'] text-base font-medium text-zinc-900">
    Operating fuel cost — Conventional vs NMES
  </p>

  {/* Conventional fuel row */}
  <div className="flex flex-col gap-2">
    <div className="flex items-center justify-between">
      <span className="font-['Exo_2'] text-sm font-normal text-zinc-600">Conventional fuel</span>
      <span className="font-['Exo_2'] text-sm font-semibold text-neutral-400">100%</span>
    </div>
    <div className="h-7 w-full rounded-2xl bg-zinc-400" />
  </div>

  {/* NMES electric row */}
  <div className="flex flex-col gap-2">
    <div className="flex items-center justify-between">
      <span className="font-['Exo_2'] text-sm font-normal text-zinc-600">NMES electric</span>
      <span className="font-['Exo_2'] text-sm font-semibold text-indigo-700">≈ 20%</span>
    </div>
    <div className="relative h-7 w-full rounded-2xl bg-neutral-200">
      <div className="absolute left-0 top-0 h-7 w-[20%] rounded-2xl bg-indigo-700" />
    </div>
  </div>

  <p className="font-['Exo_2'] text-sm font-light text-zinc-500">
    Up to ~80% reduction in operating fuel cost by replacing diesel and petrol with solar-assisted electric propulsion.
  </p>
</div>

      </div>
    </section>
  );
}
