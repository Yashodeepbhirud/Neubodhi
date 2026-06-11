import AlddsHeroSection from "@/components/products/aldds/AlddsHeroSection";
import AlddsPlatformMetricsSection from "@/components/products/aldds/AlddsPlatformMetricsSection";
import CapabilitiesSection from "@/components/products/CapabilitiesSection";
import ProductMediaShowcaseSection from "@/components/products/ProductMediaShowcaseSection";
import ProductWhatIsSection from "@/components/products/ProductWhatIsSection";
import ProjectCTA from "@/components/products/ProjectCTA";
import ProjectFeatures from "@/components/products/ProjectFeatures";
import {
  alddsCoreCapabilities,
  alddsCta,
  alddsHero,
  alddsIntro,
  alddsKeyCapabilities,
  alddsPlatformMetrics,
  alddsProductHighlight,
  alddsShowcase,
  alddsUnifiedCapabilities,
} from "@/data/products/aldds";
import { createProductMetadata, getProductBreadcrumbs } from "@/lib/seo/product-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export const metadata = createProductMetadata("aldds", {
  title: "ALDDS | NeuBodhi",
  description:
    "ALDDS is an integrated LPG post-filling platform combining industrial vision, acoustic leak detection, and real-time operations monitoring.",
});

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

const ALDDS_MOBILE_HEADING =
  "text-3xl leading-[1.08] sm:text-[34px] sm:leading-[50px] lg:text-[40px]";

export default function AlddsPage() {
  return (
    <main className="w-full overflow-x-hidden bg-[#f8f8ff]">
      <PageSeoExtras breadcrumbs={getProductBreadcrumbs("aldds", "ALDDS")} />
      <AlddsHeroSection {...alddsHero} />

      <ProductWhatIsSection
        {...alddsIntro}
        shellClassName={PAGE_SHELL}
        className="w-full pt-10 sm:pt-16"
        titleWrapperClassName="flex min-h-12 w-full items-center justify-center text-center sm:h-16"
        titleClassName="text-center font-display text-2xl font-normal leading-[36px] text-zinc-900 sm:text-[40px] sm:leading-[67px]"
        descriptionClassName="mt-6 px-2 text-center font-body text-base font-light leading-[1.6] text-[#808080] sm:px-0 sm:text-lg sm:leading-[1.6] lg:text-[21px]"
      />

      <CapabilitiesSection
        tag="Core Capabilities"
        title="Unified LPG Leak Intelligence & Monitoring System"
        capabilities={alddsCoreCapabilities}
        columns={3}
        variant="filled"
        splitRows={false}
        sectionClassName={PAGE_SHELL}
        className="pt-10 sm:pt-20"
        titleClassName={ALDDS_MOBILE_HEADING}
      />

      <section className="dark-section pt-12 sm:pt-20">
        <ProjectFeatures data={alddsProductHighlight} />
      </section>

      <CapabilitiesSection
        tag="Key Capabilities"
        title="Build More Than Just A Recorder"
        description="We integrated multi-camera pipelines, a recording controller with live status, and a React data viewer for synchronised visual and acoustic playback. Background workers and service scripts keep it reliable, while acoustic leak logic (ROI + dB bands) connects directly to a MongoDB-backed dashboard for notifications, trends, reports and operator settings."
        capabilities={alddsKeyCapabilities}
        columns={4}
        variant="filled"
        splitRows={false}
        sectionClassName={PAGE_SHELL}
        className="pt-10 sm:pt-20"
        titleClassName={ALDDS_MOBILE_HEADING}
      />

      <ProductMediaShowcaseSection
        title={alddsShowcase.title}
        image={alddsShowcase.image}
        imageAlt={alddsShowcase.imageAlt}
        caption={alddsShowcase.caption}
        captionPosition="above"
        shellClassName={PAGE_SHELL}
        className="w-full pt-10 sm:pt-20"
        titleClassName="max-w-[900px] font-body text-3xl font-semibold leading-[1.28] text-zinc-900 sm:text-4xl sm:leading-[1.25] md:text-5xl lg:text-6xl lg:leading-[76.80px]"
        imageClassName="object-contain object-center"
        imageSizes="(max-width: 1040px) 100vw, 1040px"
      />

      <CapabilitiesSection
        tag="Key Capabilities"
        title="From Fragmented Checks To A Unified Pipeline"
        description="The platform turns disconnected recording and review into a single, deployable system — surfacing leaks in real time and accumulating the data foundation for AI-driven inspection."
        capabilities={alddsUnifiedCapabilities}
        columns={2}
        variant="filled"
        splitRows={false}
        sectionClassName={PAGE_SHELL}
        className="pt-10 sm:pt-20"
        titleClassName={ALDDS_MOBILE_HEADING}
      />

      <AlddsPlatformMetricsSection items={alddsPlatformMetrics.items} />

      <ProjectCTA data={alddsCta} className="!pt-0 sm:!pt-0 lg:!pt-0" />
    </main>
  );
}
