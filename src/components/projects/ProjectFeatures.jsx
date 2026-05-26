import Image from "next/image";

export default function Features({ data = {} }) {
  const section = data;
  if (!section) {
    return (
      <div className="w-full py-20 text-center text-white bg-[#0B0E14]">
        Loading features...
      </div>
    );
  }

  return (
    <section
      className="relative w-full px-4 sm:px-6 py-9 sm:py-35 bg-[#0B0E14] overflow-hidden"
      role="region"
      aria-label="Features section"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/Rectangle 23.svg"
          alt="Features background"
          fill
          className="object-cover opacity-30 rotate-90 sm:rotate-6"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-8xl sm:px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-28 items-center text-center lg:text-left">
        {/* Left */}
        <div className="max-w-[450px]">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-['Orbitron'] text-slate-50 leading-[38px] sm:leading-[60px] mb-4">
            {section.heading}
          </h2>

          <p className="text-violet-100 text-sm sm:text-xl lg:text-2xl font-light font-['Exo_2'] leading-9">
            {section.description}
          </p>
        </div>

        {/* Right Cards */}
        <div className="grid grid-cols-2 gap-5 sm:gap-10 mx-auto lg:mx-0 lg:ml-20">
          {section?.cards?.map((card, index) => (
            <div
              key={index}
              className={`w-full max-w-60 rounded-[32px] px-6 py-6 sm:py-10 flex flex-col gap-2.5 shadow-xl min-h-60
                ${
                  card.variant === "primary" ? "bg-indigo-600" : "bg-slate-50"
                }`}
            >
              <h3
                className={`text-4xl sm:text-5xl lg:text-6xl font-['Orbitron'] leading-9
                  ${
                    card.variant === "primary"
                      ? "text-slate-50"
                      : "text-zinc-900"
                  }`}
              >
                {card.value}
              </h3>

              <p
                className={`text-base lg:text-xl font-light font-['Exo_2'] leading-8
                  ${
                    card.variant === "primary"
                      ? "text-slate-50"
                      : "text-neutral-900"
                  }`}
              >
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
