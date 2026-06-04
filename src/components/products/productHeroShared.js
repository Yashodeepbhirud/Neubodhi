/** Shared layout tokens for product detail hero sections. */
export const PRODUCT_PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

/** Top spacing for heroes without a back control (aligns with site header clearance). */
export const PRODUCT_HERO_CONTENT_PT =
  "pt-12 sm:pt-16 md:pt-20 lg:pt-24";

export const PRODUCT_HERO_CONTENT_PB = "pb-6 sm:pb-8";

/** Unified hero band height across product pages (mobile → desktop). */
export const PRODUCT_HERO_MIN_HEIGHT =
  "min-h-[520px] sm:min-h-[580px] lg:min-h-[620px]";

/** Laptop / dashboard heroes with bottom-attached media (NeuroGen, etc.). */
export const PRODUCT_HERO_MIN_HEIGHT_TALL =
  "min-h-[600px] sm:min-h-[720px] lg:min-h-[920px]";

/** Full-bleed banner / video heroes use the same band height. */
export const PRODUCT_HERO_BANNER_HEIGHT = PRODUCT_HERO_MIN_HEIGHT;

/** Media slot below centered title heroes (GBAS, NeuroGen, Digital Twin, etc.). */
export const PRODUCT_HERO_MEDIA_HEIGHT =
  "relative mx-auto w-full max-w-[984px] h-[240px] sm:h-[360px] lg:h-[480px]";

export const PRODUCT_HERO_GRADIENT =
  "linear-gradient(180deg, #F8F8FF 0%, rgba(223, 235, 255, 0.50) 54.33%, #E3DEF2 100%)";

export const PRODUCT_HERO_GRADIENT_CLASS =
  "bg-gradient-to-b from-[#f8f8ff] from-0% via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#e3def2] to-100%";
