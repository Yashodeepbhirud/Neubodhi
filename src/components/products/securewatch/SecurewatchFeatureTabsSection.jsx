"use client";

import { useEffect, useState } from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function SecurewatchFeatureTabsSection({
  tabs = [],
  className = "relative overflow-hidden bg-[#F3F2F8] pb-14 sm:pb-20",
  tabsClassName = "mt-8 sm:mt-10",
}) {
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    tabs.forEach((tab) => {
      if (!tab.image) return;
      const img = new window.Image();
      img.src = tab.image;
    });
  }, [tabs]);

  if (!tabs.length) {
    return null;
  }

  const activeTab = tabs[activeFeature];

  return (
    <section className={className}>
      <div className={PAGE_SHELL}>
        <div className={tabsClassName.trim()}>
          <div className="mx-auto grid grid-cols-2 gap-2.5 font-body sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-12">
            {tabs.map((feature, index) => (
              <button
                key={feature.title}
                type="button"
                onClick={() => setActiveFeature(index)}
                className={`flex w-full items-center justify-center gap-1.5 rounded-2xl border px-2.5 py-2.5 text-center font-body text-[11px] font-medium leading-tight transition-all duration-300 sm:inline-flex sm:w-auto sm:shrink-0 sm:gap-2.5 sm:rounded-[14px] sm:px-5 sm:py-3 sm:text-left sm:text-sm ${
                  activeFeature === index
                    ? "border-[#1B1B1B] bg-[#1B1B1B] text-white"
                    : "border-transparent bg-transparent text-[#9A9AA4] hover:text-[#1B1B1B]"
                }`}
              >
                {feature.icon ? (
                  <OptimizedImage
                    src={feature.icon}
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden
                    className={`h-4 w-4 shrink-0 object-contain transition-all duration-300 sm:h-[18px] sm:w-[18px] ${
                      activeFeature === index
                        ? "brightness-0 invert"
                        : "opacity-80"
                    }`}
                  />
                ) : null}
                {feature.title}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mx-auto mt-6 w-full max-w-[1280px] sm:mt-8">
          <div
            className="absolute inset-0 rounded-[32px] bg-[#6C5A9D]/5 blur-3xl sm:rounded-[42px]"
            aria-hidden
          />

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px] sm:rounded-[34px]">
            <OptimizedImage
              key={activeTab.title}
              src={activeTab.image}
              alt={activeTab.title}
              fill
              priority={activeFeature === 0}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="rounded-[22px] object-cover sm:rounded-[34px]"
            />
          </div>

          <p className="mt-5 w-full text-center font-body text-base leading-[1.7] text-[#808080] sm:mt-6 sm:text-xl px-2">
            {activeTab.description}
          </p>
        </div>
      </div>
    </section>
  );
}
