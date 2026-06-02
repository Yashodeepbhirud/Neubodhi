import Link from "next/link";

export default function ServiceBanner({
  title,
  subtitle,
  buttonText,
  buttonLink,
  background,
  overlay = "bg-black/35",
  height = "lg:min-h-[420px]",
}) {
  return (
    <section className="w-full py-10 lg:py-14">
      <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-20">
        <div
          className={`relative min-h-[300px] sm:min-h-[340px] ${height} overflow-hidden rounded-[28px] sm:rounded-[40px] lg:rounded-[72px] px-4 py-6 sm:px-8 sm:py-10 lg:px-10 lg:py-12 flex items-center justify-center text-center`}
          style={{
            backgroundImage: background ? `url(${background})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className={`absolute inset-0 ${overlay}`} />

          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
            <h1 className="mb-3 text-2xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#F8F8FF] font-['Orbitron'] text-balance">
              {title}
            </h1>

            <p className="mb-6 max-w-3xl text-sm sm:text-base leading-relaxed text-[#F8F8FF] font-light font-['Exo_2']">
              {subtitle}
            </p>

            {buttonText && buttonLink ? (
              <Link
                href={buttonLink}
                className="group relative inline-flex min-h-11 w-fit items-center justify-center rounded-xl border border-[#D9D9D9] bg-[#1B1B1B] px-5 py-3 text-zinc-200 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] transition-all duration-300 hover:bg-[#1B1B1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span className="pr-6 text-base sm:text-lg transition-all duration-300 group-hover:-translate-x-3 group-hover:opacity-0">
                  {buttonText}
                </span>

                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-base sm:text-lg transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                  ➜
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
