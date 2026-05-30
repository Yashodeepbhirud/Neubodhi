

import { digitalTwinData } from "@/data/digitalTwin";
import Image from "next/image";

const DigitalTwin = () => {
  return (
    <section className="w-full min-h-screen overflow-hidden">

      {/* Linear Gradient Background only through hero image */}
      <div
        style={{
          background: "linear-gradient(180deg, #F8F8FF 0%, rgba(223, 235, 255, 0.5) 50%, #DAE5FF 100%)",
        }}
        className="pb-16"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

          {/* Top Row */}
          <div className="pt-16 flex justify-between items-center">
            <h2 className="text-zinc-900 text-2xl lg:text-3xl font-normal font-['Orbitron']">
              {digitalTwinData.title}
            </h2>
            <span className="text-zinc-900 text-2xl lg:text-3xl font-normal font-['Orbitron']">
              {digitalTwinData.year}
            </span>
          </div>

          {/* Hero Section */}
          <div className="relative mt-6">

            {/* Large Background Title */}
            <h1 className="text-center text-zinc-900 text-[70px] sm:text-[100px] lg:text-[170px] font-bold font-['Orbitron'] leading-none">
              MONITORING
            </h1>

            {/* Hero Image */}
            <div className="flex justify-center -mt-4 lg:-mt-8">
              <Image
                src={`/images/${digitalTwinData.heroImage}`}
                alt="Digital Twin Dashboard"
                width={1100}
                height={650}
                priority
                className="w-full max-w-[1100px] h-auto object-contain"
              />
            </div>

          </div>
        </div>
      </div>

      {/* Below hero — no background */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

        {/* What is Digital Twin */}
        <div className="max-w-[1100px] mx-auto text-center mt-12 lg:mt-16">
          <h2 className="text-[28px] lg:text-[42px] font-['Orbitron'] text-zinc-900">
            {digitalTwinData.section.heading}
          </h2>
          <div className="w-8 h-[2px] bg-zinc-900 mx-auto mt-3 mb-8" />
          <p className="text-neutral-500 text-base lg:text-lg leading-8 max-w-[1000px] mx-auto">
            {digitalTwinData.section.description}
          </p>
        </div>

        {/* Core Capabilities Badge */}
        <div className="flex justify-center mt-12">
          <div className="px-5 py-2 rounded-full bg-white shadow-sm text-sm text-zinc-600 border border-zinc-200">
            {digitalTwinData.capabilities.title}
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="max-w-[1200px] mx-auto mt-16 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-28">
            {digitalTwinData.capabilities.items.map((item) => (
              <div key={item.id} className="flex flex-col items-center text-center">
                <div className="w-8 h-8 rounded-full border border-zinc-400 mb-4" />
                <h3 className="text-[22px] font-semibold text-zinc-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-neutral-500 text-base leading-7 max-w-[420px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default DigitalTwin;