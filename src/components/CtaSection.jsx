import Image from "next/image";
import Link from "next/link";

export default function CtaSection({
  title = "Put NeuroGen On Your Genset",
  description = "Predictive maintenance, anomaly detection, and remaining-useful-life intelligence — reducing unplanned downtime from day one.",
  backgroundImage = "/images/neurogen/Rectangle 43.svg",
  buttonLabel = "Connect Now",
  buttonHref = "/contact",
}) {
  return (
    <section className="w-full px-5 sm:px-10 lg:px-[80px]">
      <div className="relative w-full h-96 sm:h-[470px] overflow-hidden rounded-[32px] sm:rounded-[72px] mx-auto">
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="object-cover"
          priority={false}
        />
        <div className="absolute inset-y-0 right-0 w-full bg-gradient-to-r from-transparent via-[rgba(27,27,27,0.5)] to-[#1b1b1b] sm:w-[56%] lg:w-[720px]" />

        <div className="absolute right-0 sm:right-16 top-1/2 z-10 flex w-full max-w-[484px] -translate-y-1/2 flex-col items-end gap-8 px-5 sm:px-0">
          <div className="text-right text-[#f8f8ff] w-full break-words">
            <h3 className="font-['Exo_2'] text-2xl font-normal sm:text-[32px] break-words">
              {title}
            </h3>
            <p className="mt-4 font-['Exo_2'] text-base font-light leading-[1.5] break-words">
              {description}
            </p>
          </div>

          <Link href={buttonHref}>
            <button className="w-full sm:w-auto group relative flex items-center justify-center gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] px-6 py-4 text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] transition-all duration-300 hover:bg-gray-900">
              <span className="pr-6 text-xl transition-all duration-300 group-hover:-translate-x-3 group-hover:opacity-0 whitespace-normal lg:whitespace-nowrap">
                {buttonLabel}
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
