import OptimizedImage from "@/components/ui/OptimizedImage";
import {
  PRODUCT_HERO_CONTENT_PB,
  PRODUCT_HERO_CONTENT_PT,
  PRODUCT_HERO_GRADIENT_CLASS,
  PRODUCT_HERO_MEDIA_HEIGHT,
  PRODUCT_HERO_MIN_HEIGHT,
  PRODUCT_PAGE_SHELL,
} from "@/components/products/productHeroShared";

const DEFAULT_BOTTOM_MEDIA_HEIGHT =
  "h-[min(52vw,340px)] sm:h-[min(48vw,460px)] md:h-[min(44vw,580px)] lg:h-[clamp(520px,68vh,760px)]";

/**
 * Centered eyebrow + gradient title + hero media (GBAS, NeuroGen, Digital Twin).
 * Copy is passed via props — do not hardcode product text here.
 */
export default function ProductCenteredTitleHero({
  eyebrow,
  title,
  imageSrc,
  imageAlt,
  eyebrowClassName = "text-center font-display text-2xl font-normal text-[#1b1b1b] sm:text-[32px]",
  titleClassName = "mt-4 bg-gradient-to-r from-[#1b1b1b] to-[#6c5a9d] bg-clip-text text-center font-display text-5xl font-bold leading-none text-transparent sm:text-8xl lg:text-[150px]",
  imageClassName = "object-contain object-bottom",
  sectionClassName = "",
  sectionMinHeightClassName,
  gradientClassName = PRODUCT_HERO_GRADIENT_CLASS,
  contentClassName = `mx-auto flex w-full max-w-[1280px] flex-col items-center px-4 sm:px-0 ${PRODUCT_HERO_CONTENT_PT} ${PRODUCT_HERO_CONTENT_PB}`,
  imageSizes = "(max-width: 768px) 100vw, 984px",
  imageFill = true,
  imageWidth,
  imageHeight,
  mediaVariant = "inline",
  mediaContainerClassName = `relative w-full max-w-[min(100%,1240px)] ${DEFAULT_BOTTOM_MEDIA_HEIGHT}`,
  mediaHeightClassName = PRODUCT_HERO_MEDIA_HEIGHT,
  mediaSpacingClassName = "mt-2 sm:mt-4",
  bottomMediaZClassName = "z-10",
  bottomMediaAlign = "center",
  bottomMediaWrapperClassName = "px-4 sm:px-6 md:px-20",
  textBlockClassName = "",
}) {
  const sectionMinHeight = sectionMinHeightClassName ?? PRODUCT_HERO_MIN_HEIGHT;
  const bottomAttached = mediaVariant === "bottom";
  const bottomJustifyClassName =
    bottomMediaAlign === "end"
      ? "justify-center md:justify-end"
      : "justify-center";

  const imageNode = imageFill ? (
    <OptimizedImage
      src={imageSrc}
      alt={imageAlt}
      fill
      priority
      sizes={imageSizes}
      className={imageClassName}
    />
  ) : (
    <OptimizedImage
      src={imageSrc}
      alt={imageAlt}
      width={imageWidth}
      height={imageHeight}
      priority
      className={imageClassName}
    />
  );

  const sectionLayoutClassName = bottomAttached
    ? "flex flex-col md:block"
    : "";

  const bottomMediaLayoutClassName = bottomAttached
    ? "relative mt-auto w-full shrink-0 md:absolute md:inset-x-0 md:bottom-0 md:mt-0"
    : "";

  return (
    <section
      className={`relative w-full overflow-x-clip ${sectionLayoutClassName} ${sectionMinHeight} ${gradientClassName} ${sectionClassName}`}
    >
      <div className={`relative z-20 shrink-0 ${PRODUCT_PAGE_SHELL}`}>
        <div className={contentClassName}>
          {textBlockClassName ? (
            <div className={textBlockClassName}>
              <p className={eyebrowClassName}>{eyebrow}</p>
              <h1 className={titleClassName}>{title}</h1>
            </div>
          ) : (
            <>
              <p className={eyebrowClassName}>{eyebrow}</p>
              <h1 className={titleClassName}>{title}</h1>
            </>
          )}

          {!bottomAttached ? (
            <div className={`${mediaHeightClassName} ${mediaSpacingClassName}`}>
              {imageNode}
            </div>
          ) : null}
        </div>
      </div>

      {bottomAttached ? (
        <div
          className={`pointer-events-none ${bottomMediaLayoutClassName} ${bottomMediaZClassName} flex items-end pb-0 ${bottomMediaWrapperClassName} ${bottomJustifyClassName}`}
        >
          <div className={`${mediaContainerClassName} shrink-0 leading-none`}>
            {imageNode}
          </div>
        </div>
      ) : null}
    </section>
  );
}
