import Image from "next/image";
import Link from "next/link";
import ProjectCTA from "@/components/projects/ProjectCTA";
import { ioclProductHighlight, ioclHowItWorks } from "@/data/iocl";

const IoclPage = () => {
  return (
    <main className="w-full bg-[#f8f8ff]">
      {/* Hero */}
      <section className="relative max-h-[560px] sm:max-h-[890px] w-full overflow-hidden bg-gradient-to-b from-[#f8f8ff] via-[rgba(223,235,255,0.5)] via-[54.327%] to-[#d4d4d4]">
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
          <p className="text-center font-['Orbitron'] text-2xl text-[#1b1b1b] sm:text-[32px]">
            Data Collection &amp; Leak Detection Platform
          </p>
          <h1 className="mt-4 bg-gradient-to-r from-[#1b1b1b] via-[#5d3535] via-[61.326%] to-[#898989] bg-clip-text text-center font-['Orbitron'] text-5xl font-bold leading-none text-transparent sm:text-8xl lg:text-[150px]">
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
                      {stat.text}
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
          data={ioclHowItWorks}
          mutedDescription
        />
      </div>
    </main>
  );
};

export default IoclPage;