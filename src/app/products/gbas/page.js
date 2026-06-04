import SectionHeadingDivider, {
  SECTION_HEADING_STACK_CLASS,
} from "@/components/products/SectionHeadingDivider";
import ProductCenteredTitleHero from "@/components/products/ProductCenteredTitleHero";
import ProductSectionBadge from "@/components/products/ProductSectionBadge";
import CapabilitiesSection from "@/components/products/CapabilitiesSection";
import ProductKeyHighlightsSection from "@/components/products/ProductKeyHighlightsSection";
import ProjectCTA from "@/components/products/ProjectCTA";
import { gbasCtaSection } from "@/data/products/gbas";
import FeatureAccordionSection from "@/components/products/FeatureAccordion";
import FlowSection from "@/components/products/FlowSection";
import {
  gbasApproachCards,
  gbasArchitectureSection,
  gbasChallengeCards,
  gbasCoreProductFeatures,
  gbasModules,
  gbasFeaturesSection,
} from "@/data/products/gbas";

export const metadata = {
  title: "GBAS | NeuBodhi",
  description:
    "GBAS is an autonomous unmanned ground vehicle platform for real-time terrain-aware operation and safe off-road autonomy.",
};

export default function GBASPage() {

  return (
    <main className="w-full bg-[#f8f8ff]">
      <ProductCenteredTitleHero
        eyebrow="Ground Based Automation System"
        title="GBAS"
        titleClassName="mt-4 bg-gradient-to-r from-[#1b1b1b] via-[#5d3535] via-[61.326%] to-[#898989] bg-clip-text text-center font-display text-5xl font-bold leading-none text-transparent sm:text-8xl lg:text-[150px]"
        imageSrc="/images/boat3.svg"
        imageAlt="GBAS vehicle"
        imageClassName="object-contain object-center -translate-y-12 sm:-translate-y-16 -rotate-2 sm:-rotate-6"
        gradientClassName="bg-gradient-to-b from-[#f8f8ff] via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#d4d4d4]"
      />

      {/* What is GBAS */}
      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center">
          <div className={SECTION_HEADING_STACK_CLASS}>
            <h2 className="text-center font-display text-3xl text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
              What is a <span className="font-semibold">GBAS</span>?
            </h2>
            <SectionHeadingDivider />
          </div>
          <p className="mt-6 text-center font-body text-lg font-light leading-[1.6] text-[#808080] sm:text-[21px]">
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
          <ProductSectionBadge>The Challenge</ProductSectionBadge>
          <h2 className="text-center font-display text-3xl sm:text-4xl text-[#1b1b1b] sm:text-[40px] leading-[38px] sm:leading-[49px]">
            Why rough terrain breaks conventional ground vehicles
          </h2>
          <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-6">
            {gbasChallengeCards.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] border border-[#e3e3e3] px-7 py-7"
              >
                <div className="mb-[14px] h-1 w-10 rounded bg-[#1b1b1b]" />
                <h3 className="font-body text-2xl font-medium text-[#1b1b1b]">
                  {item.title}
                </h3>
                <p className="mt-[14px] font-body text-base font-light leading-[1.5] text-[#808080]">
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
              <p className="font-body text-xs font-medium text-[#f8f8ff]">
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
        <p className="mt-4 text-center font-body text-base font-light text-[#808080]">
          Live perception view — terrain grid, drivable corridor, tracked
          obstacles, and a continuously re-planned path
        </p>
      </section>

      {/* Product Features */}
      <section className="pt-20">
      <ProductKeyHighlightsSection data={gbasFeaturesSection} />
      </section>

      {/* Core Product Features */}
        <FeatureAccordionSection
          title="Core Product Features"
          items={gbasCoreProductFeatures}
        />

      <FlowSection data={gbasArchitectureSection} /> 

      {/* Command & Control dashboard (Figma GBAS · Command & Control) */}
      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto max-w-8xl overflow-hidden rounded-2xl border border-[#2a2c44] bg-[#0c0d18] shadow-[0px_18px_46px_-12px_rgba(13,13,26,0.25)]">
          <div className="flex h-[50px] items-center justify-between bg-[#16182e] px-5">
            <div className="flex items-center gap-3">
              <span
                className="size-2 shrink-0 rounded-full bg-[#484ab8]"
                aria-hidden
              />
              <p className="font-body text-sm font-medium leading-none text-[#f8f8ff]">
                GBAS · Command & Control
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#1b1d33] px-3 py-1">
                <span
                  className="size-1.5 shrink-0 rounded-full bg-[#3fb37f]"
                  aria-hidden
                />
                <span className="font-body text-xs font-medium text-[#d9d9d9]">
                  LIVE
                </span>
              </span>
              <span className="rounded-xl bg-[#1b1d33] px-3 py-1 font-body text-xs font-medium text-[#d9d9d9]">
                MISSION: PATROL-07
              </span>
            </div>
          </div>

          <div className="grid gap-4 p-5 lg:grid-cols-[520px_1fr]">
            <div className="rounded-2xl bg-[#1b1d33] p-4">
              <p className="font-body text-[11px] font-medium tracking-[0.22px] text-[#b7b7b7]">
                TACTICAL MAP
              </p>
              <div className="relative mt-3 h-[470px] overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#111328_0%,#0c0d18_100%)]">
                <div
                  className="absolute inset-0 opacity-50 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:80px_80px]"
                  aria-hidden
                />
                <svg
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 520 470"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <polyline
                    points="40,380 120,280 210,240 300,300 390,180 480,120"
                    fill="none"
                    stroke="#494db9"
                    strokeWidth="3"
                  />
                </svg>
                <span className="absolute left-[23%] top-[58%] size-2.5 rounded-full bg-[#494db9]" />
                <span className="absolute left-[40%] top-[51%] size-2.5 rounded-full bg-[#494db9]" />
                <span className="absolute left-[57%] top-[64%] size-2.5 rounded-full bg-[#494db9]" />
                <span className="absolute left-[75%] top-[38%] size-2.5 rounded-full bg-[#494db9]" />
                <span className="absolute left-[92%] top-[26%] size-2.5 rounded-full bg-[#d67f7f]" />
              </div>
            </div>

            <div className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard label="SPEED" value="18" unit="km/h" />
                <MetricCard label="HEADING" value="042" unit="°" unitInline />
                <MetricCard label="SLOPE" value="12" unit="°" unitInline />
                <MetricCard label="FREQUENCY" value="4.2" unit="Hz" accent />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <InfoPanel
                  title="OBSTACLE TRACKS"
                  rows={[
                    {
                      label: "Vehicle",
                      detail: "64 m - moving",
                      color: "#3fb37f",
                    },
                    {
                      label: "Person",
                      detail: "22 m - tracking",
                      color: "#484ab8",
                    },
                    { label: "Rock", detail: "impassable", color: "#d67f7f" },
                  ]}
                />
                <InfoPanel
                  title="SYSTEM HEALTH"
                  variant="health"
                  rows={[
                    {
                      label: "Perception",
                      detail: "OK",
                      color: "#3fb37f",
                      statusColor: "#3fb37f",
                    },
                    {
                      label: "Localization",
                      detail: "OK",
                      color: "#3fb37f",
                      statusColor: "#3fb37f",
                    },
                    {
                      label: "Comms Link",
                      detail: "92%",
                      color: "#e0a21e",
                      statusColor: "#e0a21e",
                    },
                  ]}
                />
              </div>

              <div className="rounded-2xl bg-[#1b1d33] p-4">
                <p className="font-body text-[10px] font-medium tracking-[0.2px] text-[#969696]">
                  MISSION PROGRESS
                </p>
                <div className="mt-3 h-2 rounded bg-[#0c0d18]">
                  <div className="h-2 w-[57%] rounded bg-[#484ab8]" />
                </div>
                <p className="mt-2 text-right font-body text-xs font-semibold text-[#d9d9d9]">
                  Checkpoint 4 / 7
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core System Modules */}
      <CapabilitiesSection
        tag="Core System Modules"
        capabilities={gbasModules}
        columns={3}
        splitRows={false}
        className="py-10 sm:py-20"
      />

      <ProjectCTA data={gbasCtaSection} />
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

function MetricCard({ label, value, unit, unitInline = false, accent = false }) {
  const valueTone = accent ? "text-[#7e80d6]" : "text-[#f8f8ff]";

  return (
    <div className="rounded-2xl bg-[#1b1d33] px-4 pb-[15px] pt-[18px]">
      <p className="font-body text-sm font-medium leading-[1.4] text-[#969696]">
        {label}
      </p>
      {unitInline ? (
        <p
          className={`mt-2 font-display text-[28px] font-semibold leading-none ${valueTone}`}
        >
          {value}
          <sup className="ml-0.5 align-super font-display text-sm font-normal leading-none text-[#969696]">
            {unit}
          </sup>
        </p>
      ) : (
        <>
          <p
            className={`mt-2 font-display text-[28px] font-semibold leading-none ${valueTone}`}
          >
            {value}
          </p>
          <p className="mt-1 font-body text-xs leading-[1.4] text-[#969696]">
            {unit}
          </p>
        </>
      )}
    </div>
  );
}

function InfoPanel({ title, rows, variant = "track" }) {
  return (
    <div className="rounded-2xl bg-[#1b1d33] p-4">
      <p className="font-body text-[11px] font-medium tracking-[0.22px] text-[#b7b7b7]">
        {title}
      </p>
      <div className="mt-3 space-y-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`flex items-center rounded-lg bg-[#0c0d18] px-3 py-4 ${
              variant === "health" ? "justify-between gap-3" : "gap-2"
            }`}
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: row.color }}
                aria-hidden
              />
              {variant === "health" ? (
                <p className="font-body text-xs font-medium leading-snug text-[#e3e3e3]">
                  {row.label}
                </p>
              ) : (
                <div className="min-w-0">
                  <p className="font-body text-xs font-medium leading-snug text-[#e3e3e3]">
                    {row.label}
                  </p>
                  {row.detail ? (
                    <p className="font-body text-xs leading-snug text-[#969696]">
                      {row.detail}
                    </p>
                  ) : null}
                </div>
              )}
            </div>
            {variant === "health" && row.detail ? (
              <p
                className="shrink-0 font-body text-xs font-medium leading-snug"
                style={{ color: row.statusColor ?? row.color }}
              >
                {row.detail}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
