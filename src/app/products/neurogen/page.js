import ProductCenteredTitleHero from "@/components/products/ProductCenteredTitleHero";
import { PRODUCT_HERO_MIN_HEIGHT_TALL } from "@/components/products/productHeroShared";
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

export const metadata = {
  title: "NeuroGen | NeuBodhi",
  description:
    "NeuroGen is an advanced platform for predictive maintenance, anomaly detection, and remaining useful life estimation across generator sets.",
};

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function NeurogenPage() {
  return (
    <main className="w-full bg-[#f8f8ff]">
      <ProductCenteredTitleHero
        eyebrow="DATA EXTRACTOR"
        title="NEUROGEN"
        mediaVariant="bottom"
        sectionMinHeightClassName={PRODUCT_HERO_MIN_HEIGHT_TALL}
        titleClassName="mt-4 bg-gradient-to-r from-[#1b1b1b] to-[#6c5a9d] bg-clip-text text-center font-display text-5xl font-bold leading-none text-transparent sm:text-8xl lg:text-[150px]"
        imageSrc="/images/neurogen/herolaptop.svg"
        imageAlt="NeuroGen dashboard on laptop"
        imageFill={false}
        imageWidth={1968}
        imageHeight={1200}
        imageClassName="mx-auto block h-auto w-full max-w-[min(100%,984px)] max-h-[min(64vw,440px)] sm:max-h-[min(58vw,520px)] md:max-h-[min(52vw,580px)] lg:max-h-[min(68vh,620px)] object-contain object-bottom"
        imageSizes="(max-width: 768px) 100vw, 984px"
        mediaContainerClassName="relative w-full max-w-[984px]"
        gradientClassName="bg-gradient-to-b from-[#f8f8ff] from-0% via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#def2fb] to-100%"
        contentClassName="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center px-4 pb-6 sm:px-0 sm:pb-0 pt-12 sm:pt-16 md:pt-20 lg:pt-24"
      />

      <ProductWhatIsSection
        {...neurogenIntroSection}
        shellClassName={PAGE_SHELL}
      />

      <div className="pt-20">
        <CapabilitiesSection sectionClassName="w-full px-4 sm:px-6 md:px-20" />
      </div>

      <div className="pt-20">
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

      <ProjectCTA data={neurogenCtaSection} size="large" />
    </main>
  );
}
