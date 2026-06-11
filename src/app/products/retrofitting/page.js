import CapabilitiesSection from "@/components/products/CapabilitiesSection";
import FlowSection from "@/components/products/FlowSection";
import ProductWhatIsSection from "@/components/products/ProductWhatIsSection";
import ProjectCTA from "@/components/products/ProjectCTA";
import ProductKeyHighlightsSection from "@/components/products/ProductKeyHighlightsSection";
import RetrofittingHeroSection from "@/components/products/retrofitting/RetrofittingHeroSection";
import RetrofittingMonitoringSection from "@/components/products/retrofitting/RetrofittingMonitoringSection";
import RetrofittingOutcomesSection from "@/components/products/retrofitting/RetrofittingOutcomesSection";
import RetrofittingStatementSection from "@/components/products/retrofitting/RetrofittingStatementSection";
import {
  nmesApproach,
  nmesArchitecture,
  nmesCoreModules,
  nmesCta,
  nmesFuelChart,
  nmesHero,
  nmesIntro,
  nmesMonitoring,
  nmesOutcomes,
  nmesStatement,
  retrofittingFeaturesSection,
  nmesWhyChange,
} from "@/data/products/retrofitting";
import { createProductMetadata, getProductBreadcrumbs } from "@/lib/seo/product-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export const metadata = createProductMetadata("retrofitting", {
  title: "Retrofitting | NeuBodhi",
  description:
    "NMES converts conventional fuel-powered boats into intelligent electric vessels with solar-assisted charging, battery management, and real-time monitoring.",
});

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function RetrofittingPage() {
  return (
    <main className="w-full overflow-x-hidden bg-[#f8f8ff]">
      <PageSeoExtras
        breadcrumbs={getProductBreadcrumbs("retrofitting", "Retrofitting")}
      />
      <RetrofittingHeroSection {...nmesHero} />

      <ProductWhatIsSection
        titlePrefix={nmesIntro.heading}
        productName={nmesIntro.headingBold}
        description={nmesIntro.body}
        shellClassName={PAGE_SHELL}
        className="w-full pt-10 sm:pt-20"
        titleWrapperClassName="flex min-h-12 w-full items-center justify-center text-center sm:h-16"
        titleClassName="text-center font-display text-2xl font-normal leading-[36px] text-zinc-900 sm:text-[40px] sm:leading-[67px]"
        descriptionClassName="mt-6 px-2 text-center font-body text-lg font-light leading-8 tracking-[0.02em] text-[#808080] sm:text-xl sm:leading-8"
      />

      <CapabilitiesSection
        tag={nmesWhyChange.badge}
        title={nmesWhyChange.title}
        capabilities={nmesWhyChange.items}
        variant="filled"
        columns={3}
        splitRows={false}
        sectionClassName={PAGE_SHELL}
        className="pt-10 sm:pt-20"
      />

      <section className="dark-section pt-10 sm:pt-20">
      <ProductKeyHighlightsSection data={retrofittingFeaturesSection} />
      </section>

      <CapabilitiesSection
        tag={nmesApproach.badge}
        title={nmesApproach.title}
        description={nmesApproach.description}
        capabilities={nmesApproach.items}
        variant="filled"
        columns={4}
        splitRows={false}
        sectionClassName={PAGE_SHELL}
        className="pt-10 pb-10 sm:pt-20 sm:pb-24"
      />

      <FlowSection
        className="dark-section pt-10 sm:pt-20"
        data={nmesArchitecture}
      />

      <RetrofittingStatementSection {...nmesStatement} />

      <CapabilitiesSection
        tag={nmesCoreModules.badge}
        capabilities={nmesCoreModules.modules}
        variant="filled"
        columns={3}
        splitRows={false}
        sectionClassName={PAGE_SHELL}
        className="pt-10 pb-4 sm:pt-8 sm:pb-24 lg:pb-10"
      />

      <RetrofittingMonitoringSection {...nmesMonitoring} />

      <RetrofittingOutcomesSection
        {...nmesOutcomes}
        fuelChart={nmesFuelChart}
      />

      <ProjectCTA data={nmesCta} />
    </main>
  );
}
