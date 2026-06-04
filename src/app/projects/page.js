import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/index";

export default function Projects() {
  return (
    <div className="w-full relative flex flex-col justify-start items-center gap-10 pt-9 pb-14 bg-[url(/images/grids.png)] bg-cover bg-center bg-no-repeat">
      {/* BACKGROUND TEXT */}
      <span className="hidden sm:block absolute inset-0 opacity-80 -z-10 w-[150px] sm:w-[1200px] lg:w-[1583px] h-40 sm:h-60 lg:h-80 text-center text-[100px] sm:text-[220px] lg:text-[350px] font-semibold font-['Orbitron'] leading-[0.25] tracking-[12px] sm:tracking-[24px] lg:tracking-[48.5px] text-[#F8F8FF] select-none translate-y-108 lg:translate-y-90">
        PROJECTS
      </span>

      {/* HEADER */}
      <div className="w-[320px] sm:w-[543px] z-10">
        <h2 className="text-center text-zinc-900 text-2xl sm:text-4xl lg:text-5xl font-semibold font-['Orbitron'] mb-4">
          Our Products
        </h2>

        <p className="text-center text-neutral-400 text-sm sm:text-lg lg:text-xl font-light font-['Exo_2'] leading-7">
          We build intelligent systems across robotics, AI, and digital
          platforms.
        </p>
      </div>

      {/* PROJECT CARDS (DYNAMIC) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4">
        {projects.map((project, index) => (
          <Link key={index} href={`/projects/${project.slug}`}>
            <div className="group relative w-80 sm:w-[340px] md:w-[380px] aspect-3/4 rounded-[72px] overflow-hidden bg-black cursor-pointer">
              {/* VIDEO */}
              <video
                src={project.heroSection?.heroVideo}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* HOVER */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Image
                  src="/icons/hover-button.svg"
                  alt="Hover"
                  width={40}
                  height={40}
                  className="w-40 h-40"
                />
              </div>

              {/* TITLE OVERLAY */}
              <div className="absolute bottom-4 left-4 text-white font-['Exo_2']">
                <h3 className="text-lg font-bold">
                  {project.heroSection?.heroTitle}
                </h3>
              </div>
            </div>
          </Link>
        ))}

        <Link href="/neurogen">
  <div className="group relative w-80 sm:w-[340px] md:w-[380px] aspect-3/4 rounded-[72px] overflow-hidden bg-black cursor-pointer">
    
    <video
      src="/videos/neurogen.mp4"
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <Image
        src="/icons/hover-button.svg"
        alt="Hover"
        width={40}
        height={40}
        className="w-40 h-40"
      />
    </div>

    <div className="absolute bottom-4 left-4 text-white font-['Exo_2']">
      <h3 className="text-lg font-bold">
        NEUROGEN
      </h3>
    </div>

  </div>
</Link>

<Link href="/gbas">
  <div className="group relative w-80 sm:w-[340px] md:w-[380px] aspect-3/4 rounded-[72px] overflow-hidden bg-black cursor-pointer">
    
    <video
      src="/videos/gbas.mp4"
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <Image
        src="/icons/hover-button.svg"
        alt="Hover"
        width={40}
        height={40}
        className="w-40 h-40"
      />
    </div>

    <div className="absolute bottom-4 left-4 text-white font-['Exo_2']">
      <h3 className="text-lg font-bold">
        GBAS
      </h3>
    </div>

  </div>
</Link>

<Link href="/retrofitting">
  <div className="group relative w-80 sm:w-[340px] md:w-[380px] aspect-3/4 rounded-[72px] overflow-hidden bg-black cursor-pointer">
    
    <video
      src="/videos/retrofitting.mp4"
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <Image
        src="/icons/hover-button.svg"
        alt="Hover"
        width={40}
        height={40}
        className="w-40 h-40"
      />
    </div>

    <div className="absolute bottom-4 left-4 text-white font-['Exo_2']">
      <h3 className="text-lg font-bold">
        RETROFITTING
      </h3>
    </div>

  </div>
</Link>
      </div>
    </div>
  );
}
