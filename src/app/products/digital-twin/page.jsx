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
        sectionMinHeightClassName="min-h-0 sm:min-h-[620px] md:min-h-[700px] lg:min-h-[820px] xl:min-h-[880px]"
        eyebrowClassName="w-full px-4 font-display text-lg font-normal text-[#1b1b1b] sm:px-0 sm:text-2xl md:pl-12 lg:text-[32px]"
        titleClassName="mt-1 w-full max-w-full px-4 sm:mt-2 sm:px-0 md:pl-12 bg-gradient-to-r from-[#1b1b1b] to-[#5a5c9d] bg-clip-text text-left font-display text-[clamp(1.75rem,8.8vw,10.625rem)] sm:text-[clamp(2.25rem,12cqi,10.625rem)] md:text-[clamp(2.75rem,16cqi,10.625rem)] font-bold leading-[0.95] tracking-tight text-transparent"
        imageSrc={`/jnpaDIgitalTwin/${digitalTwinData.heroImage}`}
        imageAlt="JNPA Digital Twin monitoring dashboard"
        imageFill={false}
        imageWidth={4972}
        imageHeight={2552}
        imageClassName="mx-auto block h-auto w-[118%] max-w-none max-h-[min(48vw,190px)] origin-bottom scale-[1.05] sm:max-h-[min(48vw,280px)] sm:scale-100 sm:w-full sm:max-w-[min(100%,1380px)] md:mx-0 md:ml-auto md:mr-0 md:max-h-[min(62vw,780px)] lg:max-h-[min(82vh,960px)] xl:max-h-[min(88vh,1020px)] object-contain object-[center_bottom] md:object-[right_bottom]"
        imageSizes="(max-width: 768px) 100vw, 1380px"
        mediaContainerClassName="relative mx-auto w-full max-w-[min(100%,1380px)] overflow-visible md:mx-0 md:ml-auto md:mr-0 md:w-auto"
        bottomMediaWrapperClassName="px-0 sm:px-6 md:px-20"
        gradientClassName="bg-gradient-to-b from-[#f8f8ff] from-0% via-[rgba(223,235,255,0.5)] via-[54%] to-[#dae5ff] to-100%"
        contentClassName="@container relative z-20 flex w-full flex-col items-start pb-2 sm:pb-[min(48vw,300px)] md:pb-[min(44vw,360px)] lg:pb-[clamp(420px,62vh,600px)] pt-8 sm:pt-16 md:pt-20 lg:pt-24"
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
