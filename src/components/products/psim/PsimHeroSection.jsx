import Image from "next/image";
import {
  PRODUCT_HERO_CONTENT_PT,
  PRODUCT_HERO_GRADIENT,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

/** Taller than default product heroes — laptop mockup is absolutely positioned. */
const PSIM_HERO_MIN_HEIGHT =
  "min-h-[680px] sm:min-h-[760px] md:min-h-[820px] lg:min-h-[900px] xl:min-h-[940px]";

export default function PsimHeroSection({
  eyebrow = "Artificial Intelligence for",
  title = "SURVEILLANCE",
  image = "/images/main-psim-screen.png",
  imageAlt = "Surveillance AI dashboard",
}) {
  return (
    <section
      className={`relative overflow-x-clip ${PSIM_HERO_MIN_HEIGHT} lg:overflow-visible`}
      style={{ background: PRODUCT_HERO_GRADIENT }}
    >
      <div
        className={`relative z-20 ${PRODUCT_PAGE_SHELL} overflow-visible pb-[200px] sm:pb-[220px] md:pb-[240px] lg:pb-32 xl:pb-36 ${PRODUCT_HERO_CONTENT_PT}`}
      >
        <div className="relative w-full min-w-0 overflow-visible">
          <p className="mb-3 font-display text-base font-normal leading-none tracking-[-0.01em] text-[#1b1b1b] sm:mb-4 sm:text-2xl lg:text-[32px]">
            {eyebrow}
          </p>

          <h1 className="w-fit max-w-[100vw] origin-left overflow-visible bg-gradient-to-r from-[#1b1b1b] to-[#6c5a9d] bg-clip-text font-display text-[clamp(1.375rem,6.5vw,2.125rem)] font-semibold leading-[0.92] tracking-[-0.03em] text-transparent sm:text-[clamp(1.875rem,6vw,2.75rem)] md:text-[clamp(2.25rem,5.5vw,3.5rem)] lg:scale-x-[1.15] lg:whitespace-nowrap lg:text-[130px] lg:leading-[0.8] lg:tracking-[-0.02em] xl:scale-x-[1.25] xl:text-[150px]">
            {title}
          </h1>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-0 z-10">
        <div className="pointer-events-auto relative">
          <div
            className="pointer-events-none absolute right-[18%] bottom-[18%] hidden h-36 w-36 rounded-full bg-[#6c5a9d]/20 blur-3xl sm:block lg:h-[260px] lg:w-[260px]"
            aria-hidden
          />

          <Image
            src={image}
            alt={imageAlt}
            width={1800}
            height={1200}
            priority
            className="relative z-10 block h-auto w-[min(54vw,210px)] select-none object-contain object-bottom sm:w-[min(48vw,320px)] md:w-[min(44vw,420px)] lg:h-[clamp(560px,72vh,820px)] lg:w-auto lg:max-w-[1180px]"
          />
        </div>
      </div>
    </section>
  );
}
