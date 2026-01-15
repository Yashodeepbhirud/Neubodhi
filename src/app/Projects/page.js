import Image from "next/image";
import Link from "next/link";

export default function Projects() {
  return (
    <div className="w-full relative flex flex-col justify-start items-center gap-6 pt-9 pb-14 bg-[url(/images/Grids.png)] bg-cover bg-center bg-no-repeat">
       
        <span className="hidden sm:block absolute inset-0 opacity-80 -z-10 w-[150px] sm:w-[1200px] lg:w-[1583px] h-40 sm:h-60 lg:h-80 text-center justify-center text-[100px] sm:text-[220px] lg:text-[350px] font-semibold font-['Orbitron'] leading-[0.25] tracking-[12px] sm:tracking-[24px] lg:tracking-[48.5px] text-[#F8F8FF] select-none translate-y-108 lg:translate-y-90 translate-x-0 sm:translate-x-6 lg:translate-x-5 [text-shadow:0px_4px_4px_rgb(126_126_126_/0.25)]">
          ISACA
        </span>
      
      <div className=" w-[320px] sm:w-[543px] z-10">
        <h2 className="self-stretch text-center justify-start text-zinc-900 text-2xl sm:text-4xl lg:text-5xl font-semibold font-['Orbitron'] mb-4">
          Our Products
        </h2>
        <p className="self-stretch text-center justify-start text-neutral-400 text-sm sm:text-lg lg:text-xl font-light font-['Exo_2'] leading-7">
          We have large expertise from on land robotics products to digital cutting edge experiences which can thrive you in the clustered market
        </p>
      </div>  

      <Link href="/Projects/ISACA">    
      <div className="group relative w-80 sm:w-[340px] md:w-[380px] aspect-3/4 rounded-[72px] sm:rounded-[40px] overflow-hidden bg-black cursor-pointer gap-9">

        {/* Video */}
        <video
        src="/videos/ISACA PROJECT DEMO VIDEO.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">

        <Image
        src="/icons/Hover-button.svg"
        alt="Hover SVG"
        width={40}
        height={40}
        className="w-40 h-40"
        />

        </div>
        
      </div>
      </Link>
      <div className="gap-2">
        <div className="self-stretch text-center justify-start text-zinc-900 text-2xl font-bold font-['Exo_2']">
          ISACA
        </div>
        <div className="self-stretch text-center justify-start text-neutral-400 text-base font-light font-['Exo_2']">
          AI operational autonomous surface vehicle which detected the obstacle in the way with collision avoidance system
        </div>
      </div>
      
      <Link href="/Projects/ISACA">
      <button className="group relative flex items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
        <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
          Learn More
        </span>
        <span className="text-xl absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
          ➜
        </span>
      </button>
      </Link>
    </div>
  );
}