import Image from "next/image";
import Link from "next/link";

export default function CtaSection({
  backgroundImage = "/images/neurogen/rectangle43.svg",
  title = "Put NeuroGen On Your Genset",
  description = "Predictive maintenance, anomaly detection, and remaining-useful-life intelligence — reducing unplanned downtime from day one.",
  buttonText = "Connect Now",
  buttonLink = "/contact",
}) {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-20">
      <div className="relative mx-auto h-72 sm:h-[470px] max-w-8xl overflow-hidden rounded-[32px] sm:rounded-[72px]">
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="object-cover"
          priority={false}
        />
        <div className="absolute inset-y-0 right-0 w-full bg-gradient-to-r from-transparent via-[rgba(27,27,27,0.5)] to-[#1b1b1b] sm:w-[56%] lg:w-[720px]" />

        <div className="absolute right-6 top-1/2 z-10 flex w-[270px] sm:w-full max-w-[484px] -translate-y-30 sm:-translate-y-1/2 flex-col items-end gap-4 sm:gap-8 sm:right-16">
          <div className="text-right text-[#f8f8ff]">
            <h3 className="font-['Exo_2'] text-xl font-medium sm:font-normal sm:text-[32px] text-slate-50">
              {title}
            </h3>
            <p className="mt-2 sm:mt-4 font-['Exo_2'] text-sm sm:text-base font-light leading-[1.5]">
              {description}
            </p>
          </div>

          <Link href={buttonLink}>
                <button className="group relative flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
                  <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
                    {buttonText}
                  </span>

                  <span className="text-xl absolute right-4 top-1/2 -translate-y-1/2 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                    ➜
                  </span>
                </button>
              </Link>
        </div>
      </div>
    </section>
  );
}
