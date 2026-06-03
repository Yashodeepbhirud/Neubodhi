import Image from "next/image";
import Link from "next/link";
import ProjectCTA from "@/components/projects/ProjectCTA";
import ioclData from "@/data/iocl";

const IoclPage = () => {
  return (
    <section className="w-full overflow-hidden bg-white">
      <div
        className="w-full"
        style={{
          background:
            "linear-gradient(180deg, #F8F8FF 0%, #DFEBFF 50%, #DEFBF3 100%)",
        }}
      >
        <div className="mx-auto flex h-[92vh] w-full max-w-[1440px] flex-col px-6 pb-8 pt-4 sm:h-[90vh] sm:pt-5 lg:px-12 lg:pb-10 lg:pt-7">
          <Link
            href="/projects"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-slate-50/20 p-3"
          >
            <span className="relative h-4 w-4 overflow-hidden">
              <Image
                src="/iocl/back-arrow-icon.svg"
                alt="Back"
                width={16}
                height={16}
                className="h-4 w-4"
              />
            </span>
            <span className="text-center text-base font-medium text-zinc-900 font-['Exo_2']">
              Back
            </span>
          </Link>

          <div className="mt-5 text-center sm:mt-6 lg:mt-7">
            <h2 className="text-zinc-900 text-3xl font-normal font-['Orbitron'] leading-[67px]">
              Data Collection &amp; Leak Detection Platform
            </h2>
            <h1 className="mt-1.5 text-[clamp(2rem,9vw,6rem)] font-bold leading-[0.95] text-white font-['Orbitron']">
              IOCL
            </h1>
          </div>

          <div className="mx-auto mt-4 w-full max-w-[920px] sm:mt-5 lg:mt-6">
            <Image
              src="/iocl/iocl-hero.png"
              alt="IOCL hero dashboard"
              width={1024}
              height={619}
              priority
              className="mx-auto h-auto w-full max-h-[58vh] object-contain"
            />
          </div>
        </div>
      </div>



      {/* ─── Key Platform Highlights ─── */}
      <div
        className="relative mt-12 w-full overflow-hidden bg-[#1B1B1B] py-14 sm:mt-16 sm:py-16 lg:mt-[80px] lg:py-0 lg:h-[755px]"
        style={{
          backgroundImage: `url('${ioclData.productHighlight.backgroundImage}')`,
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
                {ioclData.productHighlight.title}
              </h2>
              <p className="self-stretch text-center text-base font-extralight leading-7 tracking-wide text-violet-100/70 font-['Exo_2'] sm:text-lg lg:text-left lg:text-2xl lg:leading-9">
                {ioclData.productHighlight.description}
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-4 justify-items-center sm:max-w-none sm:grid-cols-2 sm:gap-6 lg:flex lg:flex-wrap lg:justify-end lg:gap-12">
              {ioclData.productHighlight.stats.map((stat, index) => (
                <div
                  key={index}
                  className={`flex w-full max-w-[280px] h-[200px] flex-col justify-center gap-2.5 rounded-[24px] px-5 py-8 sm:w-[238px] sm:h-[272px] sm:rounded-[32px] sm:px-6 sm:py-14
                    ${index === 1 ? "bg-[#484AB8]" : "bg-slate-50"}`}
                >
                  <div className="flex w-full flex-col justify-center gap-3 sm:w-48 sm:gap-4">
                    <div
                      className={`whitespace-nowrap font-semibold font-['Orbitron'] leading-tight sm:leading-9
                        text-2xl sm:text-6xl
                        ${index === 1 ? "text-slate-50" : "text-zinc-900"}`}
                    >
                      {stat.value}
                    </div>
                    <div
                      className={`text-lg font-light leading-7 font-['Exo_2'] sm:text-2xl sm:leading-8
                        ${index === 1 ? "text-slate-50" : "text-zinc-900"}`}
                    >
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 sm:mt-0 lg:-mt-12">
        <ProjectCTA
          data={ioclData.howItWorks}
          mutedDescription
        />
      </div>
    </section>
  );
};

export default IoclPage;