import ProductCenteredTitleHero from "@/components/products/ProductCenteredTitleHero";
import ProjectCTA from "@/components/products/ProjectCTA";
import ProjectFeatures from "@/components/products/ProjectFeatures";
import {
  CoreCapabilitiesSection,
  CoreSystemModulesSection,
  TechnologyStackSection,
  TrackingTechSection,
  WhatIsSection,
} from "@/components/products/digital-twin/DigitalTwinSections";
import { digitalTwinCtaSection, digitalTwinData } from "@/data/products/digital-twin";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export const metadata = {
  title: "Digital Twin | NeuBodhi",
  description:
    "JNPA Digital Twin is a browser-based 3D platform providing real-time operational visibility of Jawaharlal Nehru Port.",
};


export default function DigitalTwinPage() {
  return (
    <main className="w-full overflow-x-hidden bg-[#f8f8ff]">
      <ProductCenteredTitleHero
        eyebrow={digitalTwinData.title}
        title="MONITORING"
        mediaVariant="bottom"
        bottomMediaAlign="end"
        bottomMediaZClassName="z-30"
        sectionMinHeightClassName="min-h-0"
        eyebrowClassName="w-full font-display text-xl font-normal text-[#1b1b1b] sm:text-2xl md:pl-[63px] lg:text-[32px]"
        titleClassName="mt-2 w-full md:pl-[56px] bg-gradient-to-r from-[#1b1b1b] to-[#5a5c9d] bg-clip-text text-left font-display text-[clamp(2.75rem,15.4cqi,10.625rem)] font-bold leading-[0.95] tracking-tight text-transparent"
        imageSrc={`/jnpaDIgitalTwin/${digitalTwinData.heroImage}`}
        imageAlt="JNPA Digital Twin monitoring dashboard"
        imageClassName="object-contain object-bottom -translate-x-30 -translate-y-14 scale-120"
        imageSizes="(max-width: 768px) 100vw, 1240px "
        mediaContainerClassName="relative w-full max-w-[min(100%,1280px)] h-[min(56vw,380px)] sm:h-[min(50vw,400px)] md:h-[min(46vw,620px)] lg:h-[clamp(560px,70vh,800px)]"
        gradientClassName="bg-gradient-to-b from-[#f8f8ff] from-0% via-[rgba(223,235,255,0.5)] via-[54%] to-[#dae5ff] to-100%"
        contentClassName="@container relative flex w-full flex-col items-center pb-[min(43vw,332px)] sm:pb-[min(40vw,348px)] md:pb-[min(36vw,504px)] lg:pb-[clamp(470px,58vh,730px)] xl:pb-[clamp(510px,61vh,790px)] pt-12 sm:pt-16 md:pt-20 lg:pt-24 scale-110 origin-left"
      />

      <WhatIsSection
        description={digitalTwinData.section.description}
        shellClassName={PAGE_SHELL}
      />

      <CoreCapabilitiesSection
        title={digitalTwinData.capabilities.title}
        items={digitalTwinData.capabilities.items}
        shellClassName={PAGE_SHELL}
      />

      <ProjectFeatures
        data={digitalTwinData.keyPlatformFeatures}
        ariaLabel="Key platform highlights"
      />

      <CoreSystemModulesSection
        items={digitalTwinData.modules.items}
        shellClassName={PAGE_SHELL}
      />

      <TrackingTechSection
        highlight={digitalTwinData.trackingTechHighlight}
        shellClassName={PAGE_SHELL}
      />

      <TechnologyStackSection
        heading={digitalTwinData.technologyStack.heading}
        items={digitalTwinData.technologyStack.items}
        shellClassName={PAGE_SHELL}
      />

      <div className="mt-4 sm:mt-0 lg:-mt-12">
        <ProjectCTA data={digitalTwinCtaSection} />
      </div>
    </main>
  );
}
