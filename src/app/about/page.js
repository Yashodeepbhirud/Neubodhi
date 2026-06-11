import Image from "next/image";
import about from "@/data/about";
import { assetUrl } from "@/lib/assets";
import ConnectCtaButton from "@/components/ui/ConnectCtaButton";
import BrandLogo from "@/components/ui/BrandLogo";
import LazyVideo from "@/components/ui/LazyVideo";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function AboutPage() {
  const { hero, mission, culture, leaders, cta } = about;

  return (
    <main className="w-full overflow-x-hidden bg-[#F7F7FB]">
      {/* KNOW US BETTER */}
      <section className={`w-full pt-[70px] sm:pt-[78px] lg:pt-[94px] ${PAGE_SHELL}`}>
        <div
          className="
            relative
            w-full
            bg-[#151515]
            rounded-[32px] sm:rounded-[40px] lg:rounded-[72px]
            px-4 py-8
            sm:px-8 sm:py-14
            md:px-10 md:py-16
            lg:h-[795px] lg:px-16 lg:py-20
            overflow-visible
            -mt-4 sm:-mt-6 lg:-mt-10
          "
        >
          <h1 className="mb-8 text-center font-display tracking-wide sm:mb-10 md:mb-12 lg:mb-20">
            <span className="text-[#8B8B8B] text-3xl font-light sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl">
              {hero.titleLight}
            </span>
            <span className="text-3xl font-normal text-white sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl">
              &thinsp;{hero.titleBold}
            </span>
          </h1>

          <div className="grid grid-cols-1 items-center lg:grid-cols-3">
            <div className="mx-auto hidden max-w-sm text-center text-base leading-relaxed text-[#9A9A9A] sm:text-lg lg:mx-0 lg:mt-72 lg:ml-8 lg:block lg:text-left lg:text-2xl">
              <p>{hero.quote.text}</p>
              <p className="mt-3 text-sm text-white sm:text-base lg:text-xl">
                {hero.quote.author}
              </p>
            </div>

            <div className="relative mx-auto -mt-4 flex w-full max-w-[min(300px,88vw)] justify-center sm:-mt-5 sm:max-w-[320px] md:-mt-6 md:max-w-[340px] lg:-mt-8 lg:max-w-none">
              <div className="relative aspect-[6/7] max-h-[300px] w-full overflow-hidden rounded-[32px] bg-[#E8D9C6] sm:aspect-[5/7] sm:max-h-none sm:rounded-[40px] md:max-h-[440px] lg:h-[480px] lg:w-[360px] lg:max-h-none lg:rounded-[54px]">
                <video
                  src={assetUrl(hero.video)}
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
                  right-0 h-12 w-12 translate-x-1/2
                  sm:right-2 sm:h-20 sm:w-20 sm:translate-x-14 sm:justify-start sm:pl-2.5
                  md:h-24 md:w-24 md:translate-x-16 md:pl-3
                  lg:right-[-118px] lg:h-[120px] lg:w-[185px] lg:translate-x-0 lg:justify-start lg:pl-8
                "
              >
                <span className="hidden whitespace-nowrap text-left font-display text-base text-white lg:block lg:text-2xl">
                  {hero.since}
                </span>
                <span className="hidden whitespace-nowrap text-left font-display text-[10px] leading-tight text-white sm:block sm:text-xs lg:hidden">
                  {hero.since}
                </span>
                <span className="block text-center font-display text-[8px] leading-none text-white sm:hidden">
                  since.
                  <br />
                  2023
                </span>
              </div>
            </div>

            <div className="hidden lg:block" />
          </div>

          <div className="ml-2 mr-auto mt-12 hidden max-w-sm px-1 text-left text-sm leading-relaxed text-[#9A9A9A] sm:ml-4 sm:mt-14 sm:block sm:text-base md:max-w-md lg:hidden">
            <p>{hero.quote.text}</p>
            <p className="mt-3 text-sm text-white">{hero.quote.author}</p>
          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-28">
        <div
          className={`${PAGE_SHELL} grid grid-cols-1 items-center gap-8 sm:gap-10 md:gap-14 lg:grid-cols-2 lg:gap-24`}
        >
          <div className="text-center lg:text-left">
            <h2 className="mb-4 font-display text-3xl text-[#1B1B1B] sm:text-4xl md:mb-5 lg:text-5xl">
              {mission.title}
            </h2>

            <p className="w-full text-sm leading-relaxed text-[#6E6E6E] sm:text-base md:text-lg lg:text-xl">
              {mission.description}
            </p>
          </div>

          <div className="relative mx-auto hidden aspect-628/486 w-full max-w-md overflow-hidden rounded-[32px] bg-black sm:max-w-lg sm:rounded-[40px] md:block md:max-w-xl lg:max-w-2xl lg:justify-self-end lg:rounded-[72px]">
            <video
              src={assetUrl(mission.video)}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="NeuBodhi mission in action"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CULTURE QUOTE */}
      <section className="relative h-[clamp(22rem,55vh,48.4375rem)] w-full overflow-hidden bg-black sm:h-[clamp(26rem,58vh,48.4375rem)] lg:h-[775px]">
        <Image
          src={culture.backgroundImage}
          alt="Culture"
          fill
          priority
          className="object-cover grayscale"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center sm:px-6 md:px-12 lg:px-20">
          <h2
            className="
              mx-auto max-w-screen-2xl px-2
              font-display text-3xl leading-[1.08] text-white
              sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl 2xl:text-9xl
            "
          >
            {culture.quote}
          </h2>

          <p className="absolute bottom-6 text-xs tracking-wide text-[#BDBDBD] sm:bottom-8 sm:text-sm md:bottom-10 lg:text-base">
            {culture.stat}
          </p>
        </div>
      </section>

      {/* LEADERS */}
      <section className="w-full bg-[#FAFAFA] py-10 sm:py-14 md:py-16 lg:py-28">
        <div className={`${PAGE_SHELL} text-center`}>
          <h2 className="mb-2 font-display text-3xl text-[#1B1B1B] sm:text-4xl md:text-5xl lg:text-6xl">
            {leaders.title}
          </h2>

          <p className="mx-auto mb-8 max-w-xl px-2 text-sm text-neutral-400 sm:mb-10 md:mb-12 lg:mb-16 lg:text-base">
            {leaders.subtitle}
          </p>

          <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-x-3 gap-y-8 sm:max-w-3xl sm:gap-x-6 sm:gap-y-10 md:gap-y-12 lg:max-w-none lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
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
                <div className="relative flex w-full max-w-[min(11.5rem,42vw)] flex-col items-center text-center sm:max-w-[13.5rem] md:max-w-[15rem] lg:hidden">
                  <div className="relative aspect-[174/229] w-full overflow-hidden rounded-[20px] sm:rounded-[28px] md:rounded-[32px]">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="(max-width: 1024px) 45vw, 220px"
                      priority={i < 2}
                      className="object-cover"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-2 py-2.5 sm:px-3 sm:py-3">
                      <p className="font-body text-[11px] font-semibold leading-tight text-white sm:text-sm">
                        {leader.name}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2 px-0.5 font-body text-[10px] font-normal leading-snug text-[#8A8A8A] sm:mt-3 sm:text-xs">
                    {leader.mobileRole || leader.role}
                  </p>
                  {leader.bio?.length ? (
                    <div className="mt-3 space-y-2 px-1 text-left">
                      {leader.bio.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 40)}
                          className="font-body text-[11px] leading-relaxed text-[#5A5A5A] sm:text-xs"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  ) : null}
                </div>

                {/* DESKTOP CARD */}
                <div className="hidden lg:block">
                  <div className="group relative min-h-[clamp(420px,40vw,560px)] w-[clamp(280px,28vw,380px)] overflow-hidden rounded-[32px] xl:rounded-[40px]">
                    <div className="absolute inset-0 z-0 overflow-y-auto rounded-[28px] bg-[#F3F5FF] p-5 text-left xl:rounded-[32px] xl:p-6">
                      <h3 className="font-body text-xl font-semibold leading-tight text-[#1B1B1B] xl:text-2xl">
                        {leader.name}
                      </h3>

                      <p className="mt-1 font-body text-lg font-normal text-[#8A8A8A] xl:text-xl">
                        {leader.role}
                      </p>

                      <p className="mt-4 text-lg leading-relaxed text-[#4B4B4B] xl:mt-5 xl:text-xl">
                        &ldquo;{leader.quote}&rdquo;
                      </p>

                      {leader.bio?.length ? (
                        <div className="mt-4 space-y-2 border-t border-[#E0E4F0] pt-4">
                          {leader.bio.map((paragraph) => (
                            <p
                              key={paragraph.slice(0, 40)}
                              className="text-sm leading-relaxed text-[#5A5A5A] xl:text-base"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      ) : null}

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

                        <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-b from-zinc-900/20 to-zinc-900 px-4 py-3 opacity-100 transition-opacity duration-700 ease-in-out group-hover:opacity-0 group-hover:pointer-events-none">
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
      <section className={`w-full pb-8 sm:pb-12 md:pb-16 lg:pb-28 ${PAGE_SHELL}`}>
        <div
          className="
            relative mx-auto grid w-full min-h-[280px]
            grid-cols-1 items-center
            overflow-hidden rounded-[32px] bg-[#151515]
            p-5 sm:min-h-[360px] sm:rounded-[40px] sm:p-8
            md:min-h-[480px] md:p-10
            lg:min-h-[640px] lg:grid-cols-2 lg:rounded-[56px] lg:p-14
          "
        >
          <div className="z-10 mx-auto w-full max-w-[min(420px,92vw)] -translate-y-6 text-center sm:-translate-y-8 md:-translate-y-10 lg:mx-0 lg:max-w-[420px] lg:-translate-y-28 lg:text-left">
            <h3 className="mb-3 mt-4 font-body text-4xl font-light leading-10 text-slate-50 sm:mb-4 sm:mt-0 lg:mb-6">
              {cta.title}
            </h3>

            <p className="mx-auto mb-5 text-sm leading-relaxed text-[#B0B0B0] sm:mb-6 sm:text-base md:text-lg lg:mx-0 lg:mb-8 lg:text-xl">
              {cta.description}
            </p>

            <ConnectCtaButton
              href="/contact"
              label={cta.buttonText.trim()}
              variant="outline"
              align="start"
            />
          </div>

          <div className="relative hidden h-full min-h-[220px] w-full md:block md:min-h-[280px] lg:min-h-0">
            <div
              className="absolute inset-y-0 right-0 h-full w-[125%] md:w-[128%] lg:w-[130%]"
              style={{
                WebkitMaskImage: `url('${assetUrl(cta.maskImage)}')`,
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskPosition: "right center",
                WebkitMaskSize: "contain",
                maskImage: `url('${assetUrl(cta.maskImage)}')`,
                maskRepeat: "no-repeat",
                maskPosition: "right center",
                maskSize: "contain",
              }}
            >
              <LazyVideo
                src={cta.video}
                preload="metadata"
                className="h-full w-full origin-left scale-[1.2] object-cover md:scale-[1.28] lg:scale-[1.35]"
                style={{ objectPosition: "5% center" }}
              />
            </div>
          </div>

          <div className="absolute bottom-10 right-12 z-20 hidden md:block md:bottom-12 md:right-14 lg:bottom-14 lg:right-18">
            <BrandLogo inverted className="h-8 w-auto sm:h-9 lg:h-10" />
          </div>
        </div>
      </section>
    </main>
  );
}
