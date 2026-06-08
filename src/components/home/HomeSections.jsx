import ConnectCtaButton from "@/components/ui/ConnectCtaButton";

const HERO_TAGS = [
  "AI-FIRST PRODUCT",
  "ETHICAL SCALING",
  "PROVEN EXPERTISE",
  "ADVANCE RETROFITTING",
];

export default function HomeSections() {
  return (
    <div className="w-full overflow-hidden">
      {/* HERO SECTION — full-width shell; robot anchored to original max-w-7xl box */}
      <section className="relative w-full min-h-[480px] sm:min-h-[520px] lg:min-h-[calc(100vh-140px)] lg:pb-0">
        <div className="absolute inset-x-0 top-0 bottom-0 hidden lg:block">
          <div className="relative mx-auto h-full w-full max-w-7xl overflow-visible">
            <iframe
              src="https://my.spline.design/nexbotrobotcharacterconcept-IP7BPCreV9vG8CUbN1XkQch0/"
              frameBorder="0"
              allow="autoplay; fullscreen"
              title="NeuBodhi robot"
              className="spline-bg z-0 lg:!inset-auto lg:!bottom-0 lg:!left-auto lg:!right-[-37%] lg:!top-auto lg:!block lg:!h-[112%] lg:!max-h-[1020px] lg:!translate-y-0"
            />
            <div className="pointer-events-none absolute bottom-5 -right-114 z-[999] h-9 w-[150px] bg-[#F8F8FF] rounded-[10px]" />
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-8xl px-4 pb-10 pt-10 sm:px-6 md:px-20 lg:pointer-events-none lg:pt-[60px]">
          <div className="flex w-full max-w-[520px] flex-col items-start text-start max-sm:mx-auto max-sm:items-center max-sm:text-center lg:min-h-[calc(100vh-200px)] lg:pointer-events-auto animate-slide-in-left">
            <div className="w-full shrink-0">
              <div className="absolute top-1/4 left-1/2 -z-10 size-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#185E9B] blur-[30px] sm:hidden" />

              <h1 className="mb-4 font-display text-5xl font-bold leading-tight text-zinc-900 sm:leading-18 lg:text-6xl lg:leading-20">
                Artificial Intelligence & Robotics
                <span className="block lg:hidden">Services</span>
              </h1>

              <p className="mb-8 max-w-[385px] font-body text-base text-neutral-500 lg:text-xl">
                NeuBodhi drives innovation in AI to solve complex engineering
                challenges and advance technology.
              </p>

              <div className="flex w-full max-w-[13.5rem] flex-col gap-3 max-sm:mx-auto sm:inline-flex sm:w-auto sm:max-w-none sm:gap-4">
                <ConnectCtaButton href="/products" label="Explore Products" />
                <ConnectCtaButton
                  href="/about"
                  label="Know Us Better"
                  variant="light"
                />
              </div>
            </div>

            <div className="mt-10 hidden w-full max-w-[580px] shrink-0 lg:block lg:mt-auto lg:pt-16 lg:pb-12">
              <p className="font-display text-base font-normal whitespace-nowrap text-zinc-900">
                WE DON&apos;T HAVE IMAGINE FUTURE - WE ARCHITECT THEM
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                {HERO_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#D9D9D9] bg-[#EAF1F6] px-3 py-1.5 font-body text-xs font-normal text-neutral-500 sm:px-4 sm:py-2 sm:text-base"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPACING */}
      <div className="my-8 block w-full border bg-linear-to-r from-[#8789FD] to-[#E99C9C] blur-[1.50px] sm:my-[60px] lg:my-[60px] lg:border-none" />

      {/* WHO ARE WE SECTION */}
      <section className="mx-auto max-w-8xl overflow-hidden px-4 pb-2 sm:px-6 sm:pb-10 lg:px-20 lg:pb-20">
        <h2 className="mb-4 text-center font-display text-2xl font-bold text-zinc-900 sm:text-5xl lg:mb-20">
          Who are we?
        </h2>

        <div className="grid grid-cols-1 items-start gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="flex flex-col items-center lg:max-w-[640px] lg:items-start lg:pt-2 xl:pt-[39px]">
            <p className="mb-8 w-full text-center font-body text-base font-light leading-7 text-zinc-900 sm:text-lg sm:leading-8 lg:text-start lg:text-xl">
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

            <div className="hidden justify-start sm:flex">
              <ConnectCtaButton href="/contact" />
            </div>
          </div>

          <div className="mb-8 block text-center font-body text-base font-normal leading-6 text-neutral-400 sm:hidden">
            We are your partners in:
          </div>

          <div className="flex flex-col items-center gap-6 pl-0 sm:gap-14 lg:items-start lg:gap-14 lg:pl-54">
            {["Intelligence", "Robotics", "Business"].map((item) => (
              <div
                key={item}
                className="flex max-w-full items-end justify-center gap-3 text-center lg:justify-start lg:text-left"
              >
                <div className="hidden w-10 pb-1 text-right font-body text-base font-light text-neutral-400 lg:block">
                  your
                </div>
                <div className="w-full max-w-full sm:max-w-[384px]">
                  <span className="font-display text-4xl font-semibold tracking-wider text-zinc-900 sm:text-5xl sm:font-normal lg:text-6xl lg:font-normal">
                    {item}{" "}
                  </span>
                  <span className="hidden font-display text-3xl font-normal text-neutral-400 sm:text-5xl lg:block lg:text-6xl">
                    Partners
                  </span>
                </div>
              </div>
            ))}
          </div>

          <ConnectCtaButton href="/contact" className="mt-8 sm:hidden" />
        </div>
      </section>
    </div>
  );
}
