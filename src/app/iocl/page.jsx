import Image from "next/image";
import Link from "next/link";
import ProjectCTA from "@/components/projects/ProjectCTA";
import CapabilitiesSection, {
  CapabilityCard,
} from "@/components/projects/CapabilitiesSection";
import { ioclProductHighlight, ioclHowItWorks ,ioclCoreCapabilities, keycapabilities,getunifiedsection, ioclPlatformMetrics} from "@/data/iocl";

const IoclPage = () => {
  return (
    <main className="w-full">
      {/* Hero */}
      <section className="relative h-screen max-h-screen w-full overflow-hidden bg-gradient-to-b from-[rgba(248,248,255,1)] via-[rgba(223,235,255,0.5)] via-[54.327%] to-[rgba(222,251,243,1)]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center px-4 pb-4 pt-6 sm:px-0">
          <Link
            href="/projects"
            className="mb-10 flex items-center gap-2 self-start rounded-xl bg-[rgba(245,248,255,0.2)] p-3"
          >
            <Image
              src="/iocl/back-arrow-icon.svg"
              alt=""
              width={18}
              height={18}
              aria-hidden
            />
            <span className="font-['Exo_2'] text-base font-medium text-[#1b1b1b]">
              Back
            </span>
          </Link>
          <p className="text-center font-['Orbitron'] text-3xl text-[#1b1b1b] sm:text-[32px]">
            Data Collection &amp; Leak Detection Platform
          </p>
          <h1 className="mt-4 bg-gradient-to-b from-[#1B1B1B] to-[#FF6A3D] bg-clip-text text-center font-['Orbitron'] text-9xl font-bold leading-none text-transparent sm:text-8xl lg:text-[150px]">
            IOCL
          </h1>
          <div className="relative mt-2 h-[480px] w-full max-w-[1040px] sm:h-[720px]">
            <Image
              src="/iocl/iocl-hero.png"
              alt="IOCL hero dashboard"
              fill
              className="object-contain object-center -translate-y-28"
              priority
            />
          </div>
        </div>
      </section>


      
      {/* What is iocl */}
      <section className="w-full px-4 pt-20 sm:px-6 lg:px-20">
        <div className="mx-auto flex max-w-8xl flex-col items-center gap-2">
          <h2 className="text-center font-['Orbitron'] text-3xl text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
            What is a <span className="font-semibold">IOCL</span>?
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

      <div className="mt-4 sm:mt-0 lg:-mt-12">
        <ProjectCTA
          data={ioclHowItWorks}
          mutedDescription
        />
      </div>
    </main>
  );
};

export default IoclPage;