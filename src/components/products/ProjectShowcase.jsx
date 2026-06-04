import Image from "next/image";
import ProductSectionBadge from "@/components/products/ProductSectionBadge";

function HighlightBanner({ highlight, className = "", variant }) {
  const isDigitalTwin = variant === "digitalTwin";

  return (
    <div className={className}>
      <div className="relative h-[240px] overflow-hidden rounded-3xl sm:h-[360px] sm:rounded-[48px] md:h-[460px] lg:h-[560px]">
        <Image
          src={highlight.backgroundImage}
          alt=""
          fill
          priority
          className="object-cover object-[center_35%]"
        />

        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

        <div
          className={`relative z-20 flex h-full items-center px-6 sm:px-12 lg:px-16 ${isDigitalTwin ? "justify-start" : ""}`}
        >
          {isDigitalTwin ? (
            <div className="flex w-full max-w-md flex-col items-start gap-4 sm:max-w-lg lg:max-w-[480px]">
              <ProductSectionBadge>{highlight.tag}</ProductSectionBadge>
              <div className="flex flex-col items-start gap-3 sm:gap-4">
                <h3 className="font-body text-2xl font-normal text-slate-50 sm:text-3xl lg:text-4xl">
                  {highlight.title}
                </h3>
                <p className="max-w-md font-body text-sm font-light text-slate-50/70 sm:text-base lg:text-lg lg:leading-7">
                  {highlight.description}
                </p>
              </div>
            </div>
          ) : (
            <div className="max-w-md text-left">
              <ProductSectionBadge>{highlight.tag}</ProductSectionBadge>

              <h3 className="mt-5 text-2xl font-semibold leading-tight text-white font-body sm:text-3xl lg:text-4xl">
                {highlight.title}
              </h3>

              <p className="mt-4 text-sm font-light leading-relaxed text-white/90 font-body sm:text-base">
                {highlight.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectShowcase({
  data,
  embedded = false,
  highlightVariant,
}) {
  if (!data?.highlight && !data?.heading) return null;

  const {
    heading,
    pathImage,
    centerImage,
    leftFeatures = [],
    rightFeatures = [],
    highlight,
  } = data;

  if (!heading && highlight) {
    return (
      <HighlightBanner
        highlight={highlight}
        className={embedded ? "" : "mt-20"}
        variant={highlightVariant}
      />
    );
  }

  return (
    <section
      className="w-full overflow-hidden bg-[#F7F8FC] px-4 py-10 sm:px-6 sm:py-16 lg:px-20 lg:py-24"
      aria-label="Project showcase section"
    >
      <div className="mx-auto w-full max-w-8xl">
        {/* HEADING */}
        <div className="mb-8 text-center sm:mb-16 lg:mb-20">
          <h2 className="font-display text-3xl text-neutral-400 sm:text-5xl md:text-7xl">
            {heading.line1.normal}{" "}
            <span className="font-medium text-zinc-900">
              {heading.line1.bold}
            </span>
          </h2>

          <h3 className="font-display text-3xl font-medium text-zinc-900 sm:text-5xl md:text-7xl">
            {heading.line2.bold}{" "}
            <span className="font-normal text-zinc-400">
              {heading.line2.normal}
            </span>
          </h3>
        </div>

        {/* PATH IMAGE */}
        {pathImage && (
          <div className="relative -mx-4 mb-6 sm:-mx-6 sm:mb-8 lg:mx-0">
            <div className="relative mx-auto h-16 w-full sm:h-40 lg:h-[120px]">
              <Image
                src={pathImage}
                alt="Section divider"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        )}

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-3 lg:gap-[15.5rem]">
          {/* LEFT FEATURES */}
          <div className="order-2 mx-auto w-full max-w-sm space-y-8 text-left sm:max-w-md sm:space-y-12 lg:order-1 lg:mx-0 lg:max-w-xs lg:space-y-20">
            {leftFeatures.map((item, index) => (
              <div key={index}>
                <h4 className="font-body text-base font-semibold text-zinc-900 sm:text-xl lg:text-2xl">
                  {item.title}
                </h4>

                <p className="mt-2 font-body text-sm font-light text-neutral-400 sm:mt-4 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          {/* CENTER IMAGE */}
          <div className="order-1 mx-auto flex w-full max-w-[min(100%,320px)] justify-center sm:max-w-md lg:order-2 lg:-ml-[140px] lg:h-[600px] lg:w-[700px] lg:max-w-none">
            <Image
              src={centerImage}
              alt="Project showcase"
              width={700}
              height={800}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
          {/* RIGHT FEATURES */}
          <div className="order-3 mx-auto w-full max-w-sm space-y-8 text-left sm:max-w-md sm:space-y-12 lg:mx-0 lg:max-w-xs lg:space-y-20 lg:text-right">
            {rightFeatures.map((item, index) => (
              <div key={index}>
                <h4 className="font-body text-base font-semibold text-zinc-900 sm:text-xl lg:text-2xl">
                  {item.title}
                </h4>

                <p className="mt-2 font-body text-sm font-light text-neutral-400 sm:mt-4 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {highlight && (
          <HighlightBanner
            highlight={highlight}
            className="mt-10 sm:mt-14 lg:mt-20"
          />
        )}
      </div>
    </section>
  );
}
