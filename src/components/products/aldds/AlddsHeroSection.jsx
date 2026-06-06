import Image from "next/image";
import {
  PRODUCT_HERO_CONTENT_PT,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

const DEFAULT_HEADING = "Data Collection & Leak Detection Platform";

const ALDDS_HERO_GRADIENT =
  "linear-gradient(180deg, #F8F8FF 0%, #DFEBFF80 50%, #D3DAF5 100%)";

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
      className="relative w-full overflow-hidden [container-type:inline-size]"
      style={{ background: ALDDS_HERO_GRADIENT }}
    >
      <div
        className={`${PRODUCT_PAGE_SHELL} ${PRODUCT_HERO_CONTENT_PT} pb-[calc(1.5cqw+2.5cqw-12px)]`}
      >
        <div className="relative -mt-[clamp(2rem,5vw,5rem)] aspect-[1440/760] min-w-0 [container-type:inline-size]">
          <div className="absolute left-0 top-[8cqw] z-10 flex w-[58cqw] flex-col items-start text-left">
            <p className="whitespace-nowrap font-display text-[2.35cqw] font-medium leading-snug text-[#1b1b1b]">
              {eyebrow}
            </p>
            <h1
              className="mt-[1cqw] bg-gradient-to-r from-[#202F44] to-[#2D4E7C] bg-clip-text font-display font-bold leading-none text-transparent"
              style={{
                fontSize: "12cqw",
                lineHeight: 0.95,
              }}
            >
              {title}
            </h1>
            {description ? (
              <p className="mt-[2cqw] max-w-xl font-body text-[1.35cqw] font-light leading-relaxed text-[#808080]">
                {description}
              </p>
            ) : null}
          </div>

          <div
            className="absolute right-0 z-20 w-[72cqw] leading-none"
            style={{ bottom: "-1.5cqw" }}
          >
            <Image
              src={image}
              alt={imageAlt}
              width={1800}
              height={1125}
              priority
              sizes="72vw"
              className="block h-auto w-full translate-x-[3.2cqw] translate-y-[calc(2.5cqw-4px)] object-contain object-bottom object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
