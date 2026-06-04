import Image from "next/image";
import {
  PRODUCT_HERO_CONTENT_PT,
  PRODUCT_HERO_MIN_HEIGHT,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

const TITLE_GRADIENT_STYLE = {
  backgroundImage: "linear-gradient(90deg, #1B1B1B 0%, #3D8EFF 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

const DEFAULT_HEADING = "Data Collection & Leak Detection Platform";

export default function AlddsHeroSection({
  heading,
  headingLines,
  title,
  description,
  image = "/aldds/aldds-hero.png",
  imageAlt = "ALDDS platform hero visual",
}) {
  const eyebrow =
    heading ?? headingLines?.join(" ") ?? DEFAULT_HEADING;

  return (
    <section
      className={`relative flex w-full flex-col overflow-x-clip ${PRODUCT_HERO_MIN_HEIGHT}`}
      style={{
        background:
          "linear-gradient(90deg, #f8f8ff 0%, rgba(223, 235, 255, 0.4) 48%, #ffffff 100%)",
      }}
    >
      <div
        className={`${PRODUCT_PAGE_SHELL} relative z-10 grid h-full min-h-0 flex-1 grid-cols-1 gap-5 overflow-visible pb-8 sm:gap-6 sm:pb-10 lg:grid-cols-[minmax(0,46%)_minmax(0,54%)] lg:items-stretch lg:gap-8 lg:pb-0 xl:grid-cols-[minmax(0,44%)_minmax(0,56%)] ${PRODUCT_HERO_CONTENT_PT}`}
      >
        <div className="relative z-30 flex min-h-0 min-w-0 flex-col justify-start lg:max-w-[600px] lg:justify-center lg:pr-4 lg:pb-16">
          <div className="lg:-translate-y-5 xl:-translate-y-6">
            <p className="max-w-full font-display text-[clamp(0.6875rem,2.35vw,2rem)] font-medium leading-[1.12] tracking-[-0.01em] whitespace-nowrap text-[#1b1b1b] sm:text-[clamp(0.8125rem,2.05vw,1.75rem)] lg:text-[32px] lg:leading-[1.1]">
              {eyebrow}
            </p>

            <h1
              className="mt-3 w-fit max-w-full font-display text-[clamp(2.75rem,13vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.02em] sm:mt-4 lg:mt-5 lg:text-[112px] lg:leading-[0.86] xl:text-[140px]"
              style={TITLE_GRADIENT_STYLE}
            >
              {title}
            </h1>

            {description ? (
              <p className="mt-4 max-w-[520px] font-body text-sm font-light leading-relaxed text-[#808080] sm:mt-5 sm:text-base sm:leading-[1.6] md:text-lg lg:mt-6">
                {description}
              </p>
            ) : null}
          </div>
        </div>

        <div className="relative z-10 flex min-h-[220px] w-full min-w-0 items-end justify-center sm:min-h-[260px] lg:min-h-0 lg:h-full lg:justify-end">
          <Image
            src={image}
            alt={imageAlt}
            width={3884}
            height={2388}
            priority
            className="block h-auto w-full max-h-[min(50vw,300px)] max-w-[min(100%,480px)] object-contain object-bottom sm:max-h-[340px] sm:max-w-[540px] md:max-h-[380px] md:max-w-[620px] lg:max-h-[min(54vh,480px)] lg:max-w-[min(100%,760px)] xl:max-h-[500px] xl:max-w-[820px]"
            sizes="(max-width: 1024px) 92vw, 52vw"
          />
        </div>
      </div>
    </section>
  );
}
