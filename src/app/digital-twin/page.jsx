import { digitalTwinData } from "@/data/digitalTwin";
import Image from "next/image";
import Link from "next/link";

const SECTION_DESCRIPTION_CLASS =
  "w-full text-left text-justify text-neutral-500 text-lg lg:text-xl leading-8";

const MODULE_DESCRIPTION_CLASS =
  "w-full text-left text-justify text-neutral-500 text-xl font-light font-['Exo_2'] leading-8";

function CapabilityCard({ item }) {
  return (
    <article className="flex w-full min-w-0 flex-col gap-4">
      <header className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
        <div className="col-start-2 flex max-w-full flex-col items-center gap-3">
          <div className="size-6 shrink-0 flex items-center justify-center">
            <Image
              src={`/jnpaDIgitalTwin/${item.icon}.svg`}
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 object-contain"
            />
          </div>
          <h3 className="text-center text-black text-xl font-medium font-['Exo_2'] leading-snug">
            {item.title}
          </h3>
        </div>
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
        className=""
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          {/* ─── Back Button ─── */}
          <div className="pt-6 lg:pt-[38px] lg:ml-[-19] pr-12">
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

          <div className="flex flex-col">
            {/* Top Row */}
            <div className="pt-8 flex items-center">
              <h2 className="text-zinc-900 text-2xl lg:text-3xl font-normal font-['Orbitron'] lg:ml-[75px]">
                {digitalTwinData.title}
              </h2>
            </div>

            {/* Hero Section */}
            <div className="relative mt-9px ">
              <h1 className="text-center text-zinc-900 text-[70px] sm:text-[100px] lg:text-[170px] font-bold font-['Orbitron'] leading-none p">
                MONITORING 
              </h1>
              <div className="flex justify-center -mt-24 lg:-mt-36">
                <Image
                  src={`/jnpaDIgitalTwin/${digitalTwinData.heroImage}`}
                  alt="Digital Twin Dashboard"
                  width={1100}
                  height={650}
                  priority
                  className="w-[1292px] h-[969px]  h-auto object-contain"
                />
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
            <span className="text-zinc-900 text-4xl font-normal font-['Orbitron'] leading-[67px]">What is a </span>
            <span className="text-zinc-900 text-4xl font-semibold font-['Orbitron'] leading-[67px]">DIGITAL TWIN</span>
            <span className="text-zinc-900 text-4xl font-normal font-['Orbitron'] leading-[67px]">?</span>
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

      {/* ─── Key Platform Highlights ─── */}
      <div
        className="mt-[80px] relative w-full bg-[#1B1B1B] overflow-hidden h-[755px]"
        style={{
          backgroundImage: "url('/jnpaDIgitalTwin/jnpaLinearGredient.svg')",
          backgroundSize: "100% auto",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark overlay to reduce background opacity */}
        <div className="absolute inset-0 bg-black/40" />
      
        {/* Content */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 h-full flex items-center">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-20 lg:gap-56 w-full">
            {/*  heading + subtitle */}
            <div className="w-full lg:w-[522px] flex flex-col gap-4 shrink-0">
              <h2 className="w-full lg:w-96 text-slate-50 text-3xl lg:text-4xl font-normal font-['Orbitron'] leading-[60px]">
                {digitalTwinData.keyPlatformHighlights.heading}
              </h2>
              <p className="self-stretch justify-center text-violet-100 text-2xl font-extralight font-['Exo_2'] leading-9">
                {digitalTwinData.keyPlatformHighlights.subheading}
              </p>
            </div>

            {/* stat cards */}
            <div className="flex flex-wrap gap-12 justify-start items-start">
              {digitalTwinData.keyPlatformHighlights.stats.map(
                (stat, index) => (
                  <div
                    key={stat.id}
                    className={`w-60 h-64 px-6 py-14 rounded-[32px] inline-flex flex-col justify-center items-start gap-2.5
                    ${index === 1 ? "bg-[#484AB8]" : "bg-slate-50"}`}
                  >
                    <div className="w-48 flex flex-col justify-center items-start gap-4">
                      <div
                        className={`self-stretch h-14 font-semibold font-['Orbitron'] leading-9
                        ${stat.id === 4 ? "text-5xl" : "text-6xl"}
                        ${index === 1 ? "text-slate-50" : "text-zinc-900"}`}
                      >
                        {stat.value}
                      </div>
                      <div
                        className={`self-stretch text-2xl font-light font-['Exo_2'] leading-8
                        ${index === 1 ? "text-slate-50" : "text-zinc-900"}`}
                      >
                        {stat.description}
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
  <div className="relative overflow-hidden rounded-[48px]">
    {/* Background Image */}
    <Image
      src="/jnpaDIgitalTwin/jnptTracking.svg"
      alt="Tracking Tech"
      width={1380}
      height={500}
      className="w-full h-auto object-cover"
    />

    {/* Light Overlay for Better Text Visibility */}
    <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent" />

    {/* Content */}
    <div className="absolute left-[80px] top-1/2 -translate-y-1/2 z-10 max-w-[500px]">
      {/* Badge */}
      <div className="inline-flex items-center px-6 py-3 bg-white rounded-full shadow-lg mb-8">
        <span className="text-[#1B1B1B] text-sm font-medium font-['Exo_2']">
          Tech Integration
        </span>
      </div>

      {/* Heading */}
      <h3 className="text-white text-[56px] font-semibold font-['Exo_2'] leading-tight mb-6 drop-shadow-lg">
        Tracking Tech
      </h3>

      {/* Description */}
      <p className="text-white text-[20px] font-normal font-['Exo_2'] leading-8 drop-shadow-md">
        The JNPA Digital Twin combines operational systems and simulated live
        data to deliver a unified, scalable, and intelligent real-time port
        view.
      </p>
    </div>
  </div>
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
      className="object-contain"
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

{/* ─── Tracking Tech Section ─── */}
<div className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-[80px] pb-32">
  <div className="relative overflow-hidden rounded-[48px]">
    {/* Background Image */}
    <Image
      src="/jnpaDIgitalTwin/jnptTracking.svg"
      alt="Tracking Tech"
      width={1380}
      height={500}
      className="w-full h-auto object-cover"
    />

    {/* Light Overlay for Better Text Visibility */}
    <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent" />

    {/* Content */}
    <div className="absolute left-[80px] top-1/2 -translate-y-1/2 z-10 max-w-[500px]">
      {/* Badge */}
      <div className="inline-flex items-center px-6 py-3 bg-white rounded-full shadow-lg mb-8">
        <span className="text-[#1B1B1B] text-sm font-medium font-['Exo_2']">
          Tech Integration
        </span>
      </div>

      {/* Heading */}
      <h3 className="text-white text-[56px] font-semibold font-['Exo_2'] leading-tight mb-6 drop-shadow-lg">
      Want To Track Ports?
      </h3>

      {/* Description */}
      <p className="text-white text-[20px] font-normal font-['Exo_2'] leading-8 drop-shadow-md">
The JNPA Digital Twin combines operational systems and simulated live data to deliver a unified, scalable, and intelligent real-time port view.
      </p>
    </div>
  </div>
</div>
    </section>
  );
};

export default DigitalTwin;
