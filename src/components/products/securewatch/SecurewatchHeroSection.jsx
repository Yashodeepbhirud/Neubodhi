import OptimizedImage from "@/components/ui/OptimizedImage";
import {
  PRODUCT_HERO_CONTENT_PT,
  PRODUCT_HERO_GRADIENT,
  PRODUCT_HERO_MIN_HEIGHT_TALL,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

export default function SecurewatchHeroSection({
  eyebrow = "Artificial Intelligence for",
  title = "SURVEILLANCE",
  year ="" ,
  image = "/images/securewatch/hero-section.png",
  imageAlt = "Surveillance AI dashboard",
}) {
  return (
    <section
      className={`relative w-full overflow-hidden ${PRODUCT_HERO_MIN_HEIGHT_TALL}`}
      style={{ background: PRODUCT_HERO_GRADIENT }}
    >
      {/* ── Text block ─────────────────────────────────────────── */}
      <div
        className={`relative z-20 ${PRODUCT_PAGE_SHELL} ${PRODUCT_HERO_CONTENT_PT} pb-2 sm:pb-10 md:pb-0`}
      >
        {/* Eyebrow */}
        <p
          className="mx-auto mb-3 max-w-[min(100%,720px)] font-display font-normal leading-none tracking-[-0.01em] text-[#1b1b1b] text-xl sm:text-3xl text-center"
        >
          {eyebrow}
        </p>

        {/* Main heading */}
        <h1
      className="mx-auto w-full font-display font-semibold tracking-[0.0em] text-center bg-gradient-to-r from-[#1b1b1b] to-[#6c5a9d] bg-clip-text text-transparent"
style={{ fontSize: "clamp(1rem, 9.2vw, 9.1rem)", lineHeight: 0.92 }}
        >
          {title}
        </h1>

        {/* Year badge */}
        {year ? (
          <p className="mx-auto mt-4 max-w-[min(100%,720px)] font-display font-semibold tracking-[-0.02em] text-[#1b1b1b] text-[clamp(1.25rem,4.5vw,3rem)] text-center">
            {year}
          </p>
        ) : null}
      </div>

      {/* ── Dashboard image ─────────────────────────────────────── */}
      {/*
       * Strategy: the image is in normal flow below the text on
       * mobile/tablet, then absolutely positioned bottom-right on
       * desktop (lg+) so the section expands to contain it without
       * overflow.
       */}

      {/* ── Hero image ─────────────────────────────────────────── */}
      <div className="relative z-10 mt-[clamp(0.25rem,1cqw,0.75rem)]">
        <div className="mx-auto w-full max-w-[1200px]">
          <OptimizedImage
            src={image}
            alt={imageAlt}
            width={1800}
            height={1200}
            priority
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="block h-auto w-full object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}