import Image from "next/image";

export default function AboutUsContent() {
  return (
    <main className="w-full bg-[#F7F7FB]">
      {/* ================================================= */}
      {/* =============== KNOW US BETTER ================== */}
      {/* ================================================= */}

      <section className="w-full px-8 lg:px-20 pt-12">
        <div className="relative mx-auto max-w-[1280px] bg-[#151515] rounded-[40px] px-16 py-20">
          <h1 className="text-center font-['Orbitron'] tracking-wide mb-20">
            <span className="text-[#8B8B8B] font-light text-[86px]">
              KNOW US
            </span>{" "}
            <span className="text-white font-normal text-[86px]">BETTER</span>
          </h1>

          <div className="grid grid-cols-3 items-center">
            <div className="max-w-[260px] text-[#9A9A9A] text-[20px] leading-relaxed">
              <p>
                “We don’t build concepts—we engineer systems that perform in the
                real world.”
              </p>
              <p className="mt-3 text-white text-[20px]">
                – Mr. Sarvesh Devi (VP)
              </p>
            </div>

            <div className="relative flex justify-center">
              <div className="relative w-[240px] h-[340px] rounded-[56px] overflow-hidden bg-[#E8D9C6]">
                <Image
                  src="/about-center-image.jpg"
                  alt="About visual"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                className="
      absolute right-[-72px] top-1/2 -translate-y-1/2
      w-[185px] h-[120px] rounded-full
      bg-[#151515]
      flex items-center justify-center
    "
              >
                <span className="font-['Orbitron'] text-white text-[24px] tracking-wide">
                  Since 2023
                </span>
              </div>
            </div>

            <div />
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* ================= OUR MISSION =================== */}
      {/* ================================================= */}

      <section className="w-full px-8 lg:px-20 py-28">
        <div className="mx-auto max-w-[1320px] grid grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-[#1B1B1B] font-['Orbitron'] text-[40px] mb-5">
              Our Mission
            </h2>

            <p className="text-[#6E6E6E] text-[20px] leading-relaxed max-w-[520px]">
              Neubodhi promotes innovation and research in the field of AI,
              leveraging it to solve complex engineering problems and advance
              technological solutions. We develop custom AI solutions that cater
              to the specific needs of engineering applications, providing
              tailored services to clients.
            </p>
          </div>

          <div className="relative w-[628px] h-[486px] rounded-[28px] overflow-hidden">
            <Image
              src="/Rectangle 47.svg"
              alt="Our Mission"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* ========== CULTURE QUOTE SECTION ================= */}
      {/* ================================================= */}

      <section className="relative w-full h-[775px] overflow-hidden">
        <Image
          src="/Rectangle 48.svg"
          alt="Culture"
          fill
          className="object-cover grayscale"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h2 className="font-['Orbitron'] text-white text-[96px] mt-30 leading-tight max-w-[1643px]">
            “A culture built on
            <br />
            engineering rigor and
            <br />
            research integrity.”
          </h2>

          <p className="mt-52 text-[#D0D0D0] text-[14px] tracking-wide">
            30+ experts across multiple domains
          </p>
        </div>
      </section>

      {/* ================================================= */}
      {/* ============== MEET THE LEADERS ================= */}
      {/* ================================================= */}

      <section className="w-full px-8 lg:px-20 py-28">
        <div className="mx-auto max-w-[1320px] text-center">
          <h2 className="font-['Orbitron'] text-[32px] mb-2 text-[#1B1B1B]">
            Meet the Leaders
          </h2>

          <p className="text-[#7A7A7A] text-[14px] mb-12">
            At the heart of Neubodhi, we have souls which thrive at excellence
          </p>

          <div className="grid grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="rounded-[24px] bg-[#EDEDED] p-4 flex flex-col items-center"
              >
                <div className="relative w-full h-[240px] rounded-[20px] overflow-hidden mb-4">
                  <Image
                    src="/leader-placeholder.jpg"
                    alt="Leader"
                    fill
                    className="object-cover"
                  />
                </div>

                <p className="text-[#1B1B1B] text-[14px]">
                  Mr. Sarvesh Devi (VP)
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* =========== CTA SECTION (ABOVE FOOTER) =========== */}
      {/* ================================================= */}

      <section className="w-full px-8 lg:px-20 pb-28">
        <div className="relative mx-auto max-w-[1280px] h-[654px] bg-[#151515] rounded-[72px] p-16 flex items-center justify-between">
          <div className="max-w-[420px]">
            <h3 className="text-white font-['Exo 2'] text-[36px] mb-4">
              We’re waiting to serve you soon!
            </h3>

            <p className="text-[#B0B0B0] text-[16px] mb-6">
              Whether you’re exploring advanced AI solutions, autonomous
              systems, or custom engineering applications, we’d be glad to
              connect.
            </p>

            <button className="border border-white text-white px-6 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
              Connect Now →
            </button>
          </div>

          <div className="relative w-[420px] h-[260px] rounded-[28px] overflow-hidden">
            svg
            <Image
              src="/robot-arm.svg"
              alt="Robot"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
