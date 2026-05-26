import Image from "next/image";

export default function ProjectShowcase({ data }) {
  if (!data || !data.heading) return null;

  const { heading, pathImage, centerImage, leftFeatures, rightFeatures, highlight } = data;

  return (
    <section
      className="w-full bg-[#F7F8FC] overflow-hidden py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-20"
      aria-label="Project showcase section"
    >
      <div className="max-w-7xl mx-auto">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-0">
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
          <div className="order-1 lg:order-2 flex justify-center w-full lg:w-[700px] h-auto lg:h-[600px] mx-auto lg:-ml-[90px]">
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
          <div className="order-3 space-y-6 sm:space-y-20 text-left lg:text-right max-w-xs mx-auto lg:ml-auto">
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

        {/* HIGHLIGHT BANNER */}
        {highlight && (
          <div className="mt-20">
            <div
              className="relative h-[420px] rounded-[48px] overflow-hidden"
              style={{
                backgroundImage: `url('${highlight.backgroundImage}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="hidden sm:block absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-transparent" />

              <div className="relative z-10 h-full flex flex-col justify-center items-center px-12 max-w-md mx-auto text-center">
                <span className="mb-4 rounded-3xl bg-violet-50 px-4 py-3 text-sm text-zinc-900 font-['Exo_2']">
                  {highlight.tag}
                </span>

                <h3 className="text-slate-50 text-xl sm:text-3xl font-semibold font-['Exo_2']">
                  {highlight.title}
                </h3>

                <p className="mt-4 text-slate-50 text-base font-light font-['Exo_2']">
                  {highlight.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
