import Image from "next/image";
import Link from "next/link";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import CtaSection from "@/components/CtaSection";
import ProjectFeatures from "@/components/projects/ProjectFeatures";
import ProjectCTA from "@/components/projects/ProjectCTA";
import {
  neurogenFlowSteps,
  neurogenKeyFunctionalities,
  neurogenProductCards,
} from "@/data/neurogen";

export const metadata = {
  title: "NeuroGen | NeuBodhi",
  description:
    "NeuroGen is an advanced platform for predictive maintenance, anomaly detection, and remaining useful life estimation across generator sets.",
};

export default function NeurogenPage() {
  return (
    <main className="w-full bg-[#f8f8ff] itemas-start">
      {/* Hero */}
      <section className="relative max-h-[380px] sm:max-h-[750px] w-full overflow-hidden bg-gradient-to-b from-[#f8f8ff] from-0% via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#def2fb] to-100%">
        <Link
          href="/projects"
          className="absolute left-4 top-[28px] z-20 flex items-center gap-2 rounded-xl bg-[rgba(245,248,255,0.2)] p-3 sm:left-20"
        >
          <Image
            src="/images/neurogen/back-arrow.svg"
            alt=""
            width={18}
            height={18}
            aria-hidden
          />
          <span className="font-['Exo_2'] text-base font-medium text-[#1b1b1b]">
            Back
          </span>
        </Link>

        <div className="relative mx-auto max-w-[1280px] px-4 pt-[106px] sm:px-0">
          <p className="text-center font-['Orbitron'] text-2xl font-normal text-[#1b1b1b] sm:text-[32px]">
            DATA EXTRACTOR
          </p>

          <h1 className="mt-4 bg-gradient-to-r from-[#1b1b1b] to-[#6c5a9d] bg-clip-text text-center font-['Orbitron'] text-5xl font-bold leading-none text-transparent sm:text-8xl lg:text-[150px]">
            NEUROGEN
          </h1>

          <div className="relative mx-auto h-[260px] w-full max-w-[984px] sm:h-[685px] bottom-2 lg:bottom-10">
            <Image
              src="/images/neurogen/hero-laptop.png"
              alt="NeuroGen dashboard on laptop"
              fill
              className="object-cover object-start"
              priority
            />
          </div>

          
        </div>
      </section>

      {/* What is NeuroGen */}
      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center gap-2">
          <h2 className="text-center font-['Orbitron'] text-3xl font-normal text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
            What is a <span className="font-semibold">NeuroGen</span>?
          </h2>
          <div className="h-1 w-[22px] rounded-[40px] bg-[#1b1b1b]" />
          <p className="mt-6 text-center font-['Exo_2'] text-lg font-light leading-[1.6] text-[#808080] sm:text-[21px]">
            NeuroGen is an advanced platform for predictive maintenance, anomaly
            detection, and remaining useful life (RUL) estimation across generator
            sets. It continuously monitors key metrics — power output, line
            voltages, currents, and other telemetry — and uses IoT connectivity
            with advanced sensors to detect anomalies in real time, predict
            potential failures, and estimate equipment lifespan. An intuitive
            dashboard delivers real-time alerts and performance analytics, while
            cloud-based remote monitoring enables proactive maintenance scheduling
            that cuts unplanned downtime and boosts asset reliability.
          </p>
        </div>
      </section>

      {/* Core Capabilities */}
      <div className="pt-20">
        <CapabilitiesSection />
      </div>

      {/* What We Brought To The Product */}
      <div className="pt-20">
      <ProjectFeatures
  data={{
    heading: "What We Brought To The Product?",
    description:
      "We turned raw genset telemetry into a predictive decision-support platform. Instead of reacting to breakdowns, teams see anomalies as they emerge, get a remaining-useful-life estimate for every unit, and schedule maintenance proactively — cutting unplanned downtime while improving reliability, efficiency, and the lifespan of critical assets.",
    backgroundImage: "/rectangle23.svg",
    cards: neurogenProductCards,
  }}
/>
</div>

      {/* Like Never Before */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-[1057px] flex-col items-center">
          <p className="text-center font-['Exo_2'] text-xl font-light leading-[1.45] text-[#808080]">
            Track Genset Data
          </p>
          <h2 className="text-center font-['Exo_2'] text-5xl font-light leading-[1.45] text-[#1b1b1b] sm:text-8xl lg:text-[128px]">
            Like Never Before
          </h2>

          <div className="relative h-[300px] w-full max-w-[1011px] sm:h-[600px]">
            <Image
              src="/images/neurogen/dashboard-laptop.png"
              alt="NeuroGen monitoring dashboard"
              fill
              className="object-cover object-start"
            />
          </div>

          <p className="text-center font-['Exo_2'] text-lg lg:text-xl font-light text-[#808080]">
            NeuroGen monitoring dashboard — live genset telemetry, anomaly flags,
            and RUL estimates in one view
          </p>
        </div>
      </section>

      {/* From signal to scheduled action */}
      <section className="w-full bg-[#1b1b1b] px-4 py-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-11">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="rounded-[24px] bg-[#f3f3ff] p-4">
              <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
                How NeuroGen Works?
              </p>
            </div>
            <h2 className="font-['Orbitron'] text-3xl font-semibold leading-[1.18] text-[#f8f8ff] sm:text-4xl">
              From signal to scheduled action
            </h2>
            <p className="max-w-[760px] font-['Exo_2'] text-base font-light leading-[1.5] text-[#b7b7b7] sm:text-[17px]">
              NeuroGen closes the loop between live genset telemetry and proactive
              maintenance — turning raw signals into decisions before failures
              occur.
            </p>
          </div>

          <div className="w-full overflow-x-auto">
            <div className="relative min-w-[1280px] px-4">
              <div className="absolute left-[134px] top-[27px] h-0.5 w-[202px] bg-[#3a3c96]" />
              <div className="absolute left-[404px] top-[27px] h-0.5 w-[202px] bg-[#3a3c96]" />
              <div className="absolute left-[674px] top-[27px] h-0.5 w-[202px] bg-[#3a3c96]" />
              <div className="absolute left-[944px] top-[27px] h-0.5 w-[202px] bg-[#3a3c96]" />

              <div className="flex justify-between">
                {neurogenFlowSteps.map((step) => (
                  <FlowStep key={step.number} {...step} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Functionalities */}
      <section className="w-full px-4 py-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center gap-[42px]">
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-center font-['Orbitron'] text-3xl font-normal text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
              Key Functionalities
            </h2>
            <div className="h-1 w-[22px] rounded-[40px] bg-[#1b1b1b]" />
          </div>

          <div className="flex w-full flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {neurogenKeyFunctionalities.slice(0, 2).map((block) => (
                <FunctionalityBlock key={block.label} {...block} />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {neurogenKeyFunctionalities.slice(2, 4).map((block) => (
                <FunctionalityBlock key={block.label} {...block} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="pb-20">
        <CtaSection />
      </div>
    </main>
  );
}

function ProductStatCard({ value, valueSize, text, variant, py }) {
  const isPrimary = variant === "primary";

  return (
    <div
      className={`flex h-[272px] w-full max-w-[238px] flex-col justify-center rounded-[32px] px-6 ${
        isPrimary ? "bg-[#484ab8] text-[#f8f8ff]" : "bg-[#f8f8ff] text-[#1b1b1b]"
      }`}
    >
      <p
        className={`font-['Orbitron'] leading-tight ${
          valueSize === "title"
            ? "text-[48px] leading-normal"
            : valueSize === "statWide"
              ? "text-[54px]"
              : "text-[64px]"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-4 font-['Exo_2'] font-light leading-[1.4] ${
          isPrimary ? "text-2xl leading-[30px]" : "text-xl sm:text-2xl sm:leading-[30px]"
        }`}
      >
        {text}
      </p>
    </div>
  );
}

function FlowStep({ number, title, description }) {
  return (
    <div className="flex w-[200px] flex-col items-center text-center">
      <div className="relative size-14">
        <Image
          src="/images/neurogen/Ellipse.svg"
          alt=""
          fill
          aria-hidden
        />
        <span className="absolute inset-0 flex items-center justify-center font-['Orbitron'] text-base font-semibold text-[#1b1b1b]">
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

function FunctionalityBlock({ label, title, items }) {
  return (
    <div className="min-h-[267px] rounded-3xl border border-[#e3e3e3] bg-[#f8f8ff] p-9">
      <p className="font-['Orbitron'] text-xs tracking-[0.48px] text-[#808080]">
        {label}
      </p>
      <h3 className="mt-4 font-['Orbitron'] text-2xl font-semibold leading-[1.15] text-[#1b1b1b]">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <span className="size-[7px] shrink-0 rounded-full bg-[#1b1b1b]" />
            <span className="font-['Exo_2'] text-base font-normal leading-[1.3] text-[#3a3a3a]">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
