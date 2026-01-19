import Image from "next/image";

export default function Autonomus(){
    return(
      <section className="w-full bg-[#F7F8FC] overflow-hidden py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-6 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-normal font-['Orbitron'] text-neutral-400">
            The Ultimate{" "}
            <span className="font-medium text-zinc-900 text-3xl sm:text-5xl md:text-7xl font-['Orbitron']">Autonomous</span>
          </h2>
          <h3 className="text-3xl sm:text-5xl md:text-7xl font-medium font-['Orbitron'] text-zinc-900">
            Navigation{" "}
            <span className="font-normal font-['Orbitron'] text-zinc-400 text-3xl sm:text-5xl md:text-7xl">System</span>
          </h3>
        </div>

        <div className="relative w-screen left-1/2 -translate-x-1/2 mb-6">
          <div className="relative mx-auto w- sm:w-full h-5 sm:h-40 lg:h-[120px]">
            <Image
            src="/images/Group 35.svg"  
            alt="Navigation path"
            fill
            className="object-contain"
            priority
            />
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-0">
          
          {/* Left Features */}
          <div className="order-2 sm::order-1 space-y-6 sm:space-y-20 text-left max-w-xs mx-auto lg:mx-0 mb-6 sm:mb-0">
            <div>
              <h4 className="text-zinc-900 text-base sm:text-xl lg:text-2xl font-semibold font-['Exo_2']">
                Collision Avoidance
              </h4>
              <p className="text-neutral-400 text-sm sm:text-base font-light font-['Exo_2'] max-w-xs mt-2 sm:mt-4">
                COLREG by International Maritime Organization MARPOL (Marine Pollution)
              </p>
            </div>

            <div>
              <h4 className="text-zinc-900 text-base sm:text-xl lg:text-2xl font-semibold font-['Exo_2']">
                Environmental Compliance
              </h4>
              <p className="mt-2 sm:mt-4 text-neutral-400 text-sm sm:text-base font-light font-['Exo_2'] leading-relaxed max-w-xs">
                Noise – Low Noise Level<br />
                Pollution Prevention – Zero Emission<br />
                Operating Range – 0°C to 55°C<br />
                Storage Range – -20°C to 70°C
              </p>
            </div>
          </div>

          {/* Center Image */}
          <div className="order-1 sm:order-2 flex justify-center w-full lg:w-[700px] h-auto lg:h-[600px] mx-auto lg:-ml-[90px]">
            <Image
              src="/images/boat1.svg"
              alt="Autonomous Vessel"
              width={700}
              height={800}
              className="object-contain"
              priority
            />
          </div>

          {/* Right Features */}
          <div className="order-3 space-y-6 sm:space-y-20 text-left lg:text-right max-w-xs mx-auto lg:ml-auto lg:mr-0 lg:-mt-12">
            <div>
              <h4 className="text-zinc-900 text-base sm:text-xl lg:text-2xl font-semibold font-['Exo_2']">
                Safety Operations of Autonomous Vessels
              </h4>
              <p className="mt-2 sm:mt-4 text-neutral-400 text-sm sm:text-base font-light font-['Exo_2']">
                Unmanned Surface Vehicle (USV)
              </p>
            </div>

            <div>
              <h4 className="text-base sm:text-xl lg:text-2xl font-semibold font-['Exo_2']">
                Emergency System
              </h4>
              <p className="mt-2 sm:mt-4 text-neutral-400 text-sm sm:text-base font-light font-['Exo_2']">
                Distress Signals, Shutdown Systems, GPS-Enabled Beacons
              </p>
            </div>
          </div>

        </div>

        <div className="mt-20">
          <div
            className="relative h-[420px] rounded-[48px] overflow-hidden"
            style={{
            backgroundImage: "url('/images/boat2.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            }}            
          >
            {/* Dark Gradient Overlay */}
            <div className="hidden sm:block absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-transparent" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center items-center px-12 w-96 sm:w-125">
              <span className="inline-flex w-fit mb-4 rounded-3xl bg-violet-50 px-4 py-3 text-sm font-normal text-zinc-900 font-['Exo_2']">
                User Control
              </span>

              <h3 className="text-slate-50 text-xl sm:text-3xl lg:text-3xl text-center font-semibold sm:font-normal font-['Exo_2'] leading-tight">
                Real Time Manual
                Intervention When Needed
              </h3>

              <p className="mt-4 text-slate-50 text-base text-center font-light font-['Exo_2']">
                ISACA’s navigation core is built for fully autonomous operations, yet
                flexible enough to allow manual interventions.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 sm:mt-38">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* LeFT Content */}
            <div className="max-w-xl flex flex-col items-center">
              <span className="inline-flex mx-auto mb-4 rounded-3xl bg-violet-50 px-4 py-4 text-sm font-normal text-zinc-900 font-['Exo_2']">
                Sensor Suite
              </span>

              <h3 className="text-2xl sm:text-3xl text-center font-medium sm:font-normal font-['Exo_2'] text-zinc-900">
                Multi Sensor Integration
              </h3>

              <p className="mt-4 text-neutral-400 text-sm sm:text-lg lg:text-xl text-center font-light font-['Exo_2'] leading-relaxed">
                A robust mix of Radar and Infra-red/RGB cameras that continuously scans
                the environment to detect obstacles and gather real-time data.
              </p>

              {/* Sensor Icons */}
              <div className="w-full mt-10 sm:flex grid grid-cols-2 gap-10 sm:justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-2 h-10 w-10 flex items-center justify-center rounded-full bg-zinc-100">
                    <Image
                      src="/icons/chip-fill.svg"
                      alt="Visual Sensor"
                      width={24}
                      height={24}
                    />
                  </div>
                  <p className="text-base font-['Exo_2'] font-semibold sm:font-medium text-zinc-900">
                    Visual Sensor
                  </p>
                  <p className="text-base font-normal text-neutral-400">
                  Up to 2nm range
                  </p>
                </div>

                <div className="text-center">
                  <div className="mx-auto mb-2 h-10 w-10 flex items-center justify-center rounded-full bg-zinc-100">
                    <Image
                      src="/icons/chip-fill.svg"
                      alt="Visual Sensor"
                      width={24}
                      height={24}
                    />
                  </div>
                  <p className="text-base font-semibold sm:font-medium font-['Exo_2'] text-zinc-900">
                    Thermal Sensor
                  </p>
                  <p className="text-base font-normal text-neutral-400">
                    Up to 2nm range
                  </p>
                </div>

                <div className="text-center col-span-2 sm:col-span-1">
                  <div className="mx-auto mb-2 h-10 w-10 flex items-center justify-center rounded-full bg-zinc-100">
                    <Image
                      src="/icons/chip-fill.svg"
                      alt="Visual Sensor"
                      width={24}
                      height={24}
                    />
                  </div>
                  <p className="text-base font-semibold sm:font-medium font-['Exo_2'] text-zinc-900">
                    Radar Detection
                  </p>
                  <p className="text-base font-normal text-neutral-400">
                    Up to 5nm range
                  </p>
                </div>
              </div>
            </div>
            
            {/* Right Image Card */}
            <div className="relative h-[330px] lg:h-[420px] rounded-[72px]">
              <div className="absolute inset-0 rounded-[72px] overflow-hidden">
                <Image
                  src="/images/Bg1.svg"
                  alt="Sensor Background"
                  fill
                  className=" object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>

              {/* Boat Image */}
              <div className="absolute inset-0 w-[520px] lg:w-[800px] flex items-center justify-center">
                <Image
                  src="/images/boat3.svg"
                  alt="Multi Sensor Vessel"
                  width={6200}
                  height={420}
                  className="object-contain absolute bottom-[-20] sm:bottom-[-15] right-20 sm:right-32  rotate-y-20 sm:rotate-y-0"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    )
}