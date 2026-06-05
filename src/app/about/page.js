import Image from "next/image";
import about from "@/data/about";
import Link from "next/link";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function AboutPage() {
  const { hero, mission, culture, leaders, cta } = about;

  return (
    <main className="w-full overflow-x-hidden bg-[#F7F7FB]">
      {/* KNOW US BETTER */}
      <section className={`w-full pt-10 sm:pt-12 ${PAGE_SHELL}`}>
        <div
          className="
            relative
            w-full
            bg-[#151515]
            rounded-[40px] lg:rounded-[72px]
            px-5 py-10
            sm:px-8 sm:py-14
            lg:h-[795px] lg:px-16 lg:py-20
            overflow-visible
            -mt-6 lg:-mt-10
          "
        >
          <h1 className="mb-10 text-center font-display tracking-wide sm:mb-12 lg:mb-20">
            <span className="text-[#8B8B8B] text-3xl font-light lg:text-8xl">
              {hero.titleLight}
            </span>
            <span className="text-3xl font-normal text-white lg:text-8xl">
              &thinsp;{hero.titleBold}
            </span>
          </h1>

          <div className="grid grid-cols-1 items-center lg:grid-cols-3">
            <div className="mx-auto hidden max-w-sm text-center text-lg leading-relaxed text-[#9A9A9A] lg:mx-0 lg:mt-52 lg:ml-24 lg:block lg:text-left lg:text-2xl">
              <p>{hero.quote.text}</p>
              <p className="mt-3 text-base text-white lg:text-xl">
                {hero.quote.author}
              </p>
            </div>

            <div className="relative mx-auto flex w-full max-w-[300px] justify-center lg:my-0 lg:max-w-none">
              <div className="relative h-[340px] w-full overflow-hidden rounded-[40px] bg-[#E8D9C6] lg:h-[420px] lg:w-[360px] lg:rounded-[54px]">
                <video
                  src={hero.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div
                className="
                  absolute top-1/2 z-10 flex -translate-y-1/2 items-center justify-center
                  rounded-full bg-[#151515]
                  right-0 translate-x-1/2
                  h-16 w-16
                  sm:h-20 sm:w-20
                  lg:right-[-40px] lg:h-[120px] lg:w-[185px] lg:translate-x-0
                "
              >
                <span className="hidden text-center font-display text-base text-white lg:block lg:text-2xl">
                  {hero.since}
                </span>
                <span className="block text-center font-display text-[10px] leading-tight text-white sm:text-xs lg:hidden">
                  Est. <br /> 2023
                </span>
              </div>
            </div>

            <div className="hidden lg:block" />
          </div>

          <div className="mx-auto mt-8 max-w-sm text-center text-base leading-relaxed text-[#9A9A9A] lg:hidden">
            <p>{hero.quote.text}</p>
            <p className="mt-3 text-sm text-white">{hero.quote.author}</p>
          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="w-full py-16 sm:py-20 lg:py-28">
        <div
          className={`${PAGE_SHELL} grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-24`}
        >
          <div className="text-center lg:text-left">
            <h2 className="mb-5 font-display text-3xl text-[#1B1B1B] lg:text-5xl">
              {mission.title}
            </h2>

            <p className="w-full text-base leading-relaxed text-[#6E6E6E] lg:text-xl">
              {mission.description}
            </p>
          </div>

          <div className="relative mx-auto hidden aspect-628/486 w-full max-w-2xl overflow-hidden rounded-[40px] bg-black lg:block lg:justify-self-end lg:rounded-[72px]">
            <video
              src={mission.video}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CULTURE QUOTE */}
      <section className="relative h-[400px] w-full overflow-hidden bg-black lg:h-[775px]">
        <Image
          src={culture.backgroundImage}
          alt="Culture"
          fill
          priority
          className="object-cover grayscale"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center sm:px-6 md:px-20">
          <h2
            className="
              mx-auto max-w-screen-2xl
              font-display text-4xl leading-[1.08] text-white
              sm:text-5xl lg:text-8xl xl:text-9xl
            "
          >
            {culture.quote}
          </h2>

          <p className="absolute bottom-8 text-sm tracking-wide text-[#BDBDBD] sm:bottom-10 lg:text-base">
            {culture.stat}
          </p>
        </div>
      </section>

      {/* LEADERS */}
      <section className="w-full bg-[#FAFAFA] py-12 sm:py-16 lg:py-28">
        <div className={`${PAGE_SHELL} text-center`}>
          <h2 className="mb-2 font-display text-3xl text-[#1B1B1B] sm:text-4xl lg:text-6xl">
            {leaders.title}
          </h2>

          <p className="mx-auto mb-10 max-w-xl text-sm text-neutral-400 sm:mb-12 lg:mb-16 lg:text-base">
            {leaders.subtitle}
          </p>

          <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:max-w-none lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
            {leaders.members.map((leader, i) => (
              <div
                key={leader.name}
                className={`flex w-full justify-center ${
                  i === leaders.members.length - 1
                    ? "col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                {/* MOBILE / TABLET CARD */}
                <div className="relative flex w-full max-w-[11.5rem] flex-col items-center text-center sm:max-w-[13.5rem] lg:hidden">
                  <div className="relative aspect-[174/229] w-full overflow-hidden rounded-[24px] sm:rounded-[32px]">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="(max-width: 1024px) 45vw, 220px"
                      priority={i < 2}
                      className="object-cover"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-2 py-2.5 sm:px-3 sm:py-3">
                      <p className="text-[11px] font-medium leading-tight text-white sm:text-sm">
                        {leader.name}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2 px-0.5 text-[10px] font-medium leading-snug text-[#4B4B4B] sm:mt-3 sm:text-xs">
                    {leader.mobileRole || leader.role}
                  </p>
                </div>

                {/* DESKTOP CARD */}
                <div className="hidden lg:block">
                  <div className="group relative h-[480px] w-[380px] overflow-hidden rounded-[40px]">
                    <div className="absolute inset-0 z-0 rounded-[32px] bg-[#F3F5FF] p-6 text-left">
                      <h3 className="text-3xl font-semibold text-[#1B1B1B]">
                        {leader.name}
                      </h3>

                      <p className="mt-1 text-2xl text-[#8A8A8A]">
                        {leader.role}
                      </p>

                      <p className="mt-5 text-xl leading-relaxed text-[#4B4B4B]">
                        &ldquo;{leader.quote}&rdquo;
                      </p>

                      <div className="absolute bottom-2 left-10 h-10 w-10 overflow-hidden rounded-full border border-white">
                        <Image
                          src={leader.image}
                          alt={leader.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div className="absolute inset-0 z-10 overflow-hidden rounded-[40px]">
                      <div
                        className="
                          absolute inset-0 origin-bottom-left overflow-hidden rounded-none
                          transition-all duration-700 ease-in-out
                          group-hover:scale-[0.35] group-hover:rounded-[98px]
                        "
                      >
                        <Image
                          src={leader.image}
                          alt={leader.name}
                          fill
                          priority={i < 2}
                          className="object-cover"
                        />

                        <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-b from-zinc-900/20 to-zinc-900 px-4 py-3">
                          <p className="text-center font-body text-xl font-light leading-6 text-slate-50">
                            {leader.name}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className={`w-full pb-10 sm:pb-14 lg:pb-28 ${PAGE_SHELL}`}>
        <div
          className="
            relative mx-auto grid w-full min-h-[320px]
            grid-cols-1 items-center
            overflow-hidden rounded-[40px] bg-[#151515]
            p-6 sm:p-8 lg:min-h-[640px] lg:grid-cols-2 lg:rounded-[56px] lg:p-14
          "
        >
          <div className="z-10 mx-auto w-full max-w-md text-center lg:mx-0 lg:text-left">
            <h3 className="mb-4 font-body text-3xl leading-tight text-white sm:text-4xl lg:text-6xl">
              {cta.title}
            </h3>

            <p className="mx-auto mb-6 text-sm leading-relaxed text-[#B0B0B0] sm:text-base lg:mx-0 lg:text-lg">
              {cta.description}
            </p>

            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center gap-2 rounded-xl border border-[#D9D9D9] bg-[#1B1B1B] px-5 py-3 text-zinc-200 transition-all duration-300"
            >
              <span className="pr-6 text-base transition-all duration-300 group-hover:-translate-x-3 group-hover:opacity-0 sm:text-lg">
                {cta.buttonText}
              </span>

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-base transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/4 sm:text-lg">
                ➜
              </span>
            </Link>
          </div>

          <div className="relative hidden h-full min-h-[260px] w-full lg:block lg:min-h-0">
            <div
              className="absolute inset-y-0 right-[-6%] h-full w-full lg:w-[112%]"
              style={{
                WebkitMaskImage: `url('${cta.maskImage}')`,
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskPosition: "right bottom",
                WebkitMaskSize: "contain",
                maskImage: `url('${cta.maskImage}')`,
                maskRepeat: "no-repeat",
                maskPosition: "right bottom",
                maskSize: "contain",
              }}
            >
              <video
                src={cta.video}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="h-full w-full origin-left scale-[1.18] object-cover"
                style={{ objectPosition: "35% center" }}
              />
            </div>
          </div>

          <div className="absolute bottom-6 right-8 z-20 hidden lg:block">
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 backdrop-blur">
              <Image
                src={cta.logo}
                width={50}
                height={20}
                alt="NeuBodhi Logo"
              />
              <span className="font-body text-lg font-light text-white">
                NeuBodhi
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
