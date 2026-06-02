import ProjectCTA from "@/components/projects/ProjectCTA";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import { digitalTwinData } from "@/data/digitalTwin";
import Image from "next/image";
import Link from "next/link";

const MODULE_DESCRIPTION_CLASS =
  "self-stretch text-center justify-center text-zinc-500 text-base font-light font-['Exo_2']";

function CapabilityCard({ item }) {
  return (
    <article className="flex w-full min-w-0 flex-col items-center gap-4">
      <div className="flex w-full flex-col items-center gap-4">
        <header className="inline-flex max-w-full items-center gap-3">
          <div className="size-6 shrink-0 flex items-center justify-center">
            <Image
              src={`/jnpaDIgitalTwin/${item.icon}.svg`}
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 object-contain"
            />
          </div>
          <h3 className="text-center text-black text-lg font-medium font-['Exo_2'] leading-snug sm:text-xl">
            {item.title}
          </h3>
        </header>
        <p className="self-stretch text-center justify-center text-zinc-500 text-base font-light font-['Exo_2'] sm:text-lg lg:text-xl">
          {item.description}
        </p>
      </div>
    </article>
  );
}

const MODULE_CARD_POSITION = {
  left: "lg:max-w-[520px]",
  right: "lg:ml-auto lg:max-w-[520px]",
  center: "mx-auto max-w-[520px]",
};

function ModuleCard({ item, align = "center" }) {
  return (
    <article
      className={`flex w-full min-w-0 flex-col gap-6 ${MODULE_CARD_POSITION[align]}`}
    >
      <header className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
        <div className="col-start-2 flex max-w-full flex-col items-center gap-4">
          <Image
            src={`/jnpaDIgitalTwin/${item.icon}.svg`}
            alt={item.title}
            width={72}
            height={72}
            className="h-14 w-14 object-contain sm:h-[72px] sm:w-[72px]"
          />
          <h3 className="self-stretch text-center justify-start text-black text-xl font-normal font-['Exo_2'] sm:text-2xl">
            {item.title}
          </h3>
        </div>
      </header>
      <p className={MODULE_DESCRIPTION_CLASS}>{item.description}</p>
    </article>
  );
}

const DigitalTwin = () => {
  const capabilityItems = digitalTwinData.capabilities.items;
  const capabilityRows = Array.from({ length: 4 }, (_, index) => ({
    left: capabilityItems[index],
    right: capabilityItems[index + 4],
  }));

  const moduleItems = digitalTwinData.modules.items;
  const moduleRows = [
    { left: moduleItems[0], right: moduleItems[1] },
    { left: moduleItems[2], right: moduleItems[3] },
  ];

  return (
    <section className="w-full min-h-screen overflow-hidden">
      {/* ─── Hero  */}
      <div
        style={{
          background:
            "linear-gradient(180deg, #F8F8FF 0%, rgba(223, 235, 255, 0.5) 50%, #DAE5FF 100%)",
        }}
        className="relative min-h-[520px] sm:min-h-[560px] lg:min-h-[calc(100vh-100px)] flex flex-col"
      >
        {/* Mask last ~14px of gradient background so it doesn’t show below the hero image */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40px] bg-white" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col flex-1 w-full">
          {/* ─── Back Button ─── */}
          <div className="pt-4 sm:pt-6 lg:pt-[38px] lg:ml-[-19] shrink-0">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 p-3 bg-slate-50/20 rounded-xl hover:bg-slate-50/40 transition-colors"
            >
              <Image
                src="/jnpaDIgitalTwin/arrow.svg"
                alt="Back"
                width={18}
                height={18}
              />
              <span className="text-zinc-900 text-base font-medium font-['Exo_2']">
                Back
              </span>
            </Link>
          </div>

          <div className="flex flex-col flex-1 min-h-0">
            {/* Top Row */}
            <div className="pt-4 sm:pt-8 flex items-center shrink-0">
              <h2 className="text-zinc-900 text-xl font-normal font-['Orbitron'] sm:text-2xl lg:ml-[75px] lg:text-3xl">
                {digitalTwinData.title}
              </h2>
            </div>

            {/* Hero Section */}
            <div className="relative flex flex-1 flex-col justify-center min-h-0 pb-6 lg:pb-10">
              <h1 className="text-center text-zinc-900 text-[clamp(2.5rem,12vw,10.625rem)] font-bold font-['Orbitron'] leading-[0.95] shrink-0">
                MONITORING
              </h1>
              <div className="flex flex-1 items-end justify-center -mt-6 min-h-0 sm:-mt-12 md:-mt-16 lg:-ml-80 lg:-mt-24">
                <Image
                  src={`/jnpaDIgitalTwin/${digitalTwinData.heroImage}`}
                  alt="Digital Twin Dashboard"
                  width={1320}
                  height={920}
                  priority
                  className="w-full max-w-[min(1380px,100%)] h-auto max-h-[48vh] sm:max-h-[56vh] lg:max-h-[64vh] object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*  What is Digital Twin + Capabilities  */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* What is Digital Twin */}
          <div className="self-stretch text-center justify-center mt-12 sm:mt-16 lg:mt-20">
          <h2 className="text-2xl leading-tight sm:text-3xl lg:text-4xl lg:leading-[67px]">
            <span className="text-zinc-900 font-normal font-['Orbitron']">
              What is a{" "}
            </span>
            <span className="text-zinc-900 font-semibold font-['Orbitron']">
              DIGITAL TWIN
            </span>
            <span className="text-zinc-900 font-normal font-['Orbitron']">
              ?
            </span>
          </h2>
          <div className="mx-auto mb-6 mt-3 h-1 w-5 rounded-[40px] bg-zinc-900 sm:mb-8" />
          <p className="self-stretch text-center justify-center text-zinc-500 text-base font-light font-['Exo_2'] leading-8 tracking-wide sm:text-lg lg:text-xl lg:leading-10">
            {digitalTwinData.section.description}
          </p>
        </div>

        {/* Core Capabilities Badge */}
        <div className="flex justify-center mt-16 sm:mt-24 lg:mt-40">
          <div className="inline-flex items-center justify-center gap-2.5 rounded-3xl bg-violet-50 p-3 sm:p-4 sm:mt-6 lg:mt-10">
            <div className="justify-center text-zinc-900 text-sm font-normal font-['Exo_2']">
              {digitalTwinData.capabilities.title}
            </div>
          </div>
        </div>

        {/* Capabilities — 4 rows; left/right items share the same row baseline */}
        <div className="mt-10 pb-12 sm:mt-16 sm:pb-20">
          <div className="flex flex-col gap-y-10 sm:gap-y-16 lg:gap-y-20">
            {capabilityRows.map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-1 items-start gap-y-10 sm:gap-y-16 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-32 [&>article]:min-w-0"
              >
                <CapabilityCard item={row.left} />
                <CapabilityCard item={row.right} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Key Platform Highlights ─── */}
      <div
        className="relative mt-12 w-full overflow-hidden bg-[#1B1B1B] py-14 sm:mt-16 sm:py-16 lg:mt-[80px] lg:py-0 lg:h-[755px]"
        style={{
          backgroundImage: "url('/jnpaDIgitalTwin/jnpaLinearGredient.svg')",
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
                {digitalTwinData.keyPlatformFeatures.heading}
              </h2>
              <p className="self-stretch text-center text-base font-extralight leading-7 tracking-wide text-violet-100/70 font-['Exo_2'] sm:text-lg lg:text-left lg:text-2xl lg:leading-9">
                {digitalTwinData.keyPlatformFeatures.description}
              </p>
            </div>

            <div className="grid w-full max-w-md grid-cols-1 gap-4 sm:max-w-none sm:grid-cols-2 sm:gap-6 lg:flex lg:flex-wrap lg:justify-start lg:gap-12">
              {digitalTwinData.keyPlatformFeatures.cards.map(
                (stat, index) => (
                  <div
                    key={index}
                    className={`flex min-h-[200px] w-full flex-col justify-center gap-2.5 rounded-[24px] px-5 py-8 sm:min-h-0 sm:w-60 sm:rounded-[32px] sm:px-6 sm:py-14
                    ${stat.variant === "primary" ? "bg-[#484AB8]" : "bg-slate-50"}`}
                  >
                    <div className="flex w-full flex-col justify-center gap-3 sm:w-48 sm:gap-4">
                      <div
                        className={`font-semibold font-['Orbitron'] leading-tight sm:leading-9
                        ${stat.valueClassName ?? "text-4xl sm:text-6xl"}
                        ${stat.variant === "primary" ? "text-slate-50" : "text-zinc-900"}`}
                      >
                        {stat.value}
                      </div>
                      <div
                        className={`text-lg font-light leading-7 font-['Exo_2'] sm:text-2xl sm:leading-8
                        ${stat.variant === "primary" ? "text-slate-50" : "text-zinc-900"}`}
                      >
                        {stat.text}
                      </div>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
      {/* ─── Core System Modules ─── */}
      <div className="mx-auto mt-12 flex max-w-[1440px] flex-col items-center px-6 sm:mt-16 lg:mt-20 lg:px-12">
        <div className="flex w-full flex-col items-center">
          <h2 className="text-center text-3xl font-normal leading-tight text-zinc-900 font-['Orbitron'] sm:text-4xl md:text-5xl lg:text-7xl lg:leading-[100.80px]">
            CORE SYSTEM MODULES
          </h2>
          <Image
            src="/jnpaDIgitalTwin/VectorLine.svg"
            alt="divider"
            width={1021}
            height={42}
            className="w-full h-auto"
          />
        </div>
      </div>

      <div className="mt-10 flex justify-center px-4 sm:mt-16 lg:mt-20">
        <Image
          src="/jnpaDIgitalTwin/laptopStraight.svg"
          alt="Laptop"
          width={1000}
          height={634}
          className="h-auto w-full max-w-[min(1000px,100%)]"
        />
      </div>


      {/* ─── Module Features ─── */}
      <div className="mx-auto mt-12 max-w-[1440px] px-6 pb-16 sm:mt-16 sm:pb-24 lg:mt-24 lg:px-12 lg:pb-32">
        <div className="flex flex-col gap-y-12 sm:gap-y-16 lg:gap-y-28">
          {moduleRows.map((row, index) => (
            <div
              key={index}
              className="grid grid-cols-1 items-start gap-y-12 sm:gap-y-16 lg:grid-cols-2 lg:gap-x-40 lg:gap-y-0 [&>article]:min-w-0"
            >
              <ModuleCard item={row.left} align="left" />
              <ModuleCard item={row.right} align="right" />
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:mt-16 lg:mt-24">
          <ModuleCard item={moduleItems[4]} align="center" />
        </div>
      </div>

      {/* ─── Tracking Tech Section ─── */}
      <div className="mx-auto max-w-[1440px] px-6 pb-12 sm:pb-20 lg:px-12 lg:pb-32">
        <ProjectShowcase
          data={{ highlight: digitalTwinData.trackingTechHighlight }}
          embedded
          highlightVariant="digitalTwin"
        />
      </div>
      {/* ─── Technology Stack Section ─── */}
      <div className="mx-auto max-w-[1440px] px-6 pb-12 sm:pb-20 lg:px-12 lg:pb-32">
        <div className="mb-8 flex justify-center sm:mb-12 lg:mb-16">
          <div className="rounded-full bg-[#F3F4F6] px-5 py-2.5 sm:px-8 sm:py-3">
            <span className="text-center text-sm font-medium text-[#1B1B1B] font-['Exo_2'] sm:text-[18px]">
              {digitalTwinData.technologyStack.heading}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-8 sm:gap-10 lg:hidden">
          {digitalTwinData.technologyStack.items.map((item) => (
            <article key={item.id} className="px-2 text-center">
              <h4 className="mb-2 text-xl font-medium leading-tight text-[#1B1B1B] font-['Exo_2'] sm:mb-3 sm:text-2xl">
                {item.title || item.icon}
              </h4>
              <p className="text-base leading-7 text-[#808080] font-['Exo_2'] sm:text-lg">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="relative hidden h-[360px] -mt-12 lg:block">
          <Image
            src="/jnpaDIgitalTwin/dashedZigzagLine.svg"
            alt="Technology Flow"
            fill
            className="object-contain translate-y-18"
          />

          {digitalTwinData.technologyStack.items.map((item, index) => {
            const positions = [
              "absolute left-[20px] top-[88px] text-center max-w-[180px]",
              "absolute left-[250px] bottom-[-12px] text-center max-w-[250px]",
              "absolute left-1/2 top-[88px] -translate-x-1/2 text-center max-w-[340px]",
              "absolute right-[260px] bottom-[-12px] text-center max-w-[300px]",
              "absolute right-[20px] top-[88px] text-center max-w-[240px]",
            ];

            return (
              <div key={item.id} className={positions[index]}>
                <h4 className="mb-3 text-[32px] font-medium leading-tight text-[#1B1B1B] font-['Exo_2']">
                  {item.title || item.icon}
                </h4>
                <p className="text-[20px] leading-7 text-[#808080] font-['Exo_2']">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 sm:mt-0 lg:-mt-12">
        <ProjectCTA
          data={digitalTwinData.wantToTrackPortsCta}
          mutedDescription
        />
      </div>
    </section>
  );
};

export default DigitalTwin;
