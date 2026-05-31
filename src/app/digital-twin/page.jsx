
import { digitalTwinData } from "@/data/digitalTwin";
import Image from "next/image";

const DigitalTwin = () => {
  return (
    <section className="w-full min-h-screen overflow-hidden">

      {/* ─── Hero  */}
      <div
        style={{
          background:
            "linear-gradient(180deg, #F8F8FF 0%, rgba(223, 235, 255, 0.5) 50%, #DAE5FF 100%)",
        }}
        className="pb-16"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

          {/* Top Row */}
          <div className="pt-16 flex justify-between items-center">
            <h2 className="text-zinc-900 text-2xl lg:text-3xl font-normal font-['Orbitron']">
              {digitalTwinData.title}
            </h2>
            <span className="text-zinc-900 text-2xl lg:text-3xl font-normal font-['Orbitron']">
              {digitalTwinData.year}
            </span>
          </div>

          {/* Hero Section */}
          <div className="relative mt-6">
            <h1 className="text-center text-zinc-900 text-[70px] sm:text-[100px] lg:text-[170px] font-bold font-['Orbitron'] leading-none">
              MONITORING
            </h1>
            <div className="flex justify-center -mt-4 lg:-mt-8">
              <Image
                src={`/jnpaDIgitalTwin/${digitalTwinData.heroImage}`}
                alt="Digital Twin Dashboard"
                width={1100}
                height={650}
                priority
                className="w-full max-w-[1100px] h-auto object-contain"
              />
            </div>
          </div>

        </div>
      </div>

      {/*  What is Digital Twin + Capabilities  */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

        {/* What is Digital Twin */}
        <div className="max-w-[1100px] mx-auto text-center mt-12 lg:mt-16">
          <h2 className="text-[28px] lg:text-[42px] font-['Orbitron'] text-zinc-900">
            {digitalTwinData.section.heading}
          </h2>
          <div className="w-8 h-[2px] bg-zinc-900 mx-auto mt-3 mb-8" />
          <p className="text-neutral-500 text-base lg:text-lg leading-8 max-w-[1000px] mx-auto">
            {digitalTwinData.section.description}
          </p>
        </div>

        {/* Core Capabilities Badge */}
        <div className="flex justify-center mt-12">
          <div className="p-4 bg-violet-50 rounded-3xl inline-flex justify-center items-center gap-2.5">
            <span className="text-zinc-900 text-sm font-normal font-['Exo_2']">
              {digitalTwinData.capabilities.title}
            </span>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="max-w-[1200px] mx-auto mt-16 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-28">
            {digitalTwinData.capabilities.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4"
              >
                {/* Icon + Title */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                    <Image
                      src={`/jnpaDIgitalTwin/${item.icon}.svg`}
                      alt={item.title}
                      width={48}
                      height={48}
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-[22px] font-semibold text-zinc-800 font-['Exo_2']">
                    {item.title}
                  </h3>
                </div>

                {/* Description below */}
                <p className="text-zinc-500 text-xl font-light font-['Exo_2']">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ─── Key Platform Highlights ─── */}
      <div className="mt-[79px] relative w-full bg-[#1B1B1B] overflow-hidden">

        {/* gradient SVG */}
        <Image
          src={`/jnpaDIgitalTwin/${digitalTwinData.keyPlatformHighlights.gradientImage}`}
          alt=""
          width={1447}
          height={515}
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[90.18deg] mix-blend-color-dodge blur-lg pointer-events-none"
        />

        {/* Content */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-20 lg:gap-56">

            {/*  heading + subtitle */}
            <div className="w-full lg:w-[522px] flex flex-col gap-4 shrink-0">
              <h2 className="w-full lg:w-96 text-slate-50 text-3xl lg:text-4xl font-normal font-['Orbitron'] leading-[60px]">
                {digitalTwinData.keyPlatformHighlights.heading}
              </h2>
              <p className="text-violet-100 text-xl lg:text-2xl font-extralight font-['Exo_2'] leading-9">
                {digitalTwinData.keyPlatformHighlights.subheading}
              </p>
            </div>

            {/* stat cards */}
            <div className="flex flex-wrap gap-12 justify-start items-start">
              {digitalTwinData.keyPlatformHighlights.stats.map((stat, index) => (
                <div
                  key={stat.id}
                  className={`w-60 h-64 px-6 py-8 rounded-[32px] inline-flex flex-col justify-center items-start gap-2.5
                    ${index === 1 ? "bg-indigo-700" : "bg-slate-50"}`}
                >
                  <div className="w-48 flex flex-col justify-start items-start gap-4">
                    <div
                      className={`self-stretch h-14 font-semibold font-['Orbitron'] leading-9
                        ${stat.id === 4 ? "text-5xl" : "text-6xl"}
                        ${index === 1 ? "text-slate-50" : "text-zinc-900"}`}
                    >
                      {stat.value}
                    </div>
                    <div
                      className={`self-stretch text-xl font-light font-['Exo_2'] leading-8
                        ${index === 1 ? "text-slate-50" : "text-zinc-900"}`}
                    >
                      {stat.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </section>
  );
};

export default DigitalTwin;