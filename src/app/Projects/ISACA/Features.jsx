import Image from "next/image";

export default function Features() {
  return (
    <section className="relative w-full px-4 sm:px-6 py-9 sm:py-35 bg-[#0B0E14] overflow-hidden">

      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/Rectangle 23.svg"
          alt="Features background"
          width={1200}
          height={1200}
          className="object-cover  w-[1800px] sm:w-[1400px] lg:w-[1200px] translate-x-4 sm:translate-x-0 translate-y-26 sm:translate-y-18 rotate-90 sm:rotate-4 opacity-32"
          priority
        />
      </div>


      {/* Content */}
      <div className="relative z-10 mx-auto max-w-8xl  sm:px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-28 items-center text-center lg:text-left">

        {/* Left */}
        <div className="max-w-[450px]">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold sm:font-normal font-['Orbitron'] text-slate-50 leading-[38px] sm:leading-[60px] mb-4">
            What We Brought to the Vessel
          </h2>
          <p className="text-violet-100 text-sm sm:text-xl lg:text-2xl font-light sm:font-extralight leading-9 font-['Exo_2']">
            Engineering the intelligence, safety, and autonomy behind real-world
            maritime operations
          </p>
        </div>

        {/* Right Cards */}
        <div className="grid grid-cols-2 gap-5 sm:gap-10 mx-auto lg:mx-0 lg:ml-20">

          <div className="bg-slate-50 w-44 sm:w-60 rounded-[32px] px-6 sm:px-8 py-6 sm:py-10 flex flex-col gap-2.5 shadow-xl h-56 sm:min-h-[260px]">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold lg:font-semibold font-['Orbitron'] text-left text-zinc-900 mb-0 sm:mb-2 leading-9">
                32+
            </h3>
            <p className="text-neutral-900 text-base lg:text-2xl text-left font-light font-['Exo_2'] leading-8">
              Sensors mounted on the vessel
            </p>
          </div>

          <div className="bg-indigo-600 w-44 sm:w-60 rounded-[32px] px-6 sm:px-8 py-6 sm:py-10 flex flex-col gap-2.5 shadow-xl h-56 sm:min-h-[260px]">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl text-slate-50 text-left font-semibold font-['Orbitron'] mb-0 sm:mb-2 leading-9">
                4+
            </h3>
            <p className="text-slate-50 text-base lg:text-xl text-left font-light font-['Exo_2'] leading-8">
              AI models trained for advance autonomy
            </p>
          </div>

          <div className="bg-slate-50 w-44 sm:w-60 rounded-[32px] px-6 sm:px-8 py-6 sm:py-10 flex flex-col gap-2.5 shadow-xl h-56 sm:min-h-[260px]">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl text-left font-semibold font-['Orbitron'] text-zinc-900 mb-0 sm:mb-2 leading-9">
              55 <span className="text-lg">npi</span>
            </h3>
            <p className="text-neutral-900 text-base lg:text-xl text-left font-light font-['Exo_2'] leading-8">
              Average cruising speed which is around 80–90km
            </p>
          </div>

          <div className="bg-slate-50 w-44 sm:w-60 rounded-[32px] px-6 sm:px-8 py-6 sm:py-10 flex flex-col gap-2.5 shadow-xl h-56 sm:min-h-[260px]">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl text-left font-semibold font-['Orbitron'] text-zinc-900 mb-0 sm:mb-2 leading-9">
              5.12 <span className="text-lg">m</span>
            </h3>
            <p className="text-neutral-900 text-base lg:text-xl text-left font-light font-['Exo_2'] leading-8">
              Overall length (LOA) of the vessel
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
