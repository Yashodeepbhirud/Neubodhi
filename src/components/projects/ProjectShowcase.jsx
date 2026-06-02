import Image from "next/image";

function HighlightBanner({ highlight, className = "", variant }) {
  const isDigitalTwin = variant === "digitalTwin";

  return (
    <div className={className}>
      <div className="relative h-[280px] overflow-hidden rounded-3xl sm:h-[360px] sm:rounded-[48px] md:h-[460px] lg:h-[560px]">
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
            <div className="flex w-full max-w-md flex-col items-start justify-start gap-4 sm:max-w-lg lg:max-w-md">
              <div className="inline-flex items-center justify-center gap-2.5 rounded-[72px] bg-violet-50 p-3 sm:p-4 self-center">
                <div className="justify-center text-zinc-900 text-xs font-normal font-['Exo_2'] sm:text-sm">
                  {highlight.tag}
                </div>
              </div>
              <div className="flex flex-col items-start justify-start gap-3 self-stretch sm:gap-4">
                <div className="self-stretch text-center text-slate-50 text-2xl font-normal font-['Exo_2'] sm:text-3xl">
                  {highlight.title}
                </div>
                <div className="w-full max-w-sm text-center text-slate-50/70 text-sm font-light font-['Exo_2'] sm:max-w-md sm:text-base">
                  {highlight.description}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-md text-left">
              <span className="inline-flex items-center rounded-full bg-violet-50 px-4 py-2 text-xs font-medium text-zinc-900 font-['Exo_2'] sm:text-sm">
                {highlight.tag}
              </span>

              <h3 className="mt-5 text-2xl font-semibold leading-tight text-white font-['Exo_2'] sm:text-3xl lg:text-4xl">
                {highlight.title}
              </h3>

              <p className="mt-4 text-sm font-light leading-relaxed text-white/90 font-['Exo_2'] sm:text-base">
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
      className="w-full bg-[#F7F8FC] overflow-hidden py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-20"
      aria-label="Project showcase section"
    >
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* HEADING */}
        <div className="text-center mb-6 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-['Orbitron'] text-neutral-400">
            {heading.line1.normal}{" "}
            <span className="font-medium text-zinc-900">
              {heading.line1.bold}
            </span>
          </h2>

          <h3 className="text-3xl sm:text-5xl md:text-7xl font-medium font-['Orbitron'] text-zinc-900">
            {heading.line2.bold}{" "}
            <span className="font-normal text-zinc-400">
              {heading.line2.normal}
            </span>
          </h3>
        </div>

        {/* PATH IMAGE */}
        {pathImage && (
          <div className="relative w-screen left-1/2 -translate-x-1/2 mb-6">
            <div className="relative mx-auto w-full h-20 sm:h-40 lg:h-[120px]">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-10 lg:gap-62">
          {" "}
          {/* LEFT FEATURES */}
          <div className="order-2 lg:order-1 space-y-6 sm:space-y-20 text-left max-w-xs mx-auto lg:mx-0">
            {leftFeatures.map((item, index) => (
              <div key={index}>
                <h4 className="text-zinc-900 text-base sm:text-xl lg:text-2xl font-semibold font-['Exo_2']">
                  {item.title}
                </h4>

                <p className="text-neutral-400 text-sm sm:text-base font-light font-['Exo_2'] mt-2 sm:mt-4">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          {/* CENTER IMAGE */}
          <div className="order-1 lg:order-2 flex justify-center w-full lg:w-[700px] h-auto lg:h-[600px] mx-auto lg:-ml-[140px]">
            <Image
              src={centerImage}
              alt="Project showcase"
              width={700}
              height={800}
              className="object-contain"
              priority
            />
          </div>
          {/* RIGHT FEATURES */}
          <div className="order-3 space-y-6 sm:space-y-20 text-left lg:text-right max-w-xs mx-auto">
            {" "}
            {rightFeatures.map((item, index) => (
              <div key={index}>
                <h4 className="text-zinc-900 text-base sm:text-xl lg:text-2xl font-semibold font-['Exo_2']">
                  {item.title}
                </h4>

                <p className="text-neutral-400 text-sm sm:text-base font-light font-['Exo_2'] mt-2 sm:mt-4">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {highlight && <HighlightBanner highlight={highlight} className="mt-20" />}
      </div>
    </section>
  );
}
