import Image from "next/image";

export default function Capabilities({ data = {} }) {
  const topCards = data.topCards || [];
  const center = data.center || {};
  const bottom = data.bottom || [];

  const renderIcon = (src, alt) =>
    src ? (
      <Image
        src={src}
        alt={alt}
        width={24}
        height={24}
      />
    ) : null;

  if (
    topCards.length === 0 &&
    !center.title &&
    bottom.length === 0
  ) {
    return null;
  }

  return (
    <section
      className="w-full py-12 sm:py-28 px-4 sm:px-6"
      aria-label="Capabilities section"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-32">

        {/* TOP CARDS */}
        {topCards.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16">
            {topCards.map((card, index) => {
              const icons = card.icons || [];

              return (
                <div
                  key={index}
                  className="space-y-6 text-center"
                >
                  <span className="inline-block mx-auto px-4 py-4 text-sm rounded-3xl bg-violet-50 text-zinc-900 font-normal font-['Exo_2']">
                    {card.tag}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-medium text-zinc-900 font-['Exo_2']">
                    {card.title}
                  </h3>

                  <p className="text-zinc-600 text-sm sm:text-lg lg:text-xl font-light font-['Exo_2']">
                    {card.description}
                  </p>

                  <div className="flex items-center justify-center gap-8 pt-6 text-sm text-zinc-600">
                    <div className="flex items-center gap-6">
                      {renderIcon(icons[0], "icon-left")}

                      <div className="relative flex flex-col items-center">
                        <span className="text-zinc-900 text-base font-light font-['Exo_2']">
                          {card.highlight}
                        </span>

                        <div className="w-full mt-1 border-t border-dashed border-zinc-400" />
                      </div>

                      {renderIcon(icons[1], "icon-right")}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CENTER */}
        {center.title && (
          <div className="text-center max-w-4xl mx-auto">
            {center.tag && (
              <span className="inline-block px-4 py-4 mb-8 text-sm rounded-3xl bg-violet-50 text-zinc-900 font-normal font-['Exo_2']">
                {center.tag}
              </span>
            )}

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal text-zinc-900 leading-tight font-['Exo_2']">
              {center.title}
            </h2>

            <p className="mt-6 text-zinc-600 text-sm sm:text-xl lg:text-2xl font-normal font-['Exo_2']">
              {center.description}
            </p>
          </div>
        )}

        {/* BOTTOM */}
        {bottom.length > 0 && (
          <div className="w-full max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-10 text-center">
            {bottom.map((item, index) => (
              <div key={index} className="space-y-3">

                {item.icon && (
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={24}
                    height={24}
                    className="mx-auto"
                  />
                )}

                <h4 className="text-3xl font-semibold text-zinc-900 font-['Exo_2']">
                  {item.title}
                </h4>

                <p className="text-base text-zinc-600 font-light font-['Exo_2']">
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