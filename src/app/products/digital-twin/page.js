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
import { createProductMetadata, getProductBreadcrumbs } from "@/lib/seo/product-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export const metadata = createProductMetadata("digital-twin", {
  title: "Digital Twin | NeuBodhi",
  description:
    "JNPA Digital Twin is a browser-based 3D platform providing real-time operational visibility of Jawaharlal Nehru Port.",
});


export default function DigitalTwinPage() {
  return (
    <main className="w-full overflow-x-hidden bg-[#f8f8ff]">
      <PageSeoExtras
        breadcrumbs={getProductBreadcrumbs("digital-twin", "Digital Twin")}
      />
      <ProductCenteredTitleHero
        eyebrow={digitalTwinData.title}
        title="MONITORING"
        mediaVariant="inline"
        sectionMinHeightClassName="min-h-0"
        eyebrowClassName="w-full pl-[0.6cqw] text-left font-display text-[clamp(1.125rem,2.5cqw,32px)] font-normal text-[#1b1b1b]"
        titleClassName="mt-[clamp(0.75rem,2cqw,1rem)] w-full whitespace-nowrap bg-gradient-to-r from-[#1b1b1b] to-[#6c5a9d] bg-clip-text text-left font-display text-[clamp(2.5rem,13.8cqw,174px)] font-bold leading-none text-transparent"
        imageSrc={`/images/digital-twin/${digitalTwinData.heroImage}`}
        imageAlt="JNPA Digital Twin monitoring dashboard"
        imageFill={false}
        imageWidth={1968}
        imageHeight={1200}
        imageClassName="mr-auto block h-auto w-full max-w-[min(100%,116cqw)] max-h-[clamp(180px,70cqw,880px)] object-contain object-bottom object-left"
        imageSizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1480px"
        mediaHeightClassName="relative z-10 mr-auto w-full max-w-[min(100%,116cqw)] !-mt-[clamp(2rem,11cqw,9rem)] -translate-x-[clamp(16px,9cqw,115px)]"
        gradientClassName="bg-gradient-to-b from-[#f8f8ff] from-0% via-[rgba(223,235,255,0.5)] via-[54.32%] to-[#dae5ff] to-100%"
        contentClassName="relative z-20 mx-auto flex w-full max-w-[1280px] translate-x-[clamp(4px,0.8cqw,10px)] flex-col items-start [container-type:inline-size] px-4 pb-0 sm:px-0 sm:pb-0 pt-[clamp(2.5rem,6cqw,5rem)]"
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
