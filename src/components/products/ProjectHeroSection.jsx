"use client";

import Image from "next/image";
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
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={hero.heroVideo}
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="relative z-10 flex h-full flex-col justify-end px-2 py-5 sm:px-4 sm:py-10">
          <div className="w-full flex justify-start">
            <div className="flex flex-col items-start">
              <h1 className="font-display font-bold text-neutral-50 leading-none tracking-normal sm:tracking-[0.08em] lg:tracking-[0.1em] text-left text-[36px] sm:text-[40px] lg:text-[118px] xl:text-[180px]">
                {hero.heroTitle}
              </h1>
              <p className="mt-0 px-3 font-display text-base text-white leading-none text-left sm:text-2xl lg:text-4xl">
                {hero.heroSubtitle}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mx-auto max-w-8xl py-8 sm:py-16 lg:py-20">
        <div className="mx-auto mb-6 flex max-w-[600px] flex-col items-center gap-4 text-center sm:mb-14 sm:mx-0 sm:items-start sm:gap-5 sm:text-left">
          <h2 className="font-display text-2xl font-normal text-zinc-900 sm:text-4xl">
            What is <span className="font-bold">{hero.heroTitle1}</span>?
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
              <Image
                src={hero.boatImage5}
                alt="ISACA vessel"
                width={1000}
                height={812}
                priority
                className="h-full w-full object-contain"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
