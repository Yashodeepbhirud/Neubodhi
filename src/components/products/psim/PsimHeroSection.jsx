import Image from "next/image";
import {
  PRODUCT_HERO_CONTENT_PT,
  PRODUCT_HERO_GRADIENT,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

export default function PsimHeroSection({
  eyebrow = "Artificial Intelligence for",
  title = "SURVEILLANCE",
  year ="" ,
  image = "/images/main-psim-screen.png",
  imageAlt = "Surveillance AI dashboard",
}) {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: PRODUCT_HERO_GRADIENT }}
    >
      {/* ── Text block ─────────────────────────────────────────── */}
      <div
        className={`relative z-20 ${PRODUCT_PAGE_SHELL} ${PRODUCT_HERO_CONTENT_PT} pb-8 sm:pb-10 md:pb-12`}
      >
        {/* Eyebrow */}
        <p
          className="
            mb-2 sm:mb-3
            font-display font-normal leading-none tracking-[-0.01em]
            text-[#1b1b1b]
            text-[clamp(0.875rem,3vw,2rem)]
          "
        >
          {eyebrow}
        </p>

        {/* Main heading — fluid, never overflows */}
        <h1
          className="
            font-display font-semibold leading-none tracking-[-0.03em]
            bg-gradient-to-r from-[#1b1b1b] to-[#6c5a9d]
            bg-clip-text text-transparent
            w-full
          "
          style={{
            /*
             * clamp(min, preferred, max)
             * min  = fits a 320px screen (320 * ~0.135 ≈ 43px) — no overflow
             * mid  = 13.5vw scales smoothly with viewport
             * max  = caps at ~130px on very wide screens
             * NO scale-x — that was the main overflow culprit
             */
            fontSize: "clamp(1.8rem, 12vw, 9.5rem)",
            lineHeight: 0.9,
          }}
        >
          {title}
        </h1>

        {/* Year badge */}
        <p
          className="
            mt-3 sm:mt-4
            font-display font-semibold tracking-[-0.02em]
            text-[#1b1b1b]
            text-[clamp(1.25rem,4.5vw,3rem)]
          "
        >
          {year}
        </p>
      </div>

      {/* ── Dashboard image ─────────────────────────────────────── */}
      {/*
       * Strategy: the image is in normal flow below the text on
       * mobile/tablet, then absolutely positioned bottom-right on
       * desktop (lg+) so the section expands to contain it without
       * overflow.
       */}

      {/* Mobile / tablet: normal flow, full-width */}
      <div className="relative z-10 mt-4 w-full lg:hidden">
        <Image
          src={image}
          alt={imageAlt}
          width={1800}
          height={1200}
          priority
          className="block h-auto w-full max-w-full object-contain object-bottom"
        />
      </div>

      {/* Desktop (lg+): absolute bottom-right, clipped safely */}
      <div
        className="
          hidden lg:block
          relative z-10
          /* 
           * Give the section enough height so the absolutely-placed
           * image doesn't escape — padding-bottom creates the room.
           */
          pb-[620px] xl:pb-[9000px] 2xl:pb-[570px]
        "
      >
        {/* Purple glow behind image */}
        <div
          className="
            pointer-events-none
            absolute right-[18%] bottom-[12%]
            h-[200px] w-[200px] xl:h-[300px] xl:w-[300px]
            rounded-full bg-[#6c5a9d]/20 blur-3xl
          "
          aria-hidden
        />

        <Image
          src={image}
          alt={imageAlt}
          width={1800}
          height={1200}
          priority
          className="
            absolute bottom-0 right-0
            h-auto
            w-[clamp(480px,58vw,900px)]
            object-contain object-bottom
            select-none
          "
        />
      </div>
    </section>
  );
}