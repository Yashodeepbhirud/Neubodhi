import Image from "next/image";

export default function ProjectFeatures({ data }) {
  if (!data || !data.heading) return null;

  return (
    <section
      className="relative w-full px-5 sm:px-10 lg:px-[80px] py-9 sm:py-35 bg-[#0B0E14] overflow-hidden"
      role="region"
      aria-label="Features section"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src={data.backgroundImage}
          alt="Features background"
          fill
          className="object-cover opacity-30 rotate-90 sm:rotate-6"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-28 items-center text-center lg:text-left">
        {/* Left */}
        <div className="w-full">
          <h2 className="font-['Orbitron'] text-3xl lg:text-4xl font-normal text-slate-50 leading-tight">
            {data.heading}
          </h2>

          <p className="font-['Exo_2'] text-lg lg:text-xl font-light text-violet-100 leading-8 mt-4">
            {data.description}
          </p>
        </div>

        {/* Right Cards */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-2 gap-5 lg:gap-10">
          {data.cards.map((card, index) => {
            const valueParts = card.value.split(" ");
            const hasUnit = valueParts.length > 1;
            const mainValue = valueParts[0];
            const unit = valueParts[1];

            return (
              <div
                key={index}
                className={`w-full rounded-[32px] px-6 py-8 flex flex-col justify-start items-start gap-2.5 overflow-hidden ${
                  card.variant === "primary" ? "bg-indigo-700" : "bg-slate-50"
                }`}
              >
                <div className="flex flex-col justify-center items-start gap-4 w-full text-left">
                  <h3 className={`w-full font-['Orbitron'] text-4xl sm:text-5xl lg:text-6xl font-semibold ${card.variant === "primary" ? "text-slate-50" : "text-zinc-900"}`}>
                    {mainValue}
                    {hasUnit && (
                      <span className="text-lg sm:text-xl lg:text-2xl font-semibold align-super ml-1">{unit}</span>
                    )}
                  </h3>
                  <p className={`w-full font-['Exo_2'] text-base sm:text-lg lg:text-xl font-light leading-7 ${card.variant === "primary" ? "text-slate-50" : "text-neutral-900"}`}>
                    {card.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
