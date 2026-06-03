import Image from "next/image";
import Link from "next/link";
import CapabilitiesSection from "@/components/projects/CapabilitiesSection";
import ProjectFeatures from "@/components/projects/ProjectFeatures";
import CtaSection from "@/components/projects/CtaSection";
import { CapabilityCard } from "@/components/projects/CapabilitiesSection";
import Feature from "@/components/projects/Feature";
import FlowSection from "@/components/projects/FlowSection";
import {
  gbasApproachCards,
  gbasArchitectureSteps,
  gbasChallengeCards,
  gbasCoreProductFeatures,
  gbasModules,
  gbasProductCards,
} from "@/data/gbas";

export const metadata = {
  title: "GBAS | NeuBodhi",
  description:
    "GBAS is an autonomous unmanned ground vehicle platform for real-time terrain-aware operation and safe off-road autonomy.",
};

export default function GBASPage() {

  return (
    <main className="w-full bg-[#f8f8ff]">
      {/* Hero */}
      <section className="relative  max-h-[560px] sm:max-h-[890px] w-full overflow-hidden bg-gradient-to-b from-[#f8f8ff] via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#d4d4d4]">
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

        <div className="mx-auto flex max-w-[1280px] flex-col items-center px-4 pb-4 pt-[106px] sm:px-0">
          <p className="text-center font-['Orbitron'] text-2xl text-[#1b1b1b] sm:text-[32px]">
            Ground Based Automation System
          </p>
          <h1 className="mt-4 bg-gradient-to-r from-[#1b1b1b] via-[#5d3535] via-[61.326%] to-[#898989] bg-clip-text text-center font-['Orbitron'] text-5xl font-bold leading-none text-transparent sm:text-8xl lg:text-[150px]">
            GBAS
          </h1>
          <div className="relative mt-2 h-[480px] w-full max-w-[1040px] sm:h-[720px]">
            <Image
              src="/images/boat3.svg"
              alt="GBAS vehicle"
              fill
              className="object-contain object-center -translate-y-32 sm:-translate-y-34 -rotate-2 sm:-rotate-6"
              priority
            />
          </div>
        </div>
      </section>

      {/* What is GBAS */}
      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center gap-2">
          <h2 className="text-center font-['Orbitron'] text-3xl text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
            What is a <span className="font-semibold">GBAS</span>?
          </h2>
          <div className="h-1 w-[22px] rounded-[40px] bg-[#1b1b1b]" />
          <p className="mt-6 text-center font-['Exo_2'] text-lg font-light leading-[1.6] text-[#808080] sm:text-[21px]">
            GBAS is an autonomous unmanned ground vehicle (UGV) platform
            engineered to navigate and operate across unstructured, uneven, and
            off-road terrain without continuous human control. It executes
            pre-planned missions autonomously — perceiving its surroundings,
            assessing whether the ground ahead is traversable, and planning safe
            paths in real time. The platform unifies environment perception,
            terrain analysis, localization and mapping, route planning, and
            vehicle control into a single autonomy stack for patrol,
            reconnaissance, monitoring, and logistics-style missions over terrain
            that is difficult or hazardous for crewed vehicles.
          </p>
        </div>
      </section>

      {/* Core Approach */}
      <section className="pt-20">
        <CapabilitiesSection
          tag="Core Approach"
          title="Reason about the ground, not just the obstacles"
          description="GBAS combines real-time perception with terrain-aware reasoning — understanding not just where obstacles are, but whether the ground ahead can be safely driven on — and fuses it into one autonomy stack with a human always in the loop."
          capabilities={gbasApproachCards}
        />
      </section>

      {/* Challenge */}
      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center gap-9">
          <div className="rounded-[24px] bg-[#f3f3ff] p-4">
            <p className="font-['Exo_2'] text-sm text-[#1b1b1b]">The Challenge</p>
          </div>
          <h2 className="text-center font-['Orbitron'] text-3xl sm:text-4xl text-[#1b1b1b] sm:text-[40px] leading-[38px] sm:leading-[49px]">
            Why rough terrain breaks conventional ground vehicles
          </h2>
          <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-6">
            {gbasChallengeCards.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] border border-[#e3e3e3] px-7 py-7"
              >
                <div className="mb-[14px] h-1 w-10 rounded bg-[#1b1b1b]" />
                <h3 className="font-['Exo_2'] text-2xl font-medium text-[#1b1b1b]">
                  {item.title}
                </h3>
                <p className="mt-[14px] font-['Exo_2'] text-base font-light leading-[1.5] text-[#808080]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image */}
      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto max-w-8xl overflow-hidden rounded-2xl border border-[#2a2c44] bg-[#0c0d18] shadow-[0px_18px_46px_-12px_rgba(13,13,26,0.25)]">
          <div className="flex h-11 items-center justify-between bg-[#16182e] px-4">
            <div className="flex items-center gap-3">
              <span className="size-[10px] rounded-full bg-[#3fb37f]" />
              <p className="font-['Exo_2'] text-xs font-medium text-[#f8f8ff]">
                GBAS · Perception View
              </p>
            </div>
            <div className="hidden items-center gap-4 md:flex">
              <LegendDot color="#7acb76" label="Drivable" />
              <LegendDot color="#e0a21e" label="Caution" />
              <LegendDot color="#d67f7f" label="Impassable" />
              <LegendDot color="#3fb37f" label="LIVE" />
            </div>
          </div>
          <div className="relative h-[540px] bg-[#0c0d18]">
            <div className="absolute inset-[22px] rounded-lg border border-[#21243a] bg-[linear-gradient(180deg,#111328_0%,#0c0d18_100%)]" />
            <div className="absolute inset-[34px] opacity-50 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:80px_80px]" />
            <svg
              className="absolute inset-[34px] h-[470px] w-[calc(100%-68px)]"
              viewBox="0 0 1200 470"
              preserveAspectRatio="none"
            >
              <polyline
                points="60,390 260,240 430,200 630,290 860,120 1090,70"
                fill="none"
                stroke="#494db9"
                strokeWidth="3"
              />
            </svg>
            <div className="absolute left-[19%] top-[43%] size-3 rounded-full border-2 border-[#3fb37f] bg-[#0c0d18]" />
            <div className="absolute left-[32%] top-[51%] size-3 rounded-full border-2 border-[#e0a21e] bg-[#0c0d18]" />
            <div className="absolute left-[78%] top-[34%] size-3 rounded-full border-2 border-[#d67f7f] bg-[#0c0d18]" />
            <div className="absolute left-[52%] top-[50%] size-6 rounded-full border border-[#8fa2ff] bg-transparent" />
            <div className="absolute left-[calc(50%-0.5px)] top-[calc(50%-10px)] h-5 w-px bg-[#8fa2ff]" />
            <div className="absolute left-[calc(50%-10px)] top-[calc(50%-0.5px)] h-px w-5 bg-[#8fa2ff]" />
          </div>
        </div>
        <p className="mt-4 text-center font-['Exo_2'] text-base font-light text-[#808080]">
          Live perception view — terrain grid, drivable corridor, tracked
          obstacles, and a continuously re-planned path
        </p>
      </section>

      {/* Product Features */}
      <section className="pt-20">
        <ProjectFeatures
          data={{
            heading: "What We Bought To The Product?",
            description:
              "An end-to-end ground autonomy platform developed in-house, combining environment perception, obstacle tracking, terrain assessment, route planning, and vehicle control for safe, reliable operation across challenging terrain.",
            backgroundImage: "/rectangle23.svg",
            cards: gbasProductCards,
          }}
        />
      </section>

      {/* Core Product Features */}
        <Feature
          title="Core Product Features"
          features={gbasCoreProductFeatures}
        />

        {/* System Architecture */}
      <FlowSection
        tag="System Architecture"
        title="Inside the autonomy stack"
        description="From raw sensing to safe motion — perception, terrain reasoning, planning, and control in one continuously looping framework."
        steps={gbasArchitectureSteps}
      /> 

      {/* Image */}
      <section className="w-full px-4 sm:px-6 lg:px-20 pt-20">
        <div className="mx-auto max-w-8xl overflow-hidden rounded-2xl border border-[#2a2c44] bg-[#0c0d18] shadow-[0px_18px_46px_-12px_rgba(13,13,26,0.25)]">
          <div className="flex h-[50px] items-center justify-between bg-[#16182e] px-5">
            <div className="flex items-center gap-3">
              <span className="size-[14px] rounded-full bg-[#3fb37f]" />
              <p className="font-['Exo_2'] text-[13px] font-medium text-[#f8f8ff]">
                GBAS · Command & Control
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-[#1b1d33] px-3 py-1 text-[11px] font-medium text-[#d9d9d9]">
                LIVE
              </span>
              <span className="rounded-xl bg-[#1b1d33] px-3 py-1 text-[11px] font-medium text-[#d9d9d9]">
                MISSION: PATROL-07
              </span>
            </div>
          </div>

          <div className="grid gap-4 p-5 lg:grid-cols-[520px_1fr]">
            <div className="rounded-xl bg-[#1b1d33] p-4">
              <p className="font-['Exo_2'] text-[11px] font-medium tracking-[0.22px] text-[#b7b7b7]">
                TACTICAL MAP
              </p>
              <div className="mt-3 h-[470px] rounded-md bg-[linear-gradient(180deg,#111328_0%,#0c0d18_100%)] [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:80px_80px]" />
            </div>
            <div className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-4">
                <MetricCard label="SPEED" value="18" unit="km/h" />
                <MetricCard label="HEADING" value="042" unit="°" />
                <MetricCard label="SLOPE" value="12" unit="°" />
                <MetricCard label="ENDURANCE" value="4.2" unit="hr" accent />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <InfoPanel
                  title="OBSTACLE TRACKS"
                  rows={[
                    "Vehicle  · 64 m · moving",
                    "Person  · 22 m · tracked",
                    "Rock  · impassable",
                  ]}
                />
                <InfoPanel
                  title="SYSTEM HEALTH"
                  rows={["Perception  · OK", "Localization  · OK", "Comms Link  · 92%"]}
                />
              </div>
              <div className="rounded-xl bg-[#1b1d33] p-4">
                <p className="font-['Exo_2'] text-[10px] font-medium tracking-[0.2px] text-[#969696]">
                  MISSION PROGRESS
                </p>
                <div className="mt-3 h-2 rounded bg-[#0c0d18]">
                  <div className="h-2 w-[57%] rounded bg-[#484ab8]" />
                </div>
                <p className="mt-2 text-right font-['Exo_2'] text-xs font-semibold text-[#d9d9d9]">
                  Checkpoint 4 / 7
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core System Modules */}
      <section className="w-full px-4 py-10 sm:py-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center gap-9">
          <div className="rounded-[24px] bg-[#f3f3ff] p-4">
            <p className="font-['Exo_2'] text-sm text-[#1b1b1b]">
              Core System Modules
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gbasModules.map((module) => (
            <CapabilityCard
              key={module.title}
              title={module.title}
              description={module.description}
            />
            ))}
          </div>
        </div>
      </section>

      {/* Cta Section */}
      <div className="py-10 sm:py-20">
        <CtaSection
          title="Built For AutonomousGround Operations"
          description="Designed for autonomous mobility and persistent ground awareness, the platform supports reconnaissance, patrol, monitoring, and logistics missions across challenging off-road environments."
          backgroundImage="/images/gbas/cta-bg.svg"
          buttonText="Connect Now"
          buttonLink="/contact"
        />
      </div>
    </main>
  );
}

function LegendDot({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="size-[7px] rounded-full" style={{ backgroundColor: color }} />
      <span className="text-[11px] font-medium text-[#d9d9d9]">{label}</span>
    </div>
  );
}

function MetricCard({ label, value, unit, accent = false }) {
  return (
    <div className="rounded-xl bg-[#1b1d33] p-3">
      <p className="text-[9px] font-medium tracking-[0.09px] text-[#969696]">{label}</p>
      <p
        className={`mt-2 font-['Orbitron'] text-[22px] font-semibold ${
          accent ? "text-[#7e80d6]" : "text-[#f8f8ff]"
        }`}
      >
        {value}
      </p>
      <p className="text-[11px] text-[#969696]">{unit}</p>
    </div>
  );
}

function InfoPanel({ title, rows }) {
  return (
    <div className="rounded-xl bg-[#1b1d33] p-4">
      <p className="text-[11px] font-medium tracking-[0.22px] text-[#b7b7b7]">{title}</p>
      <div className="mt-3 space-y-2">
        {rows.map((row) => (
          <div key={row} className="rounded-lg bg-[#0c0d18] px-3 py-4 text-[#e3e3e3]">
            <p className="text-xs">{row}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
