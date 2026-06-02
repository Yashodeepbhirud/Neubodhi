import Image from "next/image";
import Link from "next/link";

export default function ProjectCTA({ data, mutedDescription = false }) {
  if (!data || !data.title) return null;

  return (
    <section className="w-full px-4 sm:px-6 py-10 sm:py-16 bg-[#F7F8FC]">
      <div className="max-w-8xl mx-auto sm:px-6 lg:px-20">
        <div className="relative h-72 sm:h-[420px] rounded-[72px] overflow-visible">
          {/* Background */}
          <Image
            src={data.backgroundImage}
            alt="Background"
            fill
            className="object-cover rounded-[72px]"
            priority
          />

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-black/70 rounded-[72px]" />

          {data.foregroundImage && (
            <div className="hidden sm:block absolute bottom-[-60px] z-10">
              <Image
                src={data.foregroundImage}
                alt={data.title}
                width={620}
                height={360}
                className="object-contain"
                priority
              />
            </div>
          )}

          {/* Content */}
          <div className="absolute right-6 sm:right-16 top-1/2 -translate-y-1/2 max-w-md text-white z-20 text-center sm:text-right">
            <h3 className="text-xl sm:text-3xl lg:text-4xl font-medium text-right font-['Exo_2'] mb-4">
              {data.title}
            </h3>

            <p className="text-sm sm:text-base text-right font-light font-['Exo_2'] mb-6 leading-relaxed">
              {data.description}
            </p>

            <div className="flex justify-end sm:justify-end items-end">
              <Link href={data.buttonLink}>
                <button className="group relative flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-[#1B1B1B ] transition-all duration-300">
                  <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
                    {data.buttonText}
                  </span>

                  <span
                    className={`absolute right-4 top-1/2 -translate-y-1/2 text-xl transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2 ${mutedDescription ? "text-zinc-300/70" : ""}`}
                  >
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
