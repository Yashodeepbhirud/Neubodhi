"use client";

import OptimizedImage from "@/components/ui/OptimizedImage";
import LazyVideo from "@/components/ui/LazyVideo";
import { FeatureAccordion } from "@/components/products/FeatureAccordion";
import SectionHeadingDivider from "@/components/products/SectionHeadingDivider";
import {
  PRODUCT_HERO_BANNER_HEIGHT,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

export default function ProjectHeroSection({ project }) {
  const hero = project.heroSection;

  return (
    <section
      className={`w-full overflow-hidden pt-6 sm:pt-8 ${PRODUCT_PAGE_SHELL}`}
    >
      {/* HERO VIDEO BANNER */}
      <div
        className={`relative mx-auto max-w-8xl overflow-hidden rounded-[40px] sm:rounded-[72px] ${PRODUCT_HERO_BANNER_HEIGHT}`}
      >
        <LazyVideo
          className="absolute inset-0 h-full w-full object-cover"
          src={hero.heroVideo}
          priority
          preload="auto"
          aria-label={`${hero.heroTitle} ${hero.heroSubtitle} product demonstration video`}
        />

        <div className="relative z-10 flex h-full flex-col justify-end px-2 py-5 sm:px-4 sm:py-10">
          <div className="w-full">
            <h1
              className="w-full text-center font-display font-bold text-neutral-50 tracking-[0.05em] md:tracking-[-0.07em] lg:tracking-[0.0em]"
              style={{
                fontSize: "clamp(2rem, 10vw, 12rem)",
                lineHeight: 0.9,
              }}
            >
              {hero.heroTitle}
            </h1>

  <p className="mt-1 self-start lg:pl-[0.0%] xl:pl-[2%] 2xl:pl-[3.5%] font-display text-base text-white sm:text-4xl">
    {hero.heroSubtitle}
  </p>
</div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mx-auto max-w-8xl py-[48px] sm:py-16 lg:py-[100px]">
        <div className="mx-auto mb-6 flex max-w-[600px] flex-col items-center gap-4 text-center sm:mb-14 sm:mx-0 sm:items-start sm:gap-5 sm:text-left">
          <h2 className="font-display text-2xl font-normal text-zinc-900 sm:text-4xl">
            What is <span className="font-semibold">{hero.heroTitle1}</span>?
          </h2>

          <p className="font-body text-sm font-light leading-relaxed text-neutral-600 sm:text-xl">
            {hero.description}
          </p>

          <SectionHeadingDivider />
        </div>

        {/* FEATURES ACCORDION + 3D */}
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <FeatureAccordion
            items={hero.heroFeatures}
            columns={1}
            idPrefix="isaca-hero-feature"
          />

          {hero.boatImage ? (
            <div className="hidden h-[420px] w-full items-center justify-center overflow-hidden rounded-3xl sm:flex sm:h-[470px]">
              <OptimizedImage
                src={hero.boatImage5}
                alt="ISACA vessel"
                width={1000}
                height={812}
                priority
                sizes="(max-width: 1024px) 100vw, 500px"
                className="h-full w-full object-contain"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
