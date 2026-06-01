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
    <section className="w-full pt-10 lg:pt-14 pb-10 lg:pb-16">
      <div
        className={`relative w-[92%] sm:w-[94%] lg:w-[92%] mx-auto h-[414px] sm:min-h-[500px] lg:min-h-[420px] overflow-hidden rounded-[72px] px-[17px] py-[19px] sm:px-10 sm:py-12 flex items-center justify-center text-center`}
        style={{
          backgroundImage: background ? `url(${background})` : "none",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className={`absolute inset-0 ${overlay}`} />

        <div className="relative z-10 flex flex-col items-center">
          <h1 className="mb-4 text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F8F8FF] font-['Orbitron']">
            {title}
          </h1>

          <p className="mb-8 max-w-3xl text-[16px] sm:text-lg leading-7 text-[#F8F8FF] font-light font-['Exo_2']">
            {subtitle}
          </p>

          <Link href={buttonLink}>
            <button className="group relative flex w-fit items-center justify-center rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] px-6 py-4 text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] transition-all duration-300 hover:bg-[#1B1B1B]">
              <span className="pr-6 text-xl transition-all duration-300 group-hover:-translate-x-3 group-hover:opacity-0">
                {buttonText}
              </span>

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xl transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                ➜
              </span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
