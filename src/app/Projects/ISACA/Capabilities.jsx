import Image from "next/image";

export default function Capabilities() {
  return (
    <section className="w-full py-12 sm:py-28 px-4 sm:px-6">
       <div className="max-w-7xl mx-auto space-y-12 sm:space-y-32">

        {/* TOP FEATURE CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16">

          {/* Left Card */}
          <div className="space-y-6 text-center">
            <span className="inline-block mx-auto px-4 py-4 text-sm text-center rounded-3xl bg-violet-50 text-gray-900 font-normal font-['Exo_2']">
              Autonomous Navigation
            </span>

            <h3 className="text-2xl sm:text-3xl text-center font-medium sm:font-normal font-['Exo_2'] text-gray-900">
              Environmental Detection
            </h3>

            <p className="text-gray-400 text-sm sm:text-lg lg:text-xl text-center font-light font-['Exo_2']">
              Enables the boat to move without human input by sensing its surroundings,
              planning routes to waypoints, and dynamically replanning when obstacles appear.
            </p>

            <div className="flex items-center justify-center gap-8 pt-6 text-sm text-gray-600">
              <div className="flex items-center gap-6 ">
                <Image src="/icons/temaki-boat.svg" alt="Boat" width={24} height={24} />
                 <div className="relative flex flex-col items-center">
                <span className="text-black text-base font-light font-['Exo_2'] justify-center">2–5 nautical miles</span>
                <div className="w-full mt-1 border-t border-dashed border-gray-400" />
                </div>
                <Image src="/icons/token-ice.svg" alt="Power" width={24} height={24} />
              </div>    
            </div>  
          </div>

          {/* Right Card */}
          <div className="space-y-6 text-center">
            <span className="inline-block px-4 py-4 text-sm rounded-3xl bg-violet-50 text-gray-900 font-normal font-['Exo_2']">
              Override
            </span>

            <h3 className="text-2xl sm:text-3xl font-medium sm:font-normal font-['Exo_2'] text-gray-900">
              Autonomous With Override
            </h3>

            <p className="text-gray-400 text-sm sm:text-lg lg:text-xl text-center font-light font-['Exo_2']">
              The boat runs autonomously but can be instantly taken over using the remote
              joystick if a collision risk or replanning failure occurs.
            </p>

            <div className="flex items-center justify-center gap-2 pt-6 text-sm text-gray-600">
              <div className="flex items-center gap-6 ">
                <Image
                  src="/icons/streering.svg"
                  alt="Control"
                  width={24}
                  height={24}
                />
                <div className="relative flex flex-col items-center">
                <span className="text-black text-base font-light font-['Exo_2'] justify-center">Take control when needed</span>
                <div className="w-full mt-1 border-t border-dashed border-gray-400" />
                </div>
                <Image 
                  src="/icons/temaki-boat.svg"
                  alt="Boat"
                  width={24}
                  height={24}
                />
              </div>
            </div>
          </div>
        </div>

        {/*  CENTER TEXT  */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-block px-4 py-4 mb-8 text-sm rounded-3xl bg-violet-50 text-gray-900 font-normal font-['Exo_2']">
            Charge Capacity
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal font-['Exo_2'] text-gray-900 leading-tight">
            Last up to 46-55Km straight
          </h2>

          <p className="mt-6 text-gray-400 text-sm sm:text-xl lg:text-2xl font-normal font-['Exo_2']">
            Fully electric propulsion for cleaner and noise-free operations
          </p>
        </div>

        {/* BOTTOM */}
        <div className="w-full max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-10 text-center">

          <div className="space-y-3">
            <Image
              src="/icons/battery-charge.svg"
              alt="Charging"
              width={24}
              height={24}
              className="mx-auto"
            />
            <h4 className="text-3xl font-semibold text-gray-900 font-['Exo_2']">3-4 Hrs</h4>
            <p className="text-base text-gray-900 font-light font-['Exo_2']">
              Takes time to fully charge <br /> the vessel
            </p>
          </div>

          <div className="space-y-3">
            <Image
              src="/icons/battery-filled.svg"
              alt="Motor"
              width={24}
              height={24}
              className="mx-auto"
            />
            <h4 className="text-3xl font-semibold text-gray-900 font-['Exo_2']">BLDC</h4>
            <p className="text-base text-gray-900 font-light font-['Exo_2']">
              The motor type we have integrated in the vessel with 20HP output
            </p>
          </div>

          <div className="space-y-3 col-span-2 sm:col-span-1">
            <Image
              src="/icons/battery-fill.svg"
              alt="Battery Life"
              width={24}
              height={24}
              className="mx-auto"
            />
            <h4 className="text-3xl font-semibold text-gray-900 font-['Exo_2']">LiFePO4</h4>
            <p className="text-base text-gray-900 font-light font-['Exo_2']">
              batteries 144V (Propulsion <br /> 
              battery) 48V (System Battery)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
