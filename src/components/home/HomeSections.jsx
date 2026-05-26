import Link from "next/link";

export default function HomeSections() {
  return (
    <div className="w-full overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative container mx-auto max-w-[1580px] pt-10 lg:pt-[60px] px-4 sm:px-6 lg:px-20">
        {/* Spline 3D Background */}
        <iframe
          src="https://my.spline.design/nexbotrobotcharacterconcept-IP7BPCreV9vG8CUbN1XkQch0/"
          frameBorder="0"
          allow="autoplay; fullscreen"
          className="spline-bg hidden lg:block"
        ></iframe>

        {/* Hero Content */}
        <div className="relative flex flex-col w-full max-w-[460px] items-center lg:items-start text-center lg:text-start animate-slide-in-left ">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] rounded-full bg-[#185E9B] blur-[63px] sm:hidden -z-10"></div>
          <h1 className="text-zinc-900 text-5xl sm:text-5xl lg:text-6xl font-bold font-['Orbitron'] mb-4 leading-16 sm:leading-18 lg:leading-20">
            Artificial Intelligence & Robotics
            <span className="block lg:hidden">Services</span>
          </h1>

          <div className="max-w-[385px] w-full">
            <p className="text-neutral-400 text-base lg:text-xl mb-8">
              NeuBodhi drives innovation in AI to solve complex engineering
              challenges and advance technology.
            </p>
          </div>

          <Link href="/about">
            <button className="group relative flex items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
              <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
                Learn More
              </span>
              <span className="text-xl absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                ➜
              </span>
            </button>
          </Link>
        </div>
        <div className="hidden lg:block absolute w-[140px] h-10 bg-[#F8F8FF] bottom-4 right-4"></div>
      </section>

      {/* SPACING */}
      <div className="block w-full -mt-68 sm:mt-0 my-10 sm:my-[60px] lg:my-[60px] border lg:border-none bg-linear-to-r from-[#8789FD] to-[#E99C9C] blur-[1.50px]" />

      {/* WHO ARE WE SECTION */}
      <section className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-20 pb-2 sm:pb-10 lg:pb-20">
        <h2 className="text-center text-zinc-900 text-2xl sm:text-5xl font-bold font-['Orbitron'] mb-4 lg:mb-20">
          Who are we?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-15 lg:gap-20 h-auto">
          {/* LEFT */}
          <div className="flex flex-col items-center lg:items-start pt-0 lg:pt-[39px] lg:px-0 px-9">
            <p className="self-stretch mb-8 text-zinc-900 text-base sm:text-xl text-center lg:text-start font-light font-['Exo_2'] leading-8">
              At NeuBodhi, we believe intelligence is the foundation of
              progress. By combining advanced artificial intelligence with
              cutting-edge robotics, we create solutions that go beyond
              automation — they think, adapt, and evolve.
              <br />
              <span className="hidden sm:inline">
                Our mission is simple: to solve complex engineering challenges
                and drive innovation that shapes the future of technology.
                Whether it’s building smarter machines, streamlining industries,
                or advancing research, NeuBodhi stands at the intersection of
                science and possibility.
              </span>
            </p>

            <div className="flex justify-start">
              <Link href="/contact" className="hidden sm:block">
                <button className="group order-3 relative flex items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
                  <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
                    Connect Now
                  </span>
                  <span className="text-xl absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                    ➜
                  </span>
                </button>
              </Link>
            </div>
          </div>

          <div className="block sm:hidden text-center text-neutral-400 text-base font-normal font-['Exo_2'] leading-6">
            We are your partners in:
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-center lg:items-start gap-6 sm:gap-14 lg:gap-14 pl-0 lg:pl-44">
            {["Intelligence", "Robotics", "Business"].map((item) => (
              <div
                key={item}
                className="flex items-end gap-3 max-w-full justify-center lg:justify-start text-center lg:text-left"
              >
                <div className="hidden lg:block w-10 text-right text-neutral-400 pb-1 text-base font-light font-['Exo_2']">
                  your
                </div>
                <div className="w-full max-w-full sm:max-w-[384px] ">
                  <span className="text-zinc-900 text-4xl sm:text-5xl lg:text-6xl font-semibold sm:font-normal lg:font-normal font-['Orbitron'] tracking-wider">
                    {item}{" "}
                  </span>
                  <span className="hidden lg:block text-neutral-400 text-3xl sm:text-5xl lg:text-6xl font-normal font-['Orbitron']">
                    Partners
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Link href="/contact" className="flex sm:hidden justify-center mt-8">
            <button className="group relative flex items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
              <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
                Connect Now
              </span>
              <span className="text-xl absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                ➜
              </span>
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
