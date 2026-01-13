import Image from "next/image";

export default function AboutUsContent() {
  return (
    <main className="w-full bg-[#F7F7FB] overflow-hidden">
      {/* KNOW US BETTER */}
      <section className="w-full px-4 lg:px-20 pt-12">
        <div
          className="
    relative
    mx-auto
    w-full
       max-w-[1500px]
    px-4 sm:px-6 md:px-20
    lg:h-[795px]
    bg-[#151515]
    rounded-[72px]
    lg:px-16
    py-10 sm:py-14 lg:py-20
    overflow-hidden
    -mt-6 lg:-mt-10
  "
        >
          {/* Title */}
          <h1 className="text-center font-['Orbitron'] tracking-wide mb-12 lg:mb-20">
            <span className="text-[#8B8B8B] font-light text-[42px] lg:text-[86px]">
              KNOW US
            </span>{" "}
            <span className="text-white font-normal text-[42px] lg:text-[86px]">
              BETTER
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 items-center">
            {/* Quote */}
            <div
              className="
                max-w-[265px]
                text-[#9A9A9A] text-[18px] lg:text-[25px]
                leading-relaxed
                mx-auto lg:mx-0
                lg:mt-[13rem] lg:ml-[6rem]
                text-center lg:text-left
              "
            >
              <p>
                “We don’t build concepts—we engineer systems that perform in the
                real world.”
              </p>
              <p className="mt-3 text-white text-[16px] lg:text-[20px]">
                – Mr. Sarvesh Devi (VP)
              </p>
            </div>

            {/* Center Video */}
            <div className="relative flex justify-center my-12 lg:my-0">
              <div className="relative w-[280px] lg:w-[360px] h-[340px] lg:h-[420px] rounded-[54px] overflow-hidden bg-[#E8D9C6]">
                <video
                  src="/videos/about2.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Since Badge */}
              <div
                className="
                  absolute
                  bottom-[-18px] lg:bottom-auto
                  lg:right-[-85px] lg:top-1/2 lg:-translate-y-1/2
                  w-[150px] lg:w-[185px]
                  h-[90px] lg:h-[120px]
                  rounded-full bg-[#151515]
                  flex items-center justify-center
                "
              >
                <span className="font-['Orbitron'] text-white text-[16px] lg:text-[24px]">
                  Since 2023
                </span>
              </div>
            </div>

            <div className="hidden lg:block" />
          </div>
        </div>
      </section>
      {/* OUR MISSION */}
      <section className="w-full px-4 lg:px-20 py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-[#1B1B1B] font-['Orbitron'] text-[28px] lg:text-[40px] mb-5">
              Our Mission
            </h2>

            <p className="text-[#6E6E6E] text-[16px] lg:text-[20px] leading-relaxed max-w-[520px]">
              Neubodhi promotes innovation and research in the field of AI,
              leveraging it to solve complex engineering problems and advance
              technological solutions. We develop custom AI solutions that cater
              to the specific needs of engineering applications, providing
              tailored services to clients.
            </p>
          </div>

          <div
            className="
    relative
    w-full
    max-w-[628px]
    aspect-[628/486]
    lg:h-[486px]
    bg-black
    rounded-[72px] lg:rounded-[72px]
    overflow-hidden
  "
          >
            <video
              src="/videos/about1.mp4"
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
      {/* CULTURE QUOTE – TRUE FULL BLEED */}
      <section className="relative w-screen h-[775px] overflow-hidden bg-black">
        {/* Background Image */}
        <Image
          src="/Office.png"
          alt="Culture"
          fill
          priority
          className="object-cover grayscale"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/65" />

        {/* Content Wrapper (Figma Width Control) */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h2
            className="
        font-['Orbitron']
        text-white
        text-[32px]
        sm:text-[48px]
        lg:text-[86px]
        xl:text-[96px]
        leading-[1.08]
        max-w-[1443px]
        mx-auto
      "
          >
            “A culture built on <br />
            engineering rigor and <br />
            research integrity.”
          </h2>

          <p
            className="
        absolute
        bottom-10
        text-[#BDBDBD]
        text-[12px]
        lg:text-[14px]
        tracking-wide
      "
          >
            30+ experts across multiple domains
          </p>
        </div>
      </section>

      <section className="w-full px-4 lg:px-20 py-20 lg:py-28 bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1320px] text-center">
          <h2 className="font-['Orbitron'] text-[32px] lg:text-[52px] mb-2 text-[#1B1B1B]">
            Meet the Leaders
          </h2>

          <p className="text-[#7A7A7A] text-[16px] lg:text-[22px] mb-16">
            At the heart of Neubodhi, we have souls which thrive at excellence
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              {
                name: "Mr. Kiran Jadhav",
                role: "CMD at Accurate Group",
                image: "/images/Kiran Sir.png",
                quote:
                  "Chairman & Managing Director of the Accurate Group, steering large-scale industrial solutions through leadership, precision, and innovation.",
              },
              {
                name: "Mr. Dharmesh Gala",
                role: "Director of AI & Robotics",
                image: "/images/Dharmesh Sir.png",
                quote:
                  "Driving the convergence of AI, robotics, and industrial science to build practical autonomous engineering systems.",
              },
              {
                name: "Mr. Sarvesh Devi",
                role: "Vice President",
                image: "/images/Sarvesh Sir.png",
                quote:
                  "Forefront of Neubodhi’s growth, steering the company with strategic insight and commitment to delivering outstanding solutions.",
              },
              {
                name: "Coming Soon",
                role: "",
                image: "/leader-placeholder.jpg",
                quote: "New leadership profiles will be revealed soon.",
              },
            ].map((leader, i) => (
              <div key={i} className="flex justify-center">
                {/* CARD */}
                <div className="group relative w-[260px] h-[360px] rounded-[32px] overflow-hidden">
                  {/* BACK INFO CARD */}
                  <div className="absolute inset-0 bg-[#F3F5FF] p-6 text-left rounded-[32px] z-0">
                    <h3 className="text-[16px] font-semibold text-[#1B1B1B]">
                      {leader.name}
                    </h3>

                    {leader.role && (
                      <p className="text-[13px] text-[#8A8A8A] mt-1">
                        {leader.role}
                      </p>
                    )}

                    <p className="mt-5 text-[14px] text-[#4B4B4B] leading-relaxed">
                      “{leader.quote}”
                    </p>

                    {/* SMALL IMAGE — NOW SAFE */}
                    <div className="absolute bottom-2 left-10 w-10 h-10 rounded-full overflow-hidden border border-white">
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* FRONT IMAGE CLIP WRAPPER */}
                  <div className="absolute inset-0 z-10 overflow-hidden rounded-[32px]">
                  <div
  className="
    absolute inset-0
    transition-all duration-700 ease-in-out
    origin-bottom-left
    rounded-none
    group-hover:rounded-2xl
    overflow-hidden
    group-hover:scale-[0.4]
  "
>

                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        priority={i < 2}
                        className="object-cover"
                      />

                      <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/70 to-transparent">
                        <p className="text-white text-[14px] font-medium text-center">
                          {leader.name}
                        </p>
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
      <section className="w-full px-4 lg:px-20 pb-24 lg:pb-28">
        {/* CTA CARD */}
        <div
          className="
      relative mx-auto
      max-w-[1304px]
      aspect-[1304/654]
      bg-[#151515]
      rounded-[72px] lg:rounded-[72px]
      overflow-hidden
      grid grid-cols-1 lg:grid-cols-2
      items-center
      p-6 sm:p-10 lg:p-14
    "
        >
          {/* LEFT CONTENT */}
          <div className="z-10 max-w-[420px]">
            <h3 className="text-white font-['Exo_2'] text-[26px] lg:text-[40px] mb-4">
              We’re waiting to serve you soon!
            </h3>

            <p className="text-[#B0B0B0] text-[16px] lg:text-[20px] mb-6">
              Whether you’re exploring advanced AI solutions, autonomous
              systems, or custom engineering applications, we’d be glad to
              connect.
            </p>

            <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition">
              Connect Now →
            </button>
          </div>

          {/* RIGHT MASKED VIDEO */}
          <div className="relative h-full w-full">
            <div
              className="absolute inset-y-0 right-0 w-[130%] h-full"
              style={{
                WebkitMaskImage: "url('/aboutlast.svg')",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskPosition: "right center",
                WebkitMaskSize: "contain",
                maskImage: "url('/aboutlast.svg')",
                maskRepeat: "no-repeat",
                maskPosition: "right center",
                maskSize: "contain",
              }}
            >
              <video
                src="/videos/aboutlast.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover scale-[1.35] origin-left"
                style={{ objectPosition: "5% center" }}
              />
            </div>
          </div>

          {/* LOGO – BOTTOM RIGHT */}
          <div className="absolute bottom-6 right-8 z-20">
            <div className="flex items-center gap-2 px-3 py-2 backdrop-blur rounded-xl">
              <Image
                src="/images/neubodhi-logo1.png"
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
