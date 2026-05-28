import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/index";

export default function ProjectsPage() {
  // Display only first 4 projects in 2x2 grid
  const displayedProjects = projects.slice(0, 4);

  const filterTabs = ["Inventory", "Vessels", "Industrial", "Digital"];

  return (
    <div className="w-full relative flex flex-col justify-start items-center gap-10 pt-9 pb-14 bg-[url(/images/Grids.png)] bg-cover bg-center bg-no-repeat">
      {/* BACKGROUND TEXT */}
      <span className="hidden sm:block absolute inset-0 opacity-80 -z-10 w-[150px] sm:w-[1200px] lg:w-[1583px] h-40 sm:h-60 lg:h-80 text-center text-[100px] sm:text-[220px] lg:text-[350px] font-semibold font-['Orbitron'] leading-[0.25] tracking-[12px] sm:tracking-[24px] lg:tracking-[48.5px] text-[#F8F8FF] select-none translate-y-108 lg:translate-y-90">
        PROJECTS
      </span>

      {/* HEADER */}
      <div className="w-[320px] sm:w-[543px] z-10">
        <h2 className="text-center text-zinc-900 text-2xl sm:text-4xl lg:text-5xl font-semibold font-['Orbitron'] mb-4">
          Our Projects
        </h2>

        <p className="text-center text-neutral-400 text-sm sm:text-lg lg:text-xl font-light font-['Exo_2'] leading-7">
          We build intelligent systems across robotics, AI, and digital
          platforms.
        </p>
      </div>

      {/* FILTER TABS */}
      {/* <div className="flex flex-wrap gap-3 justify-center z-10 mb-4">
        {filterTabs.map((tab, index) => (
          <button
            key={index}
            className={`px-4 py-2 rounded-lg font-['Exo_2'] text-sm font-medium transition-all duration-300 ${
              index === 0
                ? "bg-zinc-900 text-white"
                : "bg-transparent text-neutral-400 border border-neutral-300 hover:border-zinc-900"
            }`}
          >
            {tab === "Inventory" && <span>⬚</span>} {tab}
          </button>
        ))}
      </div> */}

      {/* PROJECT CARDS - 2x2 GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-20 gap-x-20 lg:gap-x-36 xl:gap-x-84 max-w-5xl xl:max-w-6xl mx-auto px-6">
        {displayedProjects.map((project, index) => (
          <div key={index} className="flex flex-col items-center">
            <Link href={`/projects/${project.slug}`}>
              <div className="group relative w-96 sm:w-[420px] md:w-[480px] lg:w-[500px] aspect-3/4 rounded-[72px] sm:rounded-[70px] overflow-hidden bg-black cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* MEDIA - VIDEO OR IMAGE */}
                {project.heroSection.heroVideo ? (
                  <video
                    src={project.heroSection.heroVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={project.heroSection.heroImage}
                    alt={project.heroSection.title}
                    fill
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                {/* HOVER BUTTON */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Image
                    src="/icons/hover-button.svg"
                    alt="Hover"
                    width={60}
                    height={60}
                    className="w-16 h-16"
                  />
                </div>
              </div>
            </Link>

            {/* PROJECT INFO - BELOW CARD */}
            <div className="mt-4 text-center w-full">
              <h3 className="text-lg sm:text-xl font-bold text-zinc-900 font-['Orbitron'] uppercase">
                {project.heroSection.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 font-light font-['Exo_2'] mt-2 leading-5">
                {project.heroSection.description.substring(0, 80)}...
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
