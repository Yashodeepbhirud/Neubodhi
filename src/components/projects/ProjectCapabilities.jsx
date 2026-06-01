import Image from "next/image";

export default function ProjectCapabilities({ data }) {
  if (!data) return null;

  const { topCards, center, chargeCapacity, bottom } = data;
  const hasContent =
    topCards.length > 0 ||
    (Array.isArray(center) ? center.length > 0 : center.title) ||
    bottom.length > 0;

  if (!hasContent) return null;

  const renderIcon = (src, alt) =>
    src ? <Image src={src} alt={alt} width={24} height={24} /> : null;

  return (
    <section
      className="w-full py-12 lg:py-24 px-4 sm:px-6"
      aria-label="Capabilities section"
    >
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 space-y-12 sm:space-y-32">
        {/* TOP CARDS */}
        {topCards.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-30 items-stretch rounded-4xl overflow-visible">
            {/* LEFT SIDE - Content */}
            {topCards.map((card, index) => (
              <div
                key={index}
                className="space-y-8 p-8 sm:p-16 flex flex-col justify-center"
              >
                {/* Tag */}
                <span className="inline-block px-4 py-2 text-xs sm:text-sm rounded-full bg-violet-50 text-zinc-900 font-normal font-['Exo_2'] w-fit mx-auto">
                  {card.tag}
                </span>

                {/* Title */}
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-zinc-900 font-['Exo_2'] text-center">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-600 text-sm sm:text-base lg:text-[20px] font-light leading-none text-center font-['Exo_2']">
                  {card.description}
                </p>

                {/* Specs Grid - 3 columns */}
                {card.specs && card.specs.length > 0 && (
                  <div className="flex flex-wrap items-start justify-center gap-20 pt-6">
                    {card.specs.map((spec, specIndex) => (
                      <div
                        key={specIndex}
                        className="flex flex-col items-center text-center gap-3"
                      >
                        {spec.icon && (
                          <div className="w-12 h-12 flex items-center justify-center">
                            <Image
                              src={spec.icon}
                              alt={spec.label}
                              width={40}
                              height={40}
                            />
                          </div>
                        )}
                        <div className="flex flex-col gap-1">
                          <h4 className="text-sm sm:text-base font-medium text-zinc-900 font-['Exo_2']">
                            {spec.label}
                          </h4>
                          <p className="text-xs text-zinc-600 font-light font-['Exo_2']">
                            {spec.range}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* RIGHT SIDE - Boat with Background */}
            {topCards[0]?.boatImage && (
              <div className="relative h-[520px] w-[700px] overflow-visible">
                {/* Background */}
                <Image
                  src={topCards[0].backgroundImage}
                  alt="background"
                  fill
                  priority
                  className="object-cover rounded-[72px]"
                />

                {/* Boat */}
                <Image
                  src={topCards[0].boatImage}
                  alt="boat"
                  width={1000}
                  height={812}
                  priority
                  className="absolute z-20 max-w-none w-[150%] h-auto -left-68 top-50 -translate-y-1/2 object-contain"
                />
              </div>
            )}
          </div>
        )}

        {/* CENTER - Two Cards Side by Side */}
        {Array.isArray(center) && center.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-36 lg:gap-52 xl:gap-0">
            {" "}
            {center.map((item, index) => (
              <div
                key={index}
                className="space-y-6 text-center flex flex-col items-center"
              >
                {/* Tag */}
                {item.tag && (
                  <span className="inline-block px-4 py-2 text-xs sm:text-sm rounded-full bg-violet-50 text-zinc-900 font-normal font-['Exo_2']">
                    {item.tag}
                  </span>
                )}

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-zinc-900 font-['Exo_2']">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-600 text-sm sm:text-base lg:text-lg font-light font-['Exo_2'] max-w-[520px]">
                  {item.description}
                </p>

                {/* Bottom Info */}
                <div className="flex items-center justify-center gap-6 pt-4">
                  {item.distance && (
                    <div className="flex items-center gap-2">
                      <Image
                        src="/icons/temaki-boat.svg"
                        alt="distance"
                        width={16}
                        height={16}
                      />
                      <span className="text-sm text-zinc-600 font-light font-['Exo_2']">
                        {item.distance}
                      </span>
                    </div>
                  )}
                  {item.control && (
                    <div className="flex items-center gap-2">
                      <Image
                        src="/icons/streering.svg"
                        alt="control"
                        width={16}
                        height={16}
                      />
                      <span className="text-sm text-zinc-600 font-light font-['Exo_2']">
                        {item.control}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CHARGE CAPACITY - Center Section */}
        {chargeCapacity && chargeCapacity.title && (
          <div className="text-center max-w-4xl mx-auto space-y-6">
            {chargeCapacity.tag && (
              <span className="inline-block px-4 py-2 text-xs sm:text-sm rounded-full bg-violet-50 text-zinc-900 font-normal font-['Exo_2']">
                {chargeCapacity.tag}
              </span>
            )}

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 font-['Exo_2']">
              {chargeCapacity.title}
            </h2>

            <p className="text-zinc-600 text-sm sm:text-lg lg:text-xl font-light font-['Exo_2']">
              {chargeCapacity.description}
            </p>
          </div>
        )}

        {/* BOTTOM - Specs Grid */}
        {bottom.length > 0 && (
          <div className="w-full max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-12 text-center">
            {bottom.map((item, index) => (
              <div key={index} className="space-y-4 flex flex-col items-center">
                {item.icon && (
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={32}
                    height={32}
                    className="mx-auto"
                  />
                )}

                <h4 className="text-2xl sm:text-3xl font-bold text-zinc-900 font-['Exo_2']">
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-zinc-600 font-light font-['Exo_2']">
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
