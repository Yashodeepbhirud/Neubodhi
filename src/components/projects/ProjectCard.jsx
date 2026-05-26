import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <>
      <Link href={`/projects/${project.slug}`}>
        <div className="group relative w-80 sm:w-[340px] md:w-[380px] aspect-3/4 rounded-[72px] sm:rounded-[40px] overflow-hidden bg-black cursor-pointer gap-9">

          <video
            src={project.video}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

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
          {project.title}
        </div>

        <div className="self-stretch text-center justify-start text-neutral-400 text-base font-light font-['Exo_2']">
          {project.description}
        </div>
      </div>

      <Link href={`/projects/${project.slug}`}>
        <button className="group relative flex items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
          <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
            Learn More
          </span>

          <span className="text-xl absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
            ➜
          </span>
        </button>
      </Link>
    </>
  );
}