import OptimizedImage from "@/components/ui/OptimizedImage";
import ProductSectionBadge from "@/components/products/ProductSectionBadge";

export default function ProjectCapabilities({ data }) {
  if (!data) return null;

  const { topCards, center, chargeCapacity, bottom } = data;
  const hasContent =
    topCards.length > 0 ||
    (Array.isArray(center) ? center.length > 0 : center.title) ||
    bottom.length > 0;

  if (!hasContent) return null;

  const renderIcon = (src, alt) =>
    src ? <OptimizedImage src={src} alt={alt} width={24} height={24} /> : null;

  return (
    <section
      className="w-full px-4 py-0 sm:px-6 sm:py-16 lg:px-20 lg:py-0"
      aria-label="Capabilities section"
    >
      <div className="mx-auto w-full max-w-8xl space-y-10 sm:space-y-20 lg:space-y-10">
        {/* TOP CARDS */}
        {topCards.length > 0 && (() => {
          const topCard = topCards[0];
          const boatVisual =
            topCard?.boatImage ?? topCard?.boatOptimizedImage;

          return (
          <div className="grid grid-cols-1 items-stretch gap-8 overflow-visible rounded-4xl lg:grid-cols-2 lg:gap-[7.5rem]">
            {/* LEFT SIDE - Content */}
            {topCards.map((card, index) => (
              <div
                key={index}
                className="flex flex-col justify-center space-y-5 px-1 py-2 sm:space-y-6 sm:p-6 lg:space-y-8 lg:p-16"
              >
                {/* Tag */}
                <ProductSectionBadge className="mx-auto">
                  {card.tag}
                </ProductSectionBadge>

                {/* Title */}
                <h3 className="text-center font-body text-2xl font-medium text-zinc-900 sm:text-3xl lg:text-5xl">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-center font-body text-sm font-light leading-relaxed text-zinc-600 sm:text-base lg:text-[20px]">
                  {card.description}
                </p>

                {/* Specs Grid - 3 columns */}
                {card.specs && card.specs.length > 0 && (
                  <div className="flex flex-wrap items-start justify-center gap-x-6 gap-y-8 pt-2 sm:gap-x-10 sm:gap-y-10 sm:pt-4 lg:gap-x-16 lg:gap-y-8 lg:pt-6">
                    {card.specs.map((spec, specIndex) => (
                      <div
                        key={specIndex}
                        className="flex flex-col items-center text-center gap-3"
                      >
                        {spec.icon && (
                          <div className="w-12 h-12 flex items-center justify-center">
                            <OptimizedImage
                              src={spec.icon}
                              alt={spec.label}
                              width={40}
                              height={40}
                            />
                          </div>
                        )}
                        <div className="flex flex-col gap-1">
                          <h4 className="text-sm sm:text-base font-medium text-zinc-900 font-body">
                            {spec.label}
                          </h4>
                          <p className="text-xs text-zinc-600 font-light font-body">
                            {spec.range}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* RIGHT SIDE - Boat visual (optional background; ISACA: boat only) */}
            {boatVisual ? (
              <div
                className={`relative flex min-h-[320px] w-full items-center justify-center overflow-hidden sm:min-h-[420px] lg:min-h-[520px] ${data.hideTopVisualOnMobile ? "hidden lg:flex" : ""}`}
              >
                {topCard.backgroundImage ? (
                  <OptimizedImage
                    src={topCard.backgroundImage}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="rounded-[72px] object-cover"
                  />
                ) : null}

                <OptimizedImage
                  src={boatVisual}
                  alt="ISACA vessel"
                  width={1000}
                  height={812}
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className={
                    topCard.backgroundImage
                      ? "absolute top-1/2 -left-68 z-20 h-auto w-[150%] max-w-none -translate-y-1/2 object-contain"
                      : "relative z-10 h-full w-full max-h-[520px] object-contain object-center"
                  }
                />
              </div>
            ) : null}
          </div>
          );
        })()}

        {/* CENTER - Two Cards Side by Side */}
        {Array.isArray(center) && center.length > 0 && (
          <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-52 xl:gap-0">
            {center.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center space-y-4 px-2 text-center sm:space-y-6"
              >
                {/* Tag */}
                {item.tag ? (
                  <ProductSectionBadge>{item.tag}</ProductSectionBadge>
                ) : null}

                {/* Title */}
                <h3 className="font-body text-xl font-normal text-zinc-900 sm:text-3xl lg:text-4xl">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="max-w-[520px] font-body text-sm font-light leading-relaxed text-zinc-600 sm:text-base lg:text-lg">
                  {item.description}
                </p>

                {/* Bottom Info */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2 sm:gap-6 sm:pt-4">
                  {item.distance && (
                    <div className="flex flex-col items-center">
                    <div className="flex items-center gap-6">
                      <OptimizedImage
                        src="/images/isaca/icons/boat-icon.svg"
                        alt="distance"
                        width={16}
                        height={16}
                      />
                      <span className="text-base text-zinc-600 font-light font-body">
                        {item.distance}
                      </span>                     
                      <OptimizedImage
                        src="/images/isaca/icons/boat-icon.svg"
                        alt="distance"
                        width={16}
                        height={16}
                      />
                    </div>
                     <div className="mt-2 w-[140px] border-b border-dashed border-zinc-300" />
                    </div>
                  )}
                  {item.control && (
                    <div className="flex flex-col items-center">
                    <div className="flex items-center gap-6">
                      <OptimizedImage
                        src="/images/isaca/icons/steering-wheel-icon.svg"
                        alt="control"
                        width={16}
                        height={16}
                      />
                      <span className="text-base text-zinc-600 font-light font-body">
                        {item.control}
                      </span>
                      <OptimizedImage
                        src="/images/isaca/icons/steering-wheel-icon.svg"
                        alt="control"
                        width={16}
                        height={16}
                      />
                    </div>
                    <div className="mt-2 w-[180px] border-b border-dashed border-zinc-300" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CHARGE CAPACITY - Center Section */}
        {chargeCapacity && chargeCapacity.title && (
          <div className="mx-auto max-w-4xl space-y-4 px-2 text-center sm:space-y-6">
            {chargeCapacity.tag ? (
              <ProductSectionBadge>{chargeCapacity.tag}</ProductSectionBadge>
            ) : null}

            <h2 className="font-body text-3xl font-normal text-zinc-900 sm:text-5xl lg:text-6xl">
              {chargeCapacity.title}
            </h2>

            <p className="font-body text-sm font-light leading-relaxed text-zinc-600 sm:text-lg lg:text-xl">
              {chargeCapacity.description}
            </p>
          </div>
        )}

        {/* BOTTOM - Specs Grid */}
        {bottom.length > 0 && (
          <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-6 px-2 text-center sm:grid-cols-3 sm:gap-10 lg:gap-12 [&>*:last-child:nth-child(odd)]:col-span-2 [&>*:last-child:nth-child(odd)]:max-w-[240px] [&>*:last-child:nth-child(odd)]:justify-self-center sm:[&>*:last-child:nth-child(odd)]:col-span-1 sm:[&>*:last-child:nth-child(odd)]:max-w-none sm:[&>*:last-child:nth-child(odd)]:justify-self-auto">
            {bottom.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center space-y-3 sm:space-y-4"
              >
                {item.icon && (
                  <OptimizedImage
                    src={item.icon}
                    alt={item.title}
                    width={32}
                    height={32}
                    className="mx-auto"
                  />
                )}

                <h4 className="text-2xl sm:text-3xl font-bold text-zinc-900 font-body">
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-zinc-600 font-light font-body">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
