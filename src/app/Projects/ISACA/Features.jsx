export default function Features() {
  return (
    <section className="relative w-full px-4 sm:px-6 py-35 bg-[#0B0E14] overflow-hidden">

      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute left-[-35%] top-[10%] w-[3000px] h-[700px] -rotate-12d"
          style={{
          background:
          "linear-gradient(90deg, rgba(63,94,251,0.45) 0%, rgba(63,94,251,0.22) 35%, rgba(63,94,251,0.08) 55%, rgba(63,94,251,0.02) 70%, transparent 85%)",
          filter: "blur(90px)",
          }}
        />
        </div>


      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-28 items-center text-center lg:text-left">

        {/* Left */}
        <div className="max-w-2xl">
          <h2 className="text-5xl font-semibold font-['Orbitron'] text-white leading-[60px] mb-4">
            What We Brought to <br /> the Vessel
          </h2>
          <p className="text-violet-100 text-2xl font-extralight leading-9 font-['Exo_2']">
            Engineering the intelligence, safety, and <br /> autonomy behind real-world
            maritime <br /> operations
          </p>
        </div>

        {/* Right Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mx-auto lg:mx-0 lg:ml-20">

          <div className="bg-slate-50 rounded-[32px] px-8 py-10 flex flex-col gap-2.5 shadow-xl min-h-[260px]">
            <h3 className="text-6xl font-semibold font-['Orbitron'] text-zinc-900 mb-2 leading-9">
                32+
            </h3>
            <p className="text-neutral-900 text-2xl font-light font-['Exo_2'] leading-8">
              Sensors mounted on the vessel
            </p>
          </div>

          <div className="bg-indigo-600 rounded-[32px] px-8 py-10 flex flex-col gap-2.5 shadow-xl min-h-[260px]">
            <h3 className="text-6xl text-slate-50 font-semibold  font-['Orbitron'] mb-2 leading-9">
                4+
            </h3>
            <p className="text-slate-50 text-xl font-light font-['Exo_2'] leading-8">
              AI models trained for advance autonomy
            </p>
          </div>

          <div className="bg-slate-50 rounded-[32px] px-8 py-10 flex flex-col gap-2.5 shadow-xl min-h-[260px]">
            <h3 className="text-6xl font-semibold font-['Orbitron'] text-zinc-900 mb-2 leading-9">
              55 <span className="text-lg">npi</span>
            </h3>
            <p className="text-neutral-900 text-xl font-light font-['Exo_2'] leading-8">
              Average cruising speed which is around 80–90km
            </p>
          </div>

          <div className="bg-slate-50 rounded-[32px] px-8 py-10 flex flex-col gap-2.5 shadow-xl min-h-[260px]">
            <h3 className="text-6xl font-semibold font-['Orbitron'] text-zinc-900 mb-2 leading-9">
              5.12<span className="text-lg">m</span>
            </h3>
            <p className="text-neutral-900 text-xl font-light font-['Exo_2'] leading-8">
              Overall length (LOA) of the vessel
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
