import OptimizedImage from "@/components/ui/OptimizedImage";
import LazyVideo from "@/components/ui/LazyVideo";
import {
  PRODUCT_HERO_BANNER_HEIGHT,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

export default function RetrofittingHeroSection({
  eyebrow = "ELECTRIC BOAT",
  title = "RETROFITTING",
  image = "/images/retrofitting/retrofitting-hero.svg",
  imageAlt = "Solar-equipped electric boat on open water",
  video = null,
  contentPosition = "top",
  showBottomGradient = false,
}) {
  return (
    <section className="w-full  pt-6 sm:pt-8">
      <div className={PRODUCT_PAGE_SHELL}>
        <div
          className={`relative w-full overflow-hidden rounded-[24px] sm:rounded-[32px] lg:rounded-[72px] ${PRODUCT_HERO_BANNER_HEIGHT}`}
        >
          {video ? (
            <LazyVideo
              src={video}
              priority
              preload="auto"
              aria-label={`${title} product hero video`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <OptimizedImage
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          )}

          {showBottomGradient && (
            <div
              className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#161C2D] via-[#081330]/70 to-transparent"
              aria-hidden
            />
          )}

          <div
            className={`relative z-10 flex h-full flex-col items-center px-4 text-center ${
              contentPosition === "bottom"
                ? "justify-end pt-36 sm:pt-106 lg:pt-134"
                : "justify-start pt-14 sm:pt-12 lg:pt-18"
            }`}
          >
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
