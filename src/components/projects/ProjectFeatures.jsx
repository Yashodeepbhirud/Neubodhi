import Image from "next/image";

function FeatureStatCard({ card, layout = "default" }) {
  const isPrimary = card.variant === "primary";
  const isLightText = isPrimary;

  if (layout === "platformHighlights") {
    return (
      <div
        className={`inline-flex h-64 w-60 flex-col justify-center gap-2.5 rounded-[32px] px-6 py-14 ${
          isPrimary ? "bg-[#484AB8]" : "bg-slate-50"
        }`}
      >
        <div className="flex w-48 flex-col items-start justify-center gap-4">
          <div
            className={`min-h-[56px] self-stretch font-semibold font-['Orbitron'] leading-9 whitespace-pre-line ${
              card.valueClassName ?? "text-6xl"
            } ${isLightText ? "text-slate-50" : "text-zinc-900"}`}
          >
            {card.value}
          </div>
          <p
            className={`self-stretch text-2xl font-light font-['Exo_2'] leading-8 ${
              isLightText ? "text-slate-50" : "text-zinc-900"
            }`}
          >
            {card.text}
          </p>
        </div>
      </div>
    );
  }

  const valueParts = card.value.split(" ");
  const hasUnit = valueParts.length > 1;
  const mainValue = valueParts[0];
  const unit = valueParts[1];

  return (
    <div
      className={`flex w-full min-h-20 flex-col justify-center gap-6 rounded-[32px] px-3 sm:px-10 py-8 sm:py-12 shadow-xl sm:py-16 ${
        isPrimary ? "bg-indigo-600" : "bg-slate-50"
      }`}
    >
      <h3
        className={`font-['Orbitron'] leading-tight ${
          isLightText ? "text-slate-50" : "text-zinc-900"
        }`}
      >
        <span className="whitespace-nowrap text-4xl font-bold sm:text-5xl lg:text-7xl">
          {mainValue}
        </span>
        {hasUnit && (
          <span className="ml-2 align-super whitespace-nowrap text-xl font-bold sm:text-2xl lg:text-4xl">
            {unit}
          </span>
        )}
      </h3>

      <p
        className={`text-base font-light leading-relaxed font-['Exo_2'] sm:text-lg lg:text-xl ${
          isLightText ? "text-slate-50" : "text-neutral-900"
        }`}
      >
        {card.text}
      </p>
    </div>
  );
}

export default function ProjectFeatures({ data }) {
  if (!data?.heading) return null;

  if (data.layout === "platformHighlights") {
    return (
      <section
        className="relative mt-[80px] h-[755px] w-full overflow-hidden bg-[#1B1B1B]"
        style={{
          backgroundImage: `url('${data.backgroundImage}')`,
          backgroundSize: "100% auto",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        role="region"
        aria-label="Key platform highlights"
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-center px-6 lg:px-12">
          <div className="flex w-full flex-col items-center justify-between gap-20 lg:flex-row lg:gap-56">
            <div className="flex w-full shrink-0 flex-col gap-4 lg:w-[522px]">
              <h2 className="w-full text-3xl font-normal font-['Orbitron'] leading-[60px] text-slate-50 lg:w-96 lg:text-4xl">
                {data.heading}
              </h2>
              <p className="text-2xl font-extralight font-['Exo_2'] sm:leading-9 text-violet-100">
                {data.description}
              </p>
            </div>

            <div className="flex flex-wrap items-start justify-start gap-12">
              {data.cards.map((card, index) => (
                <FeatureStatCard
                  key={index}
                  card={card}
                  layout="platformHighlights"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative w-full overflow-hidden bg-[#0B0E14] px-4 py-9 sm:px-6 sm:py-35"
      role="region"
      aria-label="Features section"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={data.backgroundImage}
          alt=""
          fill
          className="-rotate-180 object-cover opacity-20 sm:opacity-30 sm:rotate-6 "
          priority
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-8xl grid-cols-1 items-center gap-12 text-center sm:px-6 lg:grid-cols-2 lg:gap-28 lg:px-20 lg:text-left">
        <div className="max-w-[450px]">
          <h2 className="mb-4 font-['Orbitron'] text-2xl leading-[38px] text-slate-50 sm:text-3xl sm:leading-[60px] lg:text-4xl">
            {data.heading}
          </h2>

          <p className="text-sm font-light leading-9 text-violet-100 font-['Exo_2'] sm:text-xl lg:text-2xl">
            {data.description}
          </p>
        </div>

        <div className="mx-auto grid grid-cols-2 gap-5 sm:gap-10 lg:mx-0 lg:ml-20">
          {data.cards.map((card, index) => (
            <FeatureStatCard key={index} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
