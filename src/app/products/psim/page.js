import FeatureAccordionSection from "@/components/products/FeatureAccordion";
import ProjectCTA from "@/components/products/ProjectCTA";
import ProjectFeatures from "@/components/products/ProjectFeatures";
import ProductWhatIsSection from "@/components/products/ProductWhatIsSection";
import PsimChatbotSection from "@/components/products/psim/PsimChatbotSection";
import PsimFeatureTabsSection from "@/components/products/psim/PsimFeatureTabsSection";
import PsimHeroSection from "@/components/products/psim/PsimHeroSection";
import PsimPipelineSection from "@/components/products/psim/PsimPipelineSection";
import {
  psimChatbotSection,
  psimCoreFeatureItems,
  psimCtaSection,
  psimFeatureTabs,
  psimFeaturesData,
  psimHeroSection,
  psimIntroSection,
  psimPipelineSection,
} from "@/data/products/psim";

export const metadata = {
  title: "PSIM | NeuBodhi",
  description:
    "Securewatch is an AI-powered industrial safety and surveillance platform with real-time multi-camera analytics, incident management, and sensor telemetry.",
};

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function PsimPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8F8FF] text-[#1C1C33]">
      <PsimHeroSection {...psimHeroSection} />

      <section className="bg-[#F3F2F8]">
        <ProductWhatIsSection
          {...psimIntroSection}
          shellClassName={PAGE_SHELL}
          className="w-full pt-6 pb-0 sm:pt-16 sm:pb-0"
          descriptionClassName="mt-2 sm:mt-6 px-2 text-center font-body text-xl font-light leading-10 tracking-[1px] text-[#808080] sm:mt-8"
        />

        <PsimFeatureTabsSection
          tabs={psimFeatureTabs}
          className="overflow-hidden pb-14 pt-6 sm:pb-20 sm:pt-8"
          tabsClassName="mt-3 sm:mt-4"
        />
      </section>

      <ProjectFeatures data={psimFeaturesData} />

      <FeatureAccordionSection
        title="Core Product Features"
        items={psimCoreFeatureItems}
        columns={2}
        className="bg-surface"
      />

      <PsimChatbotSection {...psimChatbotSection} />

      <PsimPipelineSection {...psimPipelineSection} />

      <ProjectCTA data={psimCtaSection} />
    </main>
  );
}
