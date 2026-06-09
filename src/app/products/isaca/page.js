import isacaProduct from "@/data/products/isaca";
import ProjectHeroSection from "@/components/products/ProjectHeroSection";
import ProjectShowcase from "@/components/products/ProjectShowcase";
import ProductKeyHighlightsSection from "@/components/products/ProductKeyHighlightsSection";
import ProjectCapabilities from "@/components/products/ProjectCapabilities";
import ProjectCTA from "@/components/products/ProjectCTA";
import { createProductMetadata, getProductBreadcrumbs } from "@/lib/seo/product-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export const metadata = createProductMetadata("isaca", {
  title: "ISACA | NeuBodhi",
  description:
    "ISACA Autonomous Surface Vehicle — intelligent maritime navigation and collision avoidance.",
});

export default function IsacaProductPage() {
  const product = isacaProduct;

  return (
    <main>
      <PageSeoExtras breadcrumbs={getProductBreadcrumbs("isaca", "ISACA")} />
      <ProjectHeroSection project={product} />
      <section className="dark-section pt-12 sm:pt-0">
        <ProductKeyHighlightsSection data={product.featuresSection} />
      </section>
      <ProjectShowcase data={product.showcaseSection} />
      <ProjectCapabilities data={product.capabilitiesSection} />
      <ProjectCTA data={product.ctaSection} />
    </main>
  );
}
