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
import Image from "next/image";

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
        eyebrowClassName="relative z-10 text-center font-display text-[min(2.5cqw,32px)] font-normal text-[#1b1b1b]"
        sectionMinHeightClassName="min-h-0"
        sectionClassName="[container-type:inline-size] overflow-hidden"
        contentClassName="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center [container-type:inline-size] px-0 pb-0 pt-[clamp(2.25rem,7.5cqw,5.5rem)]"
        titleClassName="relative z-10 mt-[min(calc(10.5cqw*0.107),1rem)] bg-gradient-to-r from-[#2d3447] to-[#4a4e85] bg-clip-text text-center font-display text-[min(10.5cqw,150px)] font-bold leading-none text-transparent"
        imageSrc="/images/gbas/hero-laptop.svg"
        imageAlt="GBAS vehicle"
        imageClassName="object-contain object-bottom"
        gradientClassName="bg-gradient-to-b from-[#f8f8ff] via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#d4d4d4]"
        mediaSpacingClassName="mt-0"
        mediaHeightClassName="relative z-30 mx-auto w-full max-w-[min(calc(10.5cqw*7.27),1100px)] h-[min(calc(10.5cqw*4.4),660px)] -translate-y-[min(calc(10.5cqw*0.42),4rem)] mb-[calc(-1*min(calc(10.5cqw*0.42),4rem))] leading-[0]"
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
        <div className="relative mx-auto max-w-8xl h-72 sm:h-[760px] overflow-hidden rounded-[32px] sm:rounded-[72px]">
          <Image
        src="/images/gbas/gazebo-world.svg"
        alt="GBAS Command & Control Dashboard"
        fill
        className="object-cover"
      />
        </div>
        <p className="mt-4 text-center font-['Exo_2'] text-base font-light text-[#808080]">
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

      {/* Image */}
      <section className="w-full px-4 sm:px-6 lg:px-20 pt-20">
  <div className="relative mx-auto h-72 sm:h-[780px] max-w-8xl overflow-hidden rounded-[32px] sm:rounded-[72px]">
    
      <Image
        src="/images/gbas/real-world.svg"
        alt="GBAS Command & Control Dashboard"
        fill
        className="object-cover"
      />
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
