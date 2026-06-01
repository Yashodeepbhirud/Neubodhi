import Link from "next/link";

const HERO_TAGS = [
  "AI-FIRST PRODUCT",
  "ETHICAL SCALING",
  "PROVEN EXPERTISE",
  "ADVANCE RETROFITTING",
];

const PARTNER_ITEMS = ["Intelligence", "Robotics", "Business"];

function AnimatedButton({ label, variant = "dark" }) {
  const isDark = variant === "dark";
  return (
    <button
      className={`group relative flex sm:w-auto min-w-[200px] items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9]  transition-all duration-300 ${
        isDark
          ? "bg-[#1B1B1B] text-zinc-300 hover:bg-gray-900 shadow-[4px_4px_10px_rgba(72,74,184,0.25)]"
          : "bg-[#F8F8FF] text-zinc-900  border-dashed border-black"
      }`}
    >
      <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
        {label}
      </span>
      <span className="text-xl absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
        ➜
      </span>
    </button>
  );
}

export default function HomeSections() {
  return (
    <div className="w-full overflow-hidden">
      {/* HERO SECTION */}
      
      <section className="relative w-full max-w-7xl min-h-[520px] sm:min-h-[560px] lg:min-h-[calc(100vh-100px)] pt-10 lg:pt-[60px] px-4 sm:px-6 lg:px-20 pb-10 lg:pb-16 ">
        {/* Spline 3D — right-aligned on desktop */}
        <iframe
          src="https://my.spline.design/nexbotrobotcharacterconcept-IP7BPCreV9vG8CUbN1XkQch0/"
          frameBorder="0"
          allow="autoplay; fullscreen"
          title="NeuBodhi robot"
          className="spline-bg  hidden lg:block lg:!inset-auto lg:!left-auto lg:!right-[-30%] lg:!top-[42%] lg:!-translate-y-1/2  lg:!h-[100%] lg:!max-h-[980px] z-0"
        />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col w-full max-w-[520px] items-center  lg:items-start text-center lg:text-start animate-slide-in-left">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] rounded-full bg-[#185E9B] blur-[30px] sm:hidden -z-10" />

          <h1 className="text-zinc-900 text-5xl sm:text-5xl lg:text-6xl font-bold font-['Orbitron'] mb-4 leading-tight sm:leading-18 lg:leading-20">
            Artificial Intelligence & Robotics
            <span className="block lg:hidden">Services</span>
          </h1>

          <div className="max-w-[385px] w-full">
            <p className="text-neutral-400 text-base lg:text-xl mb-8">
              NeuBodhi drives innovation in AI to solve complex engineering
              challenges and advance technology.
            </p>
          </div>

          <div className="flex flex-col  gap-4 w-full sm:w-auto items-center justify-center">
  <Link href="/projects" className="w-full sm:w-auto flex justify-center">
    <AnimatedButton label="Explore Products" variant="dark" />
  </Link>

  <Link href="/about" className="w-full sm:w-auto flex justify-center">
    <AnimatedButton label="Know Us Better" variant="light" />
  </Link>
</div>

          <div className="hidden lg:block mt-10 lg:mt-[144px] w-full max-w-[580px] text-center lg:text-start">
            <p className="text-zinc-900 text-base font-normal font-['Orbitron']  whitespace-nowrap">
              WE DON'T HAVE IMAGINE FUTURE - WE ARCHITECT THEM
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3">
              {HERO_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center justify-center rounded-full border border-[#D9D9D9] bg-[#EAF1F6] px-3 py-1.5 sm:px-4 sm:py-2 text-base sm:text-xs font-normal font-['Exo_2'] text-neutral-500 whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:block absolute bottom-20 -right-95 w-[180px] h-[50px] bg-[#F8F8FF] z-[999] "/>
      </section>

      {/* SPACING */}
      <div className="block w-full -mt-2 sm:mt-0 my-8 sm:my-[60px] lg:my-[60px] border lg:border-none bg-linear-to-r from-[#8789FD] to-[#E99C9C] blur-[1.50px]" />

      {/* WHO ARE WE SECTION */}
      <section className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-20 pb-2 sm:pb-10 lg:pb-20 overflow-hidden">
        <h2 className="text-center text-zinc-900 text-2xl sm:text-5xl font-bold font-['Orbitron'] mb-4 lg:mb-20">
          Who are we?
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 xl:gap-20 items-start">
          {/* LEFT */}
          <div className="flex flex-col items-center lg:items-start lg:max-w-[640px] lg:pt-2 xl:pt-[39px]">
            <p className="w-full mb-8 text-zinc-900 text-base sm:text-lg lg:text-xl text-center lg:text-start font-light font-['Exo_2'] leading-7 sm:leading-8">
              &ldquo;Neu (neural) + Bodhi (enlightenment) — intelligent systems,
              awakened.&rdquo; At NeuBodhi, we believe intelligence is the foundation
              of progress. By combining advanced artificial intelligence with
              cutting-edge robotics, we create solutions that go beyond
              automation — they think, adapt, and evolve.
              <br className="hidden sm:block" />
              <span className="hidden sm:inline">
                <br />
                Our mission is simple: to solve complex engineering challenges
                and drive innovation that shapes the future of technology.
                Whether it&apos;s building smarter machines, streamlining industries,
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

          <div className="block sm:hidden text-center text-neutral-400 text-base font-normal font-['Exo_2'] leading-6 mb-8">
            We are your partners in:
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-center lg:items-start gap-6 sm:gap-14 lg:gap-14 pl-0 lg:pl-54">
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
