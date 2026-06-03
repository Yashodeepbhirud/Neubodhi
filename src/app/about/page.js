import Image from "next/image";
import about from "@/data/about";
import Link from "next/link";

export default function AboutPage() {
  const { hero, mission, culture, leaders, cta } = about;

  return (
    <main className="w-full bg-[#F7F7FB] overflow-hidden">
      {/* KNOW US BETTER */}
      <section className="w-full px-4 lg:px-20 pt-10 max-w-8xl mx-auto">
        <div
          className="
    relative
    mx-auto
    w-full
       max-w-8xl
    px-4 sm:px-6 md:px-20
    lg:h-[795px]
    bg-[#151515]
    rounded-[40px] lg:rounded-[72px]
    lg:px-16
    py-10 sm:py-14 lg:py-20
    overflow-hidden
    -mt-6 lg:-mt-10
    
  "
        >
          <h1 className="text-center font-['Orbitron'] tracking-wide mb-12 lg:mb-20">
            <span className="text-[#8B8B8B] font-light text-3xl lg:text-8xl">
              {hero.titleLight}
            </span>
            <span className="text-white font-normal text-3xl lg:text-8xl">
              &thinsp;{hero.titleBold}
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 items-center">
            <div
              className=" hidden lg:block
                max-w-sm
                text-[#9A9A9A] text-lg lg:text-2xl
                leading-relaxed
                mx-auto lg:mx-0
                lg:mt-52 lg:ml-24
                text-center lg:text-left
              "
            >
              <p>{hero.quote.text}</p>
              <p className="mt-3 text-white text-base lg:text-xl">
                {hero.quote.author}
              </p>
            </div>

            <div className="relative flex justify-center  lg:my-0">
              <div className="relative w-[300px] lg:w-[360px] h-[340px] lg:h-[420px] rounded-[40px] lg:rounded-[54px] overflow-hidden bg-[#E8D9C6]">
                <video
                  src={hero.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div
                className="
                  absolute
                  top-1/2 -translate-y-1/2 lg:bottom-auto
                  right-[-20px] sm:right-[-24px] md:right-[-28px] lg:right-[-40px]
                  w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24
                  lg:w-[185px] lg:h-[120px]
                  rounded-full bg-[#151515]
                  flex items-center justify-center
                "
              >
                <span className="hidden lg:block font-['Orbitron'] text-white text-base lg:text-2xl text-center">
                  {hero.since}
                </span>
                <span className="block lg:hidden font-['Orbitron'] text-white text-[10px] sm:text-xs leading-tight text-center">
                  Est. <br /> 2023
                </span>
              </div>
            </div>

            <div className="hidden lg:block" />
          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="w-full py-20 lg:py-28">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-[#1B1B1B] font-['Orbitron'] text-3xl lg:text-5xl mb-5 ">
              {mission.title}
            </h2>

            <p className="text-[#6E6E6E] text-base lg:text-xl leading-relaxed w-full">
              {mission.description}
            </p>
          </div>

          <div
            className=" hidden lg:block  relative
    w-full
    max-w-2xl
    aspect-628/486
    bg-black
    rounded-[72px] lg:rounded-[72px]
    overflow-hidden
    lg:justify-self-end
  "
          >
            <video
              src={mission.video}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CULTURE QUOTE */}
      <section className="relative w-screen h-[400px] lg:h-[775px] overflow-hidden bg-black">
        <Image
          src={culture.backgroundImage}
          alt="Culture"
          fill
          priority
          className="object-cover grayscale"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h2
            className="
        font-['Orbitron']
        text-white
        text-4xl
        sm:text-5xl
        lg:text-8xl
        xl:text-9xl
        leading-[1.08]
        max-w-screen-2xl
        mx-auto
        "
          >
            {culture.quote}
          </h2>

          <p
            className="
        absolute
        bottom-10
        text-[#BDBDBD]
        text-sm
        lg:text-base
        tracking-wide
      "
          >
            {culture.stat}
          </p>
        </div>
      </section>

      {/* LEADERS */}
      <section className="w-full px-4 lg:px-20 py-12 lg:py-28 bg-[#FAFAFA]">
        <div className="mx-auto max-w-8xl text-center">
          <h2 className="font-['Orbitron'] text-4xl lg:text-6xl mb-2 text-[#1B1B1B]">
            {leaders.title}
          </h2>

          <p className="mx-auto max-w-xl text-neutral-400 text-sm lg:text-base mb-10 lg:mb-16">
            {leaders.subtitle}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 place-items-center lg:px-38">
            {leaders.members.map((leader, i) => (
              <div
                key={i}
                className={`flex justify-center w-full ${
                  i === leaders.members.length - 1
                    ? "sm:col-span-2 sm:justify-self-center lg:col-span-1"
                    : ""
                }`}
              >
                {/* MOBILE CARD */}
                <div className="lg:hidden w-full max-w-56 flex flex-col items-center text-center">
                  <div className="relative w-full aspect-[174/229] rounded-[32px] overflow-hidden">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      priority={i < 2}
                      className="object-cover"
                    />

                    <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/70 to-transparent">
                      <p className="text-white text-sm font-medium">
                        {leader.name}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-[#4B4B4B] leading-relaxed">
                    &ldquo;{leader.mobileQuote || leader.quote}&rdquo;
                  </p>
                </div>

                {/* DESKTOP CARD */}
                <div className="hidden lg:block">
                  <div className="group relative w-[380px] h-[480px] rounded-[40px] overflow-hidden ">
                    <div className="absolute inset-0 bg-[#F3F5FF] p-6 text-left rounded-[32px] z-0">
                      <h3 className="text-3xl font-semibold text-[#1B1B1B]">
                        {leader.name}
                      </h3>

                      <p className="text-2xl text-[#8A8A8A] mt-1">
                        {leader.role}
                      </p>

                      <p className="mt-5 text-xl text-[#4B4B4B] leading-relaxed">
                        &ldquo;{leader.quote}&rdquo;
                      </p>

                      <div className="absolute bottom-2 left-10 w-10 h-10 rounded-full overflow-hidden border border-white ">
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
            absolute inset-0
            transition-all duration-700 ease-in-out
            origin-bottom-left
            rounded-none
            group-hover:rounded-[98px]
            overflow-hidden
            group-hover:scale-[0.35]
          "
                      >
                        <Image
                          src={leader.image}
                          alt={leader.name}
                          fill
                          priority={i < 2}
                          className="object-cover"
                        />

                        <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-b from-zinc-900/20 to-zinc-900 h-20">
                          <p className="text-slate-50 text-xl font-light font-['Exo_2'] leading-6 text-center">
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
      <section className="w-full px-4 lg:px-20 pb-10 lg:pb-28">
        <div
          className=" items-start
      relative 
      mx-auto
      w-full
      max-w-8xl
      min-h-[320px]
      lg:min-h-[640px]
      bg-[#151515]
      rounded-[40px] lg:rounded-[56px]
      overflow-hidden
      grid grid-cols-1 lg:grid-cols-2
      items-center
      p-6 sm:p-8 lg:p-12
    "
        >
          <div className="z-10 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
            <h3 className="text-white font-['Exo_2'] text-4xl lg:text-6xl leading-tight mb-4">
              {cta.title}
            </h3>

            <p className="text-[#B0B0B0] text-sm lg:text-lg leading-relaxed mb-6 mx-auto lg:mx-0">
              {cta.description}
            </p>

            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center px-5 py-3 gap-2 rounded-xl border border-[#D9D9D9] bg-[#1B1B1B] text-zinc-200 transition-all duration-300"
            >
              <span className="text-lg pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
                {cta.buttonText}
              </span>

              <span className="text-lg absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/4">
                ➜
              </span>
            </Link>
          </div>

          <div className="hidden lg:block relative h-full w-full min-h-[260px] lg:min-h-0">
            <div
              className="absolute inset-y-0 right-[-6%] w-full lg:w-[112%] h-full"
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
                className="w-full h-full object-cover scale-[1.18] origin-left"
                style={{ objectPosition: "35% center" }}
              />
            </div>
          </div>

          <div className="hidden lg:block absolute bottom-6 right-8 z-20">
            <div className="flex items-center gap-2 px-3 py-2 backdrop-blur rounded-xl">
              <Image
                src={cta.logo}
                width={50}
                height={20}
                alt="Neubodhi Logo"
              />
              <span className="text-white font-light font-['Exo_2']">
                Neubodhi
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
