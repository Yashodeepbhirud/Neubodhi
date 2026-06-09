import OptimizedImage from "@/components/ui/OptimizedImage";
import ProductSectionBadge from "@/components/products/ProductSectionBadge";

function HighlightBanner({ highlight, className = "", variant }) {
  const isDigitalTwin = variant === "digitalTwin";
  const titleClass = isDigitalTwin
    ? "font-body text-[22px] font-normal leading-[1.25] text-slate-50 sm:text-3xl sm:font-normal lg:text-4xl"
    : "font-body text-[22px] font-semibold leading-[1.25] text-white sm:text-2xl sm:font-semibold sm:leading-tight lg:text-4xl";
  const descriptionClass = isDigitalTwin
    ? "font-body text-sm font-light leading-relaxed text-slate-50/70 sm:text-base lg:text-lg lg:leading-7"
    : "font-body text-sm font-light leading-relaxed text-white/90 sm:text-base";

  return (
    <div className={className}>
      <div className="relative min-h-[3px] w-full overflow-hidden rounded-[32px] sm:min-h-0 sm:h-[360px] sm:rounded-[48px] md:h-[460px] lg:h-[560px]">
        <OptimizedImage
          src={highlight.backgroundImage}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 1280px"
          className="object-cover object-center sm:object-fill sm:object-top"
        />

        <div
          className="absolute inset-y-0 left-0 z-10 w-[125%] bg-gradient-to-r from-black/60 via-black/72 to-transparent sm:w-[58%] sm:from-black/78 sm:via-black/62 lg:w-[50%]"
          aria-hidden
        />

        <div className="relative z-20 flex h-full w-full items-center justify-center px-4 py-8 sm:justify-start sm:px-8 sm:py-0 lg:px-10">
          <div className="flex w-full max-w-[340px] flex-col items-center gap-3 text-center sm:max-w-md sm:gap-5 lg:max-w-[480px]">
            <ProductSectionBadge>{highlight.tag}</ProductSectionBadge>

            <h3 className={titleClass}>{highlight.title}</h3>

            <p className={`max-w-none sm:max-w-md ${descriptionClass}`}>
              {highlight.description}
            </p>
          </div>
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
      className="w-full overflow-hidden bg-[#F7F8FC] px-4 py-10 sm:px-6 sm:py-16 lg:px-20 lg:py-20"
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
              <OptimizedImage
                src={pathImage}
                alt="Section divider"
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="object-contain"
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

                <p className="mt-2 whitespace-pre-line font-body text-sm font-light text-neutral-400 sm:mt-4 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          {/* CENTER IMAGE */}
          <div className="order-1 mx-auto flex w-full max-w-[min(100%,180px)] justify-center sm:max-w-md lg:order-2 lg:-ml-[140px] lg:h-[600px] lg:w-[700px] lg:max-w-none">
            <OptimizedImage
              src={centerImage}
              alt="Project showcase"
              width={700}
              height={800}
              sizes="(max-width: 1024px) 100vw, 700px"
              className="h-auto w-full object-contain"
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
            variant={highlightVariant}
          />
        )}
      </div>
    </section>
  );
}
