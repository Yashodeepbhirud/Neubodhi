import ProductCenteredTitleHero from "@/components/products/ProductCenteredTitleHero";
import CapabilitiesSection from "@/components/products/CapabilitiesSection";
import ProjectCTA from "@/components/products/ProjectCTA";
import ProjectFeatures from "@/components/products/ProjectFeatures";
import FlowSection from "@/components/products/FlowSection";
import ProductFunctionalitySection from "@/components/products/ProductFunctionalitySection";
import ProductMediaShowcaseSection from "@/components/products/ProductMediaShowcaseSection";
import ProductWhatIsSection from "@/components/products/ProductWhatIsSection";
import {
  neurogenArchitectureSection,
  neurogenCtaSection,
  neurogenFeaturesSection,
  neurogenIntroSection,
  neurogenKeyFunctionalities,
  neurogenShowcaseSection,
} from "@/data/products/neurogen";
import { createProductMetadata, getProductBreadcrumbs } from "@/lib/seo/product-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export const metadata = createProductMetadata("neurogen", {
  title: "NeuroGen | NeuBodhi",
  description:
    "NeuroGen is an advanced platform for predictive maintenance, anomaly detection, and remaining useful life estimation across generator sets.",
});

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function NeurogenPage() {
  return (
    <main className="w-full bg-[#f8f8ff]">
      <PageSeoExtras breadcrumbs={getProductBreadcrumbs("neurogen", "NeuroGen")} />
      <ProductCenteredTitleHero
        eyebrow="Predictive Intelligence For"
        title="NEUROGEN"
       eyebrowClassName="text-center font-display text-[clamp(14px,2.5cqw,32px)] font-normal text-[#1b1b1b]"
        sectionMinHeightClassName="min-h-0"
        sectionClassName="[container-type:inline-size]"
        titleClassName="mt-[clamp(0.75rem,2cqw,1rem)] bg-gradient-to-r from-[#1b1b1b] to-[#6c5a9d] bg-clip-text text-center font-display text-[min(13.8cqw,150px)] font-bold leading-none text-transparent"
        imageSrc="/images/neurogen/hero-laptop.png"
        imageAlt="NeuroGen dashboard on laptop"
        imageFill={false}
        imageWidth={1968}
        imageHeight={1200}
        imageClassName="block h-auto w-full max-w-[min(100%,80cqw)] max-h-[min(47cqw,620px)] origin-bottom-left translate-x-[calc(2.5cqw-1.72cqw)] -translate-y-[6.45cqw] scale-[0.96] object-contain object-bottom"
        imageSizes="(max-width: 768px) 100vw, 984px"
        mediaSpacingClassName="mt-[clamp(0.25rem,1cqw,0.75rem)]"
        mediaHeightClassName="relative mb-[-6.45cqw] w-full max-w-[min(100%,80cqw)] self-start ml-[calc(50%-39cqw)]"
        gradientClassName="bg-gradient-to-b from-[#f8f8ff] from-0% via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#def2fb] to-100%"
      contentClassName="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center [container-type:inline-size] px-0 pb-0 pt-[clamp(1.5rem,4cqw,2.5rem)] sm:pt-[clamp(2.5rem,6cqw,5rem)]"
      />

      <ProductWhatIsSection
        {...neurogenIntroSection}
        shellClassName={PAGE_SHELL}
      />

      <div className="pt-10 sm:pt-20">
        <CapabilitiesSection sectionClassName="w-full px-4 sm:px-6 md:px-20" />
      </div>

      <div className="pt-10 sm:pt-20">
        <ProjectFeatures data={neurogenFeaturesSection} />
      </div>

      <ProductMediaShowcaseSection
        {...neurogenShowcaseSection}
        shellClassName={PAGE_SHELL}
      />

      <FlowSection data={neurogenArchitectureSection} />

      <ProductFunctionalitySection
        blocks={neurogenKeyFunctionalities}
        shellClassName={PAGE_SHELL}
      />

      <ProjectCTA data={neurogenCtaSection} />
    </main>
  );
}
