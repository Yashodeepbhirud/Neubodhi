"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CtaSection from "@/components/CtaSection";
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
  return (
    <main className="w-full bg-[#f8f8ff]">
      <HeroSection />
      <IntroSection />
      <WhyChangeSection />
      <StatsSection />
      <ApproachSection />
      <ArchitectureSection />
      <StatementSection />
      <CoreModulesSection />
      <MonitoringSection />
      <OutcomesSection />
      <div className="pb-20">
        <CtaSection
          title={nmesCta.title}
          description={nmesCta.description}
          backgroundImage={nmesCta.backgroundImage}
        />
      </div>
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#f8f8ff] from-0% via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#def2fb] to-100%">
      <Link
        href="/projects"
        className="absolute left-4 top-[28px] z-20 flex items-center gap-2 rounded-xl bg-[rgba(245,248,255,0.2)] p-3 sm:left-20"
      >
        <span className="font-['Exo_2'] text-base font-medium text-[#1b1b1b]">
          ← Back
        </span>
      </Link>

      <div className="relative mx-auto max-w-[1280px] px-4 pt-[106px] sm:px-20">
        <p className="text-center font-['Orbitron'] text-2xl font-normal text-[#1b1b1b] sm:text-[32px]">
          {nmesHero.eyebrow}
        </p>

        <h1 className="mt-4 bg-gradient-to-r from-[#1b1b1b] to-[#689d5a] bg-clip-text text-center font-['Orbitron'] text-5xl font-bold leading-none text-transparent sm:text-8xl lg:text-[150px]">
          {nmesHero.title}
        </h1>

        <div className="relative mx-auto mt-4 h-[260px] w-full max-w-[846px] sm:h-[580px]">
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
    <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-2">
        <h2 className="text-center font-['Orbitron'] text-3xl font-normal text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
          {nmesIntro.heading}{" "}
          <span className="font-semibold">{nmesIntro.headingBold}</span>?
        </h2>
        <div className="h-1 w-[22px] rounded-[40px] bg-[#1b1b1b]" />
        <p className="mt-6 max-w-[1280px] text-center font-['Exo_2'] text-lg font-light leading-[1.6] text-[#808080] sm:text-[21px] sm:leading-[33.6px]">
          {nmesIntro.body}
        </p>
      </div>
    </section>
  );
}

function WhyChangeSection() {
  return (
    <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
      <div className="mx-auto max-w-[1280px]">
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

function StatsSection() {
  return (
    <section className="relative w-full bg-[#1b1b1b] px-4 py-20 sm:px-6 lg:px-20 overflow-hidden">
      <div className="relative mx-auto max-w-[1280px]">
        <div className="mb-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-6">
            <h2 className="font-['Orbitron'] text-3xl font-normal leading-[1.15] text-[#f8f8ff] sm:text-4xl">
              {nmesStats.title}
            </h2>
            <p className="font-['Exo_2'] text-lg font-extralight leading-[1.55] text-[#e9eaff] sm:text-2xl">
              {nmesStats.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {nmesStats.stats.map((stat, idx) => (
              <div
                key={idx}
                className={`flex flex-col gap-4 rounded-3xl px-6 py-8 ${
                  idx === 1
                    ? "bg-[#484ab8] text-[#f8f8ff]"
                    : "bg-[#f8f8ff] text-[#1b1b1b]"
                }`}
              >
                <div className="font-['Orbitron'] text-5xl font-semibold">
                  <span>{stat.value}</span>
                  <span className="text-xl">{stat.unit}</span>
                </div>
                <p
                  className={`font-['Exo_2'] text-sm font-light leading-[1.4] ${
                    idx === 1 ? "text-[#f8f8ff]" : "text-[#1b1b1b]"
                  }`}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ApproachSection() {
  return (
    <section className="w-full px-4 py-20 sm:px-6 lg:px-20">
      <div className="mx-auto max-w-[1280px]">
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
    <section className="w-full bg-[#1b1b1b] px-4 py-20 sm:px-6 lg:px-20">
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
          <div className="relative min-w-[1280px] px-4">
            <div className="absolute left-[134px] top-[27px] h-0.5 w-[202px] bg-[#7e80d6]" />
            <div className="absolute left-[404px] top-[27px] h-0.5 w-[202px] bg-[#7e80d6]" />
            <div className="absolute left-[674px] top-[27px] h-0.5 w-[202px] bg-[#7e80d6]" />
            <div className="absolute left-[944px] top-[27px] h-0.5 w-[202px] bg-[#7e80d6]" />
            <div className="absolute left-[1214px] top-[27px] h-0.5 w-[50px] bg-[#7e80d6]" />

            <div className="flex justify-between">
              {nmesArchitecture.steps.map((step) => (
                <FlowStep key={step.number} {...step} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowStep({ number, title, description }) {
  return (
    <div className="flex w-[200px] flex-col items-center text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-[#f8f8ff]">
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
    <section className="w-full px-4 py-20 sm:px-6 lg:px-20">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-8 text-center">
        <h2 className="font-['Orbitron'] text-4xl font-semibold leading-[1.5] text-[#1b1b1b] sm:text-6xl lg:text-8xl">
          {nmesStatement.line1}
          <span className="mt-2 block">{nmesStatement.line2}</span>
        </h2>
      </div>
    </section>
  );
}

function CoreModulesSection() {
  return (
    <section className="w-full px-4 py-20 sm:px-6 lg:px-20">
      <div className="mx-auto max-w-[1280px]">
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
    <section className="w-full px-4 py-20 sm:px-6 lg:px-20">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-9">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-['Orbitron'] text-3xl font-semibold text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
            {nmesMonitoring.title}
          </h2>
          <p className="max-w-[1280px] font-['Exo_2'] text-lg font-light leading-[1.6] text-[#808080] sm:text-[17px] sm:leading-[27.2px]">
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
    <section className="w-full bg-[#1b1b1b] px-4 py-20 sm:px-6 lg:px-20">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-8">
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

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
      </div>
    </section>
  );
}
