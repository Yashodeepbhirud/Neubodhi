import Image from "next/image";
import {
  PRODUCT_HERO_BANNER_HEIGHT,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

export default function RetrofittingHeroSection({
  eyebrow = "ELECTRIC BOAT",
  title = "RETROFITTING",
  image = "/images/retrofitting/hero.png",
  imageAlt = "Solar-equipped electric boat on open water",
}) {
  return (
    <section className="w-full bg-gradient-to-b from-[#F8F8FF] from-0% via-[rgba(223, 235, 255, 0.50)] via-[54.327%] to-[#DEFBF3] to-100% pt-6 sm:pt-8">
      <div className={PRODUCT_PAGE_SHELL}>
        <div
          className={`relative w-full overflow-hidden rounded-[24px] sm:rounded-[32px] lg:rounded-[72px] ${PRODUCT_HERO_BANNER_HEIGHT}`}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />

          <div
            className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/35"
            aria-hidden
          />

          <div className="relative z-10 flex min-h-[inherit] flex-col items-center justify-start px-4 py-14 text-start sm:py-12 lg:py-18">
            <p className="font-display text-xl font-normal leading-none text-white sm:text-2xl lg:text-[32px]">
              {eyebrow}
            </p>
            <h1
              className="mt-3 sm:mt-4 w-full font-display font-bold leading-none tracking-[0.04em] text-white text-center whitespace-nowrap"
              style={{ fontSize: "clamp(2rem, 8.5vw, 9.5rem)", lineHeight: 1 }}
            >
              {title}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
