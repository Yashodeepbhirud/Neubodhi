"use client";

import { FeatureAccordion } from "@/components/products/FeatureAccordion";
import {
  PRODUCT_HERO_BANNER_HEIGHT,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

export default function ProjectHeroSection({ project }) {
  const hero = project.heroSection;

  return (
    <section className={`w-full overflow-hidden pt-6 sm:pt-8 ${PRODUCT_PAGE_SHELL}`}>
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

        <div className="relative z-10 flex h-full flex-col justify-end gap-4 p-5 sm:justify-between sm:gap-0 sm:p-10">
          <div className="w-full">
            <h1 className="font-display text-4xl font-semibold tracking-widest text-neutral-50 sm:text-6xl sm:font-bold lg:text-[141px]">
              {hero.heroTitle}
            </h1>

            <p className="mt-1 font-display text-base text-white sm:mt-2 sm:text-4xl">
              {hero.heroSubtitle}
            </p>
          </div>

          <div className="hidden items-center justify-center font-display text-white sm:flex sm:text-3xl">
            <div className="flex flex-col items-center gap-2 text-slate-50">
              <div className="flex h-8 w-5 justify-center rounded-full border-2 border-slate-50">
                <span className="mt-2 h-2 w-1 animate-scroll-dot rounded-full bg-slate-50" />
              </div>

              <span className="font-body text-sm font-normal tracking-wide">
                Scroll Down
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mx-auto max-w-8xl py-8 sm:py-16 lg:py-24">
        <div className="mx-auto mb-6 max-w-[600px] text-center sm:mb-14 sm:mx-0 sm:text-left">
          <h2 className="mb-4 font-display text-2xl font-normal text-zinc-900 sm:mb-6 sm:text-4xl">
            What is <span className="font-bold">{hero.heroTitle1}</span>?
          </h2>

          <p className="font-body text-sm font-light leading-relaxed text-neutral-600 sm:text-xl">
            {hero.description}
          </p>
        </div>

        {/* FEATURES ACCORDION + 3D */}
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <FeatureAccordion
            items={hero.heroFeatures}
            columns={1}
            idPrefix="isaca-hero-feature"
          />

          {hero.splineUrl ? (
            <div className="hidden sm:flex w-full h-[420px] sm:h-[470px] overflow-hidden rounded-3xl border-neutral-300">
              <iframe
                src={hero.splineUrl}
                className="w-full h-full translate-y-14 -translate-x-8"
                frameBorder="0"
                allow="autoplay; fullscreen"
                title="Product 3D preview"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
