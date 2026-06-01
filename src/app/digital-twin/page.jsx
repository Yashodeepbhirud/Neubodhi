import ProjectCTA from "@/components/projects/ProjectCTA";
import ProjectFeatures from "@/components/projects/ProjectFeatures";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import { digitalTwinData } from "@/data/digitalTwin";
import Image from "next/image";
import Link from "next/link";

const TRACKING_TECH_HIGHLIGHT = {
  tag: "Tech Integration",
  title: "Tracking Tech",
  description:
    "The JNPA Digital Twin combines operational systems and simulated live data to deliver a unified, scalable, and intelligent real-time port view.",
  backgroundImage: "/jnpaDIgitalTwin/jnptTracking.svg",
};

const KEY_PLATFORM_FEATURES = {
  layout: "platformHighlights",
  heading: "Key Platform Highlights",
  description:
    "A snapshot of the platform's key capabilities, operational scale, and real-time monitoring performance",
  backgroundImage: "/jnpaDIgitalTwin/jnpaLinearGredient.svg",
  cards: [
    {
      value: "6+",
      text: "Core entity types tracked (Ships, Trucks, Cranes, Road. Gate, Rail)",
      variant: "secondary",
    },
    {
      value: "360°",
      text: "Complete port operational visibility",
      variant: "primary",
    },
    {
      value: "1",
      text: "Unified 3D operational port view",
      variant: "secondary",
    },
    {
      value: "24 / 7",
      text: "Continuous port monitoring capability",
      variant: "secondary",
      valueClassName: "text-5xl",
    },
  ],
};

const WANT_TO_TRACK_PORTS_CTA = {
  backgroundImage: "/jnpaDIgitalTwin/Rectangle43.png",
  title: "Want To Track Ports?",
  description:
    "Built for port operators, planners, and maritime logistics teams",
  buttonText: "Connect Now",
  buttonLink: "/contact",
};

const SECTION_DESCRIPTION_CLASS =
  "w-full text-left text-justify text-neutral-500 text-lg lg:text-xl leading-8";

const MODULE_DESCRIPTION_CLASS =
  "w-full text-left text-justify text-neutral-500 text-xl font-light font-['Exo_2'] leading-8";

function CapabilityCard({ item }) {
  return (
    <article className="flex w-full min-w-0 flex-col gap-4">
      <header className="flex w-full flex-col items-center gap-3">
        <div className="size-6 shrink-0 flex items-center justify-center">
          <Image
            src={`/jnpaDIgitalTwin/${item.icon}.svg`}
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 object-contain"
          />
        </div>
        <h3 className="w-full text-center text-black text-xl font-medium font-['Exo_2'] leading-snug">
          {item.title}
        </h3>
      </header>
      <p className={SECTION_DESCRIPTION_CLASS}>{item.description}</p>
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
            className="h-[72px] w-[72px] object-contain"
          />
          <h3 className="text-center text-[32px] font-normal font-['Exo_2'] leading-snug text-zinc-900">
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
        className="overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          {/* ─── Back Button ─── */}
          <div className="pt-6 lg:pt-[38px] lg:ml-[-19px] pr-12">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-50/20 p-3 transition-colors hover:bg-slate-50/40"
            >
              <div className="relative size-4 overflow-hidden">
                <Image
                  src="/jnpaDIgitalTwin/arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 object-contain"
                />
              </div>
              <span className="text-center text-base font-medium font-['Exo_2'] text-zinc-900">
                Back
              </span>
            </Link>
          </div>

          {/* Hero — MONITORING behind, laptop overlapping (position via margin only) */}
          <div className="relative mt-8 min-h-[400px] overflow-hidden pb-0 sm:min-h-[480px] lg:min-h-[540px] lg:pt-4">
            <div className="relative z-[1] mx-auto w-full max-w-[min(100%,1200px)]">
              <div className="mb-1 flex justify-between gap-6 px-1 sm:mb-2">
                <h2 className="whitespace-nowrap lg:ml-[20px] text-xl font-normal font-['Orbitron'] text-zinc-900 sm:text-2xl lg:text-3xl">
                  {digitalTwinData.title}
                </h2>
              </div>
              <h1 className="bg-gradient-to-r from-[#1B1B1B] to-[#5A5C9D] bg-clip-text text-center text-[70px] font-bold font-['Orbitron'] leading-[0.92] tracking-tight text-transparent sm:text-[100px] lg:text-[170px]">
                MONITORING
              </h1>

              <div className="relative z-10 -mt-[7rem] flex justify-center sm:-mt-[9rem] lg:-mt-[14rem]">
                <div className="flex -translate-x-34 w-full max-w-[900px] justify-start mt-26 sm:max-w-[920px]">
                  <Image
                    src={`/jnpaDIgitalTwin/${digitalTwinData.heroImage}`}
                    alt="Digital Twin Dashboard"
                    width={920}
                    height={544}
                    priority
                    className="h-auto w-full max-w-[900px] object-contain sm:max-w-[920px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*  What is Digital Twin + Capabilities  */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* What is Digital Twin */}
        <div className="self-stretch h-16 text-center justify-center mt-20">
          <h2>
            <span className="text-zinc-900 text-4xl font-normal font-['Orbitron'] leading-[67px]">
              What is a{" "}
            </span>
            <span className="text-zinc-900 text-4xl font-semibold font-['Orbitron'] leading-[67px]">
              DIGITAL TWIN
            </span>
            <span className="text-zinc-900 text-4xl font-normal font-['Orbitron'] leading-[67px]">
              ?
            </span>
          </h2>
          <div className="w-8 h-[2px] bg-zinc-900 mx-auto mt-[1] mb-8" />
          <p className={`${SECTION_DESCRIPTION_CLASS} max-w-[1400px]`}>
            {digitalTwinData.section.description}
          </p>
        </div>

        {/* Core Capabilities Badge */}
        <div className="flex justify-center mt-40">
          <div className="p-4 bg-violet-50 rounded-3xl inline-flex justify-center items-center gap-2.5">
            <span className="text-zinc-900 text-sm font-normal font-['Exo_2']">
              {digitalTwinData.capabilities.title}
            </span>
          </div>
        </div>

        {/* Capabilities — 4 rows; left/right items share the same row baseline */}
        <div className="mt-16 pb-20">
          <div className="flex flex-col gap-y-16 lg:gap-y-20">
            {capabilityRows.map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-1 items-start gap-y-16 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-32 [&>article]:min-w-0"
              >
                <CapabilityCard item={row.left} />
                <CapabilityCard item={row.right} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectFeatures data={KEY_PLATFORM_FEATURES} />
      {/* ─── Core System Modules ─── */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-20 flex flex-col items-center">
        <div className="w-fit flex flex-col items-center">
          <h2 className="text-center text-zinc-900 text-5xl lg:text-7xl font-normal font-['Orbitron'] leading-[100.80px]">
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

      <div className="mt-20 flex justify-center">
        <Image
          src="/jnpaDIgitalTwin/laptopStraight.svg"
          alt="Laptop"
          width={600}
          height={400}
          className="h-auto w-[1000px] h-[634px]"
        />
      </div>

      {/* ─── Module Features ─── */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-24 pb-32">
        <div className="flex flex-col gap-y-24 lg:gap-y-28">
          {moduleRows.map((row, index) => (
            <div
              key={index}
              className="grid grid-cols-1 items-start gap-y-24 lg:grid-cols-2 lg:gap-x-40 lg:gap-y-0 [&>article]:min-w-0"
            >
              <ModuleCard item={row.left} align="left" />
              <ModuleCard item={row.right} align="right" />
            </div>
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <ModuleCard item={moduleItems[4]} align="center" />
        </div>
      </div>

      {/* ─── Tracking Tech Section ─── */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-[80px] pb-32">
        <ProjectShowcase
          data={{ highlight: TRACKING_TECH_HIGHLIGHT }}
          embedded
        />
      </div>
      {/* ─── Technology Stack Section ─── */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-[80px] pb-32">
        <div className="flex justify-center mb-16">
          <div className="px-8 py-3 bg-[#F3F4F6] rounded-full">
            <span className="text-[#1B1B1B] text-[18px] font-medium font-['Exo_2']">
              {digitalTwinData.technologyStack.heading}
            </span>
          </div>
        </div>

        <div className="relative h-[360px]">
          <Image
            src="/jnpaDIgitalTwin/dashedZigzagLine.svg"
            alt="Technology Flow"
            fill
            className="object-contain mt-16"
          />

          {digitalTwinData.technologyStack.items.map((item, index) => {
            const positions = [
              "absolute left-[20px] top-[70px] text-center max-w-[180px]",
              "absolute left-[250px] bottom-[10px] text-center max-w-[250px]",
              "absolute left-1/2 top-[70px] -translate-x-1/2 text-center max-w-[340px]",
              "absolute right-[260px] bottom-[10px] text-center max-w-[300px]",
              "absolute right-[20px] top-[70px] text-center max-w-[240px]",
            ];

            return (
              <div key={item.id} className={positions[index]}>
                <h4 className="text-[#1B1B1B] text-[32px] font-medium font-['Exo_2'] leading-tight mb-3">
                  {item.title || item.icon}
                </h4>

                <p className="text-[#808080] text-[20px] leading-7 font-['Exo_2']">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <ProjectCTA data={WANT_TO_TRACK_PORTS_CTA} />
    </section>
  );
};

export default DigitalTwin;
