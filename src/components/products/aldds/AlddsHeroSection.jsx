import OptimizedImage from "@/components/ui/OptimizedImage";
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
  image = "/images/aldds/aldds-hero.png",
  imageAlt = "ALDDS platform hero visual",
}) {
  const eyebrow =
    heading ?? headingLines?.join(" ") ?? DEFAULT_HEADING;

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: ALDDS_HERO_GRADIENT }}
    >
      <div
        className={`${PRODUCT_PAGE_SHELL} ${PRODUCT_HERO_CONTENT_PT} flex flex-col items-center pb-0`}
      >
        <p className="max-w-[min(100%,720px)] text-center font-display text-xl font-medium leading-snug text-[#1b1b1b] sm:text-2xl md:text-3xl">
          {eyebrow}
        </p>

        <h1
          className="mt-3 w-full text-center font-display font-bold leading-none tracking-tight bg-gradient-to-r from-[#202F44] to-[#2D4E7C] bg-clip-text text-transparent"
          style={{
            fontSize: "clamp(3rem, 12vw, 9rem)",
            lineHeight: 0.95,
          }}
        >
          {title}
        </h1>

        <div className="relative z-10 mx-auto w-full max-w-[1040px] -mt-[calc(clamp(1.5rem,4.5vw,3.5rem)-28px)]">
          <OptimizedImage
            src={image}
            alt={imageAlt}
            width={1800}
            height={1125}
            priority
            sizes="(max-width: 1040px) 100vw, 1040px"
            className="block h-auto w-full object-contain object-center"
          />
        </div>
      </div>
    </section>
  );
}
