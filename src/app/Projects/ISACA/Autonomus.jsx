import Image from "next/image";

export default function Autonomus(){
    return(
      <section className="w-full bg-[#F7F8FC] py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-normal font-['Orbitron'] text-neutral-400">
            The Ultimate{" "}
            <span className="font-medium text-zinc-900 text-7xl font-['Orbitron']">Autonomous</span>
          </h2>
          <h3 className="text-4xl sm:text-5xl md:text-7xl font-medium font-['Orbitron'] text-zinc-900 mt-3">
            Navigation{" "}
            <span className="font-normal font-['Orbitron'] text-zinc-400 text-7xl">System</span>
          </h3>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-0">
          
          {/* Left Features */}
          <div className="space-y-10 text-left ">
            <div>
              <h4 className="text-lg font-semibold text-zinc-900">
                Collision Avoidance
              </h4>
              <p className="mt-2 text-sm text-zinc-500 max-w-xs">
                COLREG by International Maritime Organization MARPOL (Marine Pollution)
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-zinc-900">
                Environmental Compliance
              </h4>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed max-w-xs">
                Noise – Low Noise Level<br />
                Pollution Prevention – Zero Emission<br />
                Operating Range – 0°C to 55°C<br />
                Storage Range – -20°C to 70°C
              </p>
            </div>
          </div>

          {/* Center Image */}
          <div className="flex justify-center w-[500px]">
            <Image
              src="/boat1.svg"
              alt="Autonomous Vessel"
              width={700}
              height={800}
              className="object-contain"
              priority
            />
          </div>

          {/* Right Features */}
          <div className="space-y-10 text-right">
            <div>
              <h4 className="text-lg font-semibold text-zinc-900">
                Safety Operations of Autonomous Vessels
              </h4>
              <p className="mt-2 text-sm text-zinc-500 max-w-xs ml-auto">
                Unmanned Surface Vehicle (USV)
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-zinc-900">
                Emergency System
              </h4>
              <p className="mt-2 text-sm text-zinc-500 max-w-xs ml-auto">
                Distress Signals, Shutdown Systems, GPS-Enabled Beacons
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
    )
}