// import Image from "next/image";

// export default function AboutUsContent() {
//   return (
//     <main className="w-full bg-[#F7F7FB]">
//       {/* =============== KNOW US BETTER= */}

//       <section className="w-full px-8 lg:px-20 pt-12">
//         <div className="relative mx-auto max-w-[1580px] h-[840px] bg-[#151515] rounded-[40px] px-16 py-20">
//           <h1 className="text-center font-['Orbitron'] tracking-wide mb-20">
//             <span className="text-[#8B8B8B] font-light text-[86px]">
//               KNOW US
//             </span>{" "}
//             <span className="text-white font-normal text-[86px]">BETTER</span>
//           </h1>

//           <div className="grid grid-cols-3 items-center">
//             <div className="max-w-[265px] text-[#9A9A9A] text-[25px] mt-[13rem] ml-[6rem] leading-relaxed">
//               <p>
//                 “We don’t build concepts—we engineer systems that perform in the
//                 real world.”
//               </p>
//               <p className="mt-3 text-white text-[20px]">
//                 – Mr. Sarvesh Devi (VP)
//               </p>
//             </div>

//             <div className="relative flex justify-center">
//               <div className="relative w-[360px] h-[420px] rounded-[54px] overflow-hidden bg-[#E8D9C6]">
//                 <Image
//                   src="/about-center-image.jpg"
//                   alt="About visual"
//                   fill
//                   className="object-cover"
//                 />
//               </div>

//               <div
//                 className="
//       absolute right-[-72px] top-1/2 -translate-y-1/2
//       w-[185px] h-[120px] rounded-full
//       bg-[#151515]
//       flex items-center justify-center
//     "
//               >
//                 <span className="font-['Orbitron'] text-white text-[24px] tracking-wide">
//                   Since 2023
//                 </span>
//               </div>
//             </div>

//             <div />
//           </div>
//         </div>
//         0
//       </section>

//       {/* OUR MISSION== */}

//       <section className="w-full px-8 lg:px-20 py-28">
//         <div className="mx-auto max-w-[1320px] grid grid-cols-2 gap-20 items-center">
//           <div>
//             <h2 className="text-[#1B1B1B] font-['Orbitron'] text-[40px] mb-5">
//               Our Mission
//             </h2>

//             <p className="text-[#6E6E6E] text-[20px] leading-relaxed max-w-[520px]">
//               Neubodhi promotes innovation and research in the field of AI,
//               leveraging it to solve complex engineering problems and advance
//               technological solutions. We develop custom AI solutions that cater
//               to the specific needs of engineering applications, providing
//               tailored services to clients.
//             </p>
//           </div>

//           <div className="relative w-[828px] h-[586px] rounded-[60px] overflow-hidden">
//             <Image
//               src="/Rectangle 47.svg"
//               alt="Our Mission"
//               fill
//               className="object-cover"
//             />
//           </div>
//         </div>
//       </section>

//       {/* ========== CULTURE QUOTE SECTION */}

//       <section className="relative w-full h-[875px] overflow-hidden">
//         <Image
//           src="/Rectangle 48.svg"
//           alt="Culture"
//           fill
//           className="object-cover grayscale"
//         />

//         <div className="absolute inset-0 bg-black/60" />

//         <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
//           <h2 className="font-['Orbitron'] text-white text-[96px] mt-30 leading-tight max-w-[1643px]">
//             “A culture built on
//             <br />
//             engineering rigor and
//             <br />
//             research integrity.”
//           </h2>

//           <p className="mt-52 text-[#D0D0D0] text-[14px] tracking-wide">
//             30+ experts across multiple domains
//           </p>
//         </div>
//       </section>

//       {/* ============== MEET THE LEADERS */}

//       <section className="w-full px-8 lg:px-20 py-28">
//         <div className="mx-auto max-w-[1320px] text-center">
//           <h2 className="font-['Orbitron'] text-[52px] mb-2 text-[#1B1B1B]">
//             Meet the Leaders
//           </h2>

//           <p className="text-[#7A7A7A] text-[24px] mb-12">
//             At the heart of Neubodhi, we have souls which thrive at excellence
//           </p>

//           <div className="grid grid-cols-4 gap-8">
//             {Array.from({ length: 8 }).map((_, i) => (
//               <div
//                 key={i}
//                 className="rounded-[24px] bg-[#EDEDED] p-6 flex flex-col items-center"
//               >
//                 <div className="relative w-[320px] h-[300px] rounded-[20px] overflow-hidden mb-4">
//                   <Image
//                     src="/leader-placeholder.jpg"
//                     alt="Leader"
//                     fill
//                     className="object-cover"
//                   />
//                 </div>

//                 <p className="text-[#1B1B1B] text-[14px]">

//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* =========== CTA SECTION (ABOVE FOOTER) =========== */}

//       <section className="w-full px-8 lg:px-20 pb-28">
//         <div className="relative mx-auto max-w-[1680px] h-[854px] bg-[#151515] rounded-[72px] p-16 flex items-center justify-between">
//           <div className="max-w-[420px]">
//             <h3 className="text-white font-['Exo 2'] text-[40px] mb-4">
//               We’re waiting to serve you soon!
//             </h3>

//             <p className="text-[#B0B0B0] text-[20px] mb-6">
//               Whether you’re exploring advanced AI solutions, autonomous
//               systems, or custom engineering applications, we’d be glad to
//               connect.
//             </p>

//             <button className="border border-white text-white px-6 py-2 rounded-full text-md hover:bg-white hover:text-black transition">
//               Connect Now →
//             </button>
//           </div>

//           <div className="relative w-[920px] h-[560px] rounded-[28px] overflow-hidden">
//             svg
//             <Image
//               src="/robot-arm.svg"
//               alt="Robot"
//               fill
//               className="object-cover"
//             />
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

import Image from "next/image";

export default function AboutUsContent() {
  return (
    <main className="w-full bg-[#F7F7FB] overflow-hidden">
      {/* KNOW US BETTER */}

      <section className="w-full px-4 lg:px-20 pt-12">
        <div
          className="
            relative mx-auto max-w-[1580px]
            lg:h-[840px]
            bg-[#151515] rounded-[40px]
            px-6 lg:px-16 py-12 lg:py-20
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
                  lg:right-[-72px] lg:top-1/2 lg:-translate-y-1/2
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

          <div className="relative w-full lg:w-[828px] h-[260px] lg:h-[586px] rounded-[40px] lg:rounded-[60px] overflow-hidden">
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

      {/* CULTURE QUOTE */}

      <section className="relative w-full min-h-[520px] lg:h-[875px] overflow-hidden">
        <Image
          src="/Office.png"
          alt="Culture"
          fill
          className="object-cover grayscale"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h2 className="font-['Orbitron'] text-white text-[28px] sm:text-[48px] lg:text-[96px] leading-tight max-w-[1643px]">
            “A culture built on <br />
            engineering rigor and <br />
            research integrity.”
          </h2>

          <p className="mt-10 lg:mt-52 text-[#D0D0D0] text-[12px] lg:text-[14px] tracking-wide">
            30+ experts across multiple domains
          </p>
        </div>
      </section>

      {/* MEET THE LEADERS */}

      <section className="w-full px-4 lg:px-20 py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] text-center">
          <h2 className="font-['Orbitron'] text-[32px] lg:text-[52px] mb-2 text-[#1B1B1B]">
            Meet the Leaders
          </h2>

          <p className="text-[#7A7A7A] text-[16px] lg:text-[24px] mb-12">
            At the heart of Neubodhi, we have souls which thrive at excellence
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="group relative rounded-[24px] bg-[#EDEDED] p-0 flex flex-col items-center overflow-visible"
              >
                <div className="absolute inset-0 flex items-end justify-center p-40 z-0">
                  <p className="text-[#1B1B1B] text-[14px] text-center">
                    Mr. Sarvesh Devi (VP)
                  </p>
                </div>
                <div className="relative w-full h-[260px] lg:h-[300px] rounded-[24px] overflow-hidden transition-transform duration-900 origin-bottom-left ease-in-out group-hover:scale-40">
                  <Image
                    src="/Team Card.png"
                    alt="Leader"
                    fill
                    className="object-cover"
                  />
                  </div>               
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* CTA */}

<section className="w-full px-4 lg:px-20 pb-24 lg:pb-28">
  <div
    className="
      relative mx-auto max-w-[1680px]
      lg:h-[854px]
      bg-[#151515]
      rounded-[36px] lg:rounded-[72px]
      p-8 lg:p-16
      grid grid-cols-1 lg:grid-cols-2
      gap-12 items-center
      overflow-hidden
    "
  >
    {/* Left Content */}
    <div className="max-w-[420px] z-10">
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

   {/* Right Masked Video */}
<div
  className="
    relative
    w-full
    h-[320px] sm:h-[480px]
    lg:w-[1100px] lg:h-[680px]
    xl:w-[1280px] xl:h-[760px]
    ml-auto
    lg:-ml-[500px]
  "
>
  {/* Masked video */}
  <div
    className="relative w-full h-full animate-reveal"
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
      className="
        w-full h-full object-cover
        scale-[1.50]
        origin-left
      "
      style={{
        objectPosition: "5% center",
      }}
    />
  </div>
</div>

      {/* Logo box – bottom left (NOT masked) */}
      <div className="absolute bottom-6 right-20 z-20">
        <div className="flex items-center gap-2 px-3 py-2 backdrop-blur rounded-xl shadow-md">
          <Image
            src="/images/neubodhi-logo1.png"
            width={50}
            height={20}
            alt="Neubodhi Logo"
          />
          <span className="text-white  font-light font-['Exo_2'] whitespace-nowrap">
            Neubodhi
          </span>
        </div>
      </div>
    </div>
</section>

    </main>
  );
}
