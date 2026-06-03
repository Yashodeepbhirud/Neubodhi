import Image from "next/image";
import Link from "next/link";

export default function ProjectCTA({
  data,
  mutedDescription = false,
  size = "default",
}) {
  if (!data || !data.title) return null;

  const isLarge = size === "large";

  return (
    <section
      className={`w-full px-4 sm:px-6 py-10 sm:py-16 bg-[#F7F8FC] ${isLarge ? "lg:px-20" : ""}`}
    >
      <div
        className={`max-w-8xl mx-auto ${isLarge ? "" : "sm:px-6 lg:px-20"}`}
      >
        <div
          className={`relative rounded-[72px] overflow-visible ${isLarge ? "h-80 sm:h-[480px]" : "h-72 sm:h-[420px]"}`}
        >
          {/* Background */}
          <Image
            src={data.backgroundImage}
            alt="Background"
            fill
            className="object-cover rounded-[72px]"
            priority
          />

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-black/70 rounded-[72px]" />
          {data.gradientimage && (
            <div className="absolute right-0 top-0 h-full w-auto z-10">
              <Image
                src={data.gradientimage}
                alt=""
                width={400}
                height={isLarge ? 480 : 420}
                className="h-full w-auto object-contain"
              />
            </div>
          )}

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
            <h3 className="text-xl sm:text-3xl lg:text-4xl font-medium font-['Exo_2'] mb-4">
              {data.title}
            </h3>

            <p
              className={`mb-6 text-sm font-light leading-relaxed font-['Exo_2'] sm:text-base ${mutedDescription ? "text-white/70" : ""}`}
            >
              {data.description}
            </p>

            <div className="flex justify-center sm:justify-end">
              <Link href={data.buttonLink}>
                <button
                  className={`group relative flex items-center justify-center gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] px-6 py-4 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] transition-all duration-300 hover:bg-gray-900 ${mutedDescription ? "" : "text-zinc-300"}`}
                >
                  <span
                    className={`pr-6 text-xl transition-all duration-300 group-hover:-translate-x-3 group-hover:opacity-0 ${mutedDescription ? "text-zinc-300/70" : ""}`}
                  >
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
