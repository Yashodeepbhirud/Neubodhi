import Image from "next/image";
import { CardSpotlight } from "@/components/ui/card-spotlight";

export default function GrowthSection() {
  return (
    <section className="relative w-full bg-[#1B1B1B] py-14 sm:py-20 md:py-24 overflow-hidden">
      {/* BACKGROUND (FULL WIDTH) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Mobile Background */}
  <div className="lg:hidden absolute inset-0 flex justify-center">
    <Image
      src="/images/shared/rectangle23.svg"
      alt=""
      aria-hidden
      width={1400}
      height={1400}
      loading="lazy"
      className="absolute w-[960px] max-w-none bottom-168 rotate-92 translate-x-8 object-cover object-left-top opacity-[0.30]"
    />
  </div>

        <Image
          src="/images/shared/rectangle21.svg"
          alt=""
          aria-hidden
          width={960}
          height={990}
          loading="lazy"
          className="hidden lg:block absolute lg:-top-35 rotate-40 lg:-rotate-10 translate-x-6 object-cover object-left-top opacity-[0.38]"
        />
        <Image
          src="/images/shared/rectangle22.svg"
          alt=""
          aria-hidden
          width={960}
          height={900}
          loading="lazy"
          className="hidden lg:block absolute right-0 -top-35 rotate-10  object-cover object-right-top opacity-[0.38]"
        />
        <div className="hidden lg:block absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 w-[320px] h-40 bg-yellow-400 rounded-full blur-[40px]" />
      </div>

      {/* CONTENT (FULL WIDTH PADDING) */}
      <div className="relative z-10 mx-auto max-w-8xl px-4 sm:px-6 lg:px-20">
        <div className="max-w-8xl mx-auto">
          {/* HEADING */}
          <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-14">
            <span className="inline-flex items-center justify-center gap-2.5 px-4 py-4 sm:py-3 mb-6 rounded-full border border-neutral-200 text-sm sm:text-[15px] text-neutral-300 font-extralight font-body">
              What we offer?
            </span>

            <h2 className="text-2xl sm:text-[34px] md:text-4xl font-normal font-display text-neutral-200 leading-tight">
              Power your growth with scalable solutions
            </h2>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-10">
            <CardSpotlight className="rounded-3xl bg-[#202020] p-8 min-h-[260px] shadow-[0_0_40px_rgba(0,0,0,0.4)]">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 flex-wrap">
                <h3 className="text-neutral-200 text-xl sm:text-2xl lg:text-3xl font-normal font-body">
                  Innovation
                </h3>
                <Image src="/icons/idea-icon.svg" 
                width={30} 
                height={30} 
                alt="Innovation" 
                className="w-6 h-6 sm:w-[30px] sm:h-[30px]"/>
              </div>
              <p className="text-neutral-400 text-sm sm:text-base font-normal font-body">
                In AI and robotics, innovation drives progress. From predictive
                analytics to real-time vision systems, we build transformative
                solutions that push the boundaries of what's possible—empowering
                businesses to lead in a competitive world.
              </p>
            </CardSpotlight>

            <CardSpotlight className="rounded-3xl bg-[#202020] p-8 min-h-[260px] shadow-[0_0_40px_rgba(0,0,0,0.4)]">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <h3 className="text-neutral-200 text-xl sm:text-2xl lg:text-3xl font-normal font-body">
                  Dedicated Team
                </h3>
                <Image 
                src="/icons/dedicated-team-icon.svg" 
                width={30} 
                height={30} 
                alt="Team" 
                className="w-6 h-6 sm:w-[30px] sm:h-[30px]"/>
              </div>
              <p className="text-neutral-400 text-sm sm:text-base font-normal font-body">
                Our strength lies in our people. With a multidisciplinary team
                of researchers, engineers, designers, software developers, and
                domain experts, we combine deep technical expertise with a
                shared passion for innovation. Every project is handled with
                care, collaboration, and a relentless focus on quality and
                results.
              </p>
            </CardSpotlight>

            <CardSpotlight className="rounded-3xl bg-[#202020] p-8 min-h-[260px] shadow-[0_0_40px_rgba(0,0,0,0.4)]">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <h3 className="text-neutral-200 text-xl sm:text-2xl lg:text-3xl font-normal font-body">
                  Customer Driven Tech
                </h3>
                <Image 
                src="/icons/customer-driven-tech-icon.svg" 
                width={30} 
                height={30} 
                alt="Customer Tech" 
                className="w-6 h-6 sm:w-[30px] sm:h-[30px]"/>
              </div>
              <p className="text-neutral-400 text-sm sm:text-base font-normal font-body">
                Our solutions are centered around you. We continuously adapt and
                iterate based on real user feedback to build technologies that
                truly solve client-specific problems and drive success.
              </p>
            </CardSpotlight>

            <CardSpotlight className="rounded-3xl bg-[#202020] p-8 min-h-[260px] shadow-[0_0_40px_rgba(0,0,0,0.4)]">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <h3 className="text-neutral-200 text-xl sm:text-2xl lg:text-3xl font-normal font-body">
                  Performance
                </h3>
                <Image 
                src="/icons/performance-icon.svg" 
                width={30} 
                height={30} 
                alt="Performance" 
                className="w-6 h-6 sm:w-[30px] sm:h-[30px]"/>
              </div>
              <p className="text-neutral-400 text-sm sm:text-base font-normal font-body">
                In AI and robotics, performance is everything. Whether it's
                real-time data processing, autonomous navigation, or system
                scalability, we engineer for excellence. Our solutions are
                rigorously tested and optimized to ensure speed, precision,
                reliability, and long-term value—so our client’s business can
                move faster and smarter.
              </p>
            </CardSpotlight>
          </div>
        </div>
      </div>
    </section>
  );
}
