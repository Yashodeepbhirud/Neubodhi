import Image from "next/image";
import { FeatureStatCard } from "@/components/products/FeatureStatCard";

const DEFAULT_BACKGROUND = "/rectangle23.svg";

const HEADING_CLASS =
  "font-display text-center text-2xl font-semibold leading-normal text-[#F8F8FF] lg:text-left lg:text-4xl lg:font-normal lg:leading-[60px]";

const DESCRIPTION_BASE =
  "text-center font-body text-sm font-light leading-6 text-[#F8F8FF]/90 lg:text-left lg:text-2xl lg:font-extralight lg:leading-9";

const LAYOUT_PRESETS = {
  grid: {
    section:
      "relative isolate w-full overflow-x-hidden bg-[#1B1B1B] py-8 sm:py-16 lg:py-28",
    description: `${DESCRIPTION_BASE} lg:text-[#E9EAFF]`,
    rowGap: "lg:gap-16 xl:gap-28",
    cardSize: "grid",
  },
  platformHighlights: {
    section:
      "relative isolate mt-12 w-full overflow-x-hidden bg-[#1B1B1B] py-10 sm:mt-16 sm:py-16 lg:mt-20 lg:py-20",
    description: `${DESCRIPTION_BASE} lg:text-violet-100/70`,
    rowGap: "lg:gap-16 xl:gap-24",
    cardSize: "platform",
  },
};

function FeaturesSectionBackgroundMobile({ src }) {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/4 h-1/2 bg-[radial-gradient(ellipse_at_center,rgba(24,94,155,0.35)_0%,rgba(24,94,155,0.18)_38%,rgba(27,27,27,0)_72%)] blur-2xl"
      />
      <Image
        src={src}
        alt=""
        width={1128}
        height={571}
        sizes="100vw"
        className="absolute inset-0 h-full w-full scale-[1.55] translate-x-4 translate-y-32 rotate-90 object-cover opacity-[0.28] mix-blend-color-dodge blur-[5px] md:translate-y-24"
      />
    </>
  );
}

function FeaturesSectionBackgroundDesktop({ src }) {
  return (
    <>
      <div
        aria-hidden
        className="absolute left-[8%] top-1/2 h-[52%] w-[78%] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(24,94,155,0.45)_0%,rgba(24,94,155,0.24)_36%,rgba(27,27,27,0)_72%)] blur-3xl"
      />
      <Image
        src={src}
        alt=""
        width={1128}
        height={571}
        sizes="100vw"
        className="absolute left-[2%] top-1/2 h-[58%] w-[86%] -translate-y-1/2 object-fill opacity-[0.34] mix-blend-color-dodge blur-[5px]"
      />
    </>
  );
}

function FeaturesSectionBackground({ src = DEFAULT_BACKGROUND }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 lg:hidden">
        <FeaturesSectionBackgroundMobile src={src} />
      </div>
      <div className="absolute inset-0 hidden lg:block">
        <FeaturesSectionBackgroundDesktop src={src} />
      </div>
    </div>
  );
}

function getBackgroundSrc(data) {
  return (
    data.sectionBackgroundImage ?? data.backgroundImage ?? DEFAULT_BACKGROUND
  );
}

function HighlightsStatGrid({ cards, size, gridClassName }) {
  const gridLayout =
    gridClassName ?? "grid-cols-2 grid-rows-2";

  return (
    <div
      className={`relative z-10 grid w-full ${gridLayout} items-stretch gap-4 overflow-visible max-lg:min-h-0 sm:gap-5 lg:gap-8 [&>*]:h-full [&>*]:min-h-[190px] [&>*]:overflow-visible`}
    >
      {cards.map((card, index) => (
        <FeatureStatCard key={card.text ?? index} card={card} size={size} />
      ))}
    </div>
  );
}

/**
 * Key platform highlights — single reusable section for all product pages.
 * Pass `data` from product modules (`featuresSection`, `keyPlatformFeatures`, etc.).
 */
export default function ProductKeyHighlightsSection({
  data,
  ariaLabel = "Product highlights",
}) {
  if (!data?.heading || !data?.cards?.length) {
    return null;
  }

  const preset =
    LAYOUT_PRESETS[data.layout === "platformHighlights" ? "platformHighlights" : "grid"];

  return (
    <section
      className={`${preset.section} ${data.sectionClassName ?? ""}`.trim()}
      role="region"
      aria-label={ariaLabel}
    >
      <FeaturesSectionBackground src={getBackgroundSrc(data)} />

      <div className="relative z-10 mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20">
        <div
          className={`flex w-full flex-col items-center gap-5 sm:gap-8 lg:flex-row lg:items-center lg:justify-between ${preset.rowGap}`}
        >
          <div className="flex w-full min-w-0 max-w-full flex-col gap-3 text-center sm:max-w-[370px] sm:gap-4 lg:max-w-[522px] lg:min-w-0 lg:flex-1 lg:text-left">
            <h2 className={HEADING_CLASS}>{data.heading}</h2>
            {data.description ? (
              <p className={preset.description}>{data.description}</p>
            ) : null}
          </div>

          <div className="relative mx-auto w-full min-w-0 max-w-full shrink-0 sm:max-w-[370px] lg:mx-0 lg:w-[432px] lg:max-w-[432px] xl:w-[472px] xl:max-w-[472px]">
            <HighlightsStatGrid
              cards={data.cards}
              size={preset.cardSize}
              gridClassName={data.cardGridClassName}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
