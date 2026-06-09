import FeatureAccordionSection from "@/components/products/FeatureAccordion";
import ProjectCTA from "@/components/products/ProjectCTA";
import ProjectFeatures from "@/components/products/ProjectFeatures";
import ProductWhatIsSection from "@/components/products/ProductWhatIsSection";
import SecurewatchChatbotSection from "@/components/products/securewatch/SecurewatchChatbotSection";
import SecurewatchFeatureTabsSection from "@/components/products/securewatch/SecurewatchFeatureTabsSection";
import SecurewatchHeroSection from "@/components/products/securewatch/SecurewatchHeroSection";
import SecurewatchPipelineSection from "@/components/products/securewatch/SecurewatchPipelineSection";
import {
  securewatchChatbotSection,
  securewatchCoreFeatureItems,
  securewatchCtaSection,
  securewatchFeatureTabs,
  securewatchFeaturesData,
  securewatchHeroSection,
  securewatchIntroSection,
  securewatchPipelineSection,
} from "@/data/products/securewatch";
import { createProductMetadata, getProductBreadcrumbs } from "@/lib/seo/product-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export const metadata = createProductMetadata("securewatch", {
  title: "SECUREWATCH | NeuBodhi",
  description:
    "SECUREWATCH is an AI-powered industrial safety and surveillance platform with real-time multi-camera analytics, incident management, and sensor telemetry.",
});

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function SecurewatchPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8F8FF] text-[#1C1C33]">
      <PageSeoExtras
        breadcrumbs={getProductBreadcrumbs("securewatch", "SECUREWATCH")}
      />
      <SecurewatchHeroSection {...securewatchHeroSection} />

      <section className="bg-[#F3F2F8]">
        <ProductWhatIsSection
          {...securewatchIntroSection}
          shellClassName={PAGE_SHELL}
          className="w-full pt-14 pb-0 sm:pt-16 sm:pb-0"
          descriptionClassName="mt-6 px-2 text-center font-body text-xl font-light leading-10 tracking-[1px] text-[#808080] sm:mt-8"
        />

        <SecurewatchFeatureTabsSection
          tabs={securewatchFeatureTabs}
          className="overflow-hidden pb-14 pt-6 sm:pb-20 sm:pt-8"
          tabsClassName="mt-3 sm:mt-4"
        />
      </section>

      <ProjectFeatures data={securewatchFeaturesData} />

      <FeatureAccordionSection
        title="Core Product Features"
        items={securewatchCoreFeatureItems}
        columns={2}
        className="bg-surface"
      />

      <SecurewatchChatbotSection {...securewatchChatbotSection} />

      <SecurewatchPipelineSection {...securewatchPipelineSection} />

      <ProjectCTA data={securewatchCtaSection} />
    </main>
  );
}
