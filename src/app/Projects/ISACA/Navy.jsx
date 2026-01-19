import Image from "next/image";
import Link from "next/link";

export default function Navy() {
  return (
    <section className="w-full px-4 sm:px-6 py-10 sm:py-16 bg-[#F7F8FC]">
      <div className="max-w-8xl mx-auto sm:px-6 lg:px-20">
        {/* Card */}
        <div className="relative h-72 sm:h-[420px] rounded-[72px] ">
          <div className="absolute inset-0 rounded-[32px] sm:rounded-[72px] overflow-hidden">
            {/* Background Image */}
            <Image
              src="/images/Bg2.svg"
              alt="Ocean background"
              fill
              className="object-cover"
              priority
            />

            {/* Right dark overlay */}
            <div className="absolute inset-0  bg-linear-to-r from-transparent via-black/20 to-black/70" />
          </div>

          {/* Boat Image */}
          <div className="hidden sm:block absolute bottom-[-60px] z-10">
            <Image
              src="/images/boat4.svg"
              alt="Autonomous boat"
              width={620}
              height={360}
              className="object-contain"
              priority
            />
          </div>

          {/* Text Content */}
          <div className="absolute right-16 top-1/2 -translate-y-1/2 max-w-md text-white z-20">
            <h3 className="text-xl sm:text-3xl lg:text-4xl text-white text-right sm:text-center font-medium sm:font-normal font-['Exo_2'] mb-4">
              Built for NAVY
            </h3>

            <p className="text-sm sm:text-base text-right sm:text-center text-white font-light font-['Exo_2'] mb-6 leading-relaxed">
              Designed to operate with uncompromising strength in the toughest
              maritime conditions
            </p>
            
            <div className="flex justify-end sm:justify-center">
                <Link href="/ContactUs">
                  <button className="group relative flex items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
                    <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
                       Connect Now
                   </span>
                   <span className="text-xl absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                       ➜
                    </span>
                  </button>
                </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
