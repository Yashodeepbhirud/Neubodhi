import Image from "next/image";
import Link from "next/link";
import ProjectCTA from "@/components/projects/ProjectCTA";
import CapabilitiesSection, {
  CapabilityCard,
} from "@/components/projects/CapabilitiesSection";
import { ioclProductHighlight, ioclHowItWorks ,ioclCoreCapabilities, keycapabilities,getunifiedsection, ioclPlatformMetrics, ioclHero} from "@/data/iocl";

const IoclPage = () => {
  return (
    <main className="w-full">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#f8f8ff] via-[rgba(223,235,255,0.45)] to-white">
        <Link
          href="/projects"
          className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-xl bg-[rgba(245,248,255,0.6)] p-2.5 sm:left-6 sm:top-6 sm:p-3 md:left-10 lg:left-20"
        >
          <Image
            src="/iocl/back-arrow-icon.svg"
            alt=""
            width={18}
            height={18}
            aria-hidden
          />
          <span className="font-['Exo_2'] text-sm font-medium text-[#1b1b1b] sm:text-base">
            Back
          </span>
        </Link>

        <div className="mx-auto max-w-8xl px-4 pb-10 pt-16 sm:px-6 sm:pb-12 sm:pt-20 md:px-10 md:pb-14 md:pt-24 lg:px-20 lg:pb-16 lg:pt-28">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
            <div className="order-1 flex flex-col items-start text-left md:max-w-none">
              <p className="font-['Orbitron'] text-lg font-medium leading-snug text-[#1b1b1b] sm:text-xl md:text-2xl lg:text-[32px] lg:leading-tight">
                {ioclHero.heading}
              </p>
              <h1 className="mt-3 font-['Orbitron'] text-5xl font-bold leading-none text-[#1b1b1b] sm:mt-4 sm:text-6xl md:text-7xl lg:text-8xl xl:text-[120px] 2xl:text-[150px]">
                {ioclHero.title}
              </h1>
              <p className="mt-4 max-w-xl font-['Exo_2'] text-sm font-light leading-relaxed text-[#808080] sm:mt-5 sm:text-base sm:leading-[1.6] md:mt-6 md:text-lg lg:max-w-lg">
                {ioclHero.description}
              </p>
            </div>

            <div className="order-2 relative mx-auto aspect-[4/3] w-full max-w-md sm:max-w-lg md:mx-0 md:max-w-none md:aspect-auto md:h-[340px] lg:h-[460px] xl:h-[520px]">
              <Image
                src="/iocl/aldds-hero.png"
                alt="aldds-hero-dashboard"
                fill
                className="object-contain object-center md:object-right -translate-x-30  translate-y-30"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
              />
            </div>
          </div>
        </div>
      </section>


      
      {/* What is ALDDS */}
      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center gap-2">
          <h2 className="text-center font-['Orbitron'] text-3xl text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
            What is a <span className="font-semibold">ALDDS</span>?
          </h2>
          <div className="h-1 -mt-2 w-[22px] rounded-[40px] bg-[#1b1b1b]" />
          <p className="mt-6 text-center font-['Exo_2'] text-lg font-light leading-[1.6] text-[#808080] sm:text-[21px]">
    An integrated software stack for LPG cylinder post-filling that fuses industrial vision with acoustic imaging on the production line — recording, synchronising, and reviewing multi-modal data while running real-time acoustic leak detection straight into a central operations dashboard.
          </p>
        </div>
      </section>


      {/* Core capabilities */}
      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center gap-8">
          <div className="rounded-[24px] bg-[#f3f3ff] p-4">
            <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
              Core capabilites
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-6">
            <h2 className="text-center font-['Orbitron'] text-[34px] font-medium leading-[50px] text-[#1b1b1b] sm:text-[40px]">
              Unified LPG Leak Intelligence &amp; Monitoring System
            </h2>
          </div>

          <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
            {ioclCoreCapabilities.map((item) => (
              <CapabilityCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>





      {/* ─── Key Platform Highlights ─── */}
      <div
        className="relative mt-12 w-full overflow-hidden bg-[#1B1B1B] py-14 sm:mt-16 sm:py-16 lg:mt-[80px] lg:py-0 lg:h-[755px]"
        style={{
          backgroundImage: `url('${ioclProductHighlight.backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-center px-6 lg:px-12">
          <div className="flex w-full flex-col items-center justify-between gap-10 lg:flex-row lg:items-center lg:gap-56">
            <div className="flex w-full shrink-0 flex-col gap-3 sm:gap-4 lg:w-[522px]">
              <h2 className="w-full text-center text-2xl font-normal leading-tight text-slate-50 font-['Orbitron'] sm:text-3xl lg:w-96 lg:text-left lg:text-4xl lg:leading-[60px]">
                {ioclProductHighlight.title}
              </h2>
              <p className="self-stretch text-center text-base font-extralight leading-7 tracking-wide text-violet-100/70 font-['Exo_2'] sm:text-lg lg:text-left lg:text-2xl lg:leading-9">
                {ioclProductHighlight.description}
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-4 justify-items-center sm:max-w-none sm:grid-cols-2 sm:gap-6 lg:flex lg:flex-wrap lg:justify-end lg:gap-12">
              {ioclProductHighlight.cards.map((stat, index) => (
                <div
                  key={index}
                  className={`flex w-full max-w-[280px] min-h-[200px] flex-col justify-center gap-2.5 rounded-[24px] px-5 py-8 sm:w-[238px] sm:min-h-[272px] sm:rounded-[32px] sm:px-6 sm:py-14
                    ${index === 1 ? "bg-[#484AB8]" : "bg-slate-50"}`}
                >
                  <div className="flex w-full min-w-0 flex-col justify-center gap-3 sm:gap-4">
                    <div
                      className={`whitespace-nowrap font-semibold font-['Orbitron'] leading-tight text-2xl sm:text-3xl lg:text-4xl
                        ${index === 1 ? "text-slate-50" : "text-zinc-900"}`}
                    >
                      {stat.value}
                    </div>
                    <p
                      className={`break-words text-sm font-light leading-5 font-['Exo_2'] sm:text-base sm:leading-6 lg:text-lg lg:leading-7
                        ${index === 1 ? "text-slate-50" : "text-zinc-900"}`}
                    >
                      {stat.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
        {/* Core Approach */}
         <section className="pt-20">
           <CapabilitiesSection
             tag="Key Capabilities"
             title="Build More Than Just A Recorder"
             description="We integrated multi-camera pipelines, a recording controller with live status, and a React data viewer for synchronised visual and acoustic playback. Background workers and service scripts keep it reliable, while acoustic leak logic (ROI + dB bands) connects directly to a MongoDB-backed dashboard for notifications, trends, reports and operator settings.."
             capabilities={keycapabilities}
           />
         </section>
      <section className="flex flex-col items-center pt-20">
        <h1 className="w-[900px] text-center text-zinc-900 text-6xl font-semibold font-['Exo_2'] leading-[76.80px]">
          How Detection Actually Works & Data Capturing
        </h1>
        <p className="mt-4 text-center font-['Exo_2'] text-lg font-light leading-[1.6] text-[#808080]">
          From Detection to Insight: How the System Captures, Processes, and Analyzes Critical Safety Data
        </p>
        <div className="relative mt-8 h-[480px] w-full max-w-[1040px] sm:h-[720px]">
          <Image
            src="/iocl/iocl-dashboard.png"
            alt="IOCL dashboard"
            fill
            className="object-contain object-center"
          />
        </div>
      </section>

      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center gap-8">
          <div className="rounded-[24px] bg-[#f3f3ff] p-4">
            <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
              Key Capabilities
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-6">
            <h2 className="text-center font-['Orbitron'] text-[34px] font-medium leading-[50px] text-[#1b1b1b] sm:text-[40px]">
              From Fragmented Checks To A Unified Pipeline
            </h2>
            <div className="h-1 -mt-2 w-[22px] rounded-[40px] bg-[#1b1b1b]" />
            <p className="max-w-full text-center font-['Exo_2'] text-lg font-light leading-[1.52] text-[#808080] sm:text-xl">
              The platform turns disconnected recording and review into a single,
              deployable system — surfacing leaks in real time and accumulating
              the data foundation for AI-driven inspection.
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
            {getunifiedsection.map((item) => (
              <CapabilityCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12 sm:px-6 lg:px-20">
        <div className="mx-auto grid max-w-8xl grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6">
          {ioclPlatformMetrics.items.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-1 text-center">
              <span className="font-['Exo_2'] text-3xl font-semibold text-zinc-900 sm:text-4xl">
                {item.value}
              </span>
              <span className="font-['Exo_2'] text-sm font-normal text-neutral-400">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <ProjectCTA data={ioclHowItWorks} mutedDescription size="large" />
    </main>
  );
};

export default IoclPage;