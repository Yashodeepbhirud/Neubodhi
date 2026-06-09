import Image from "next/image";
import ConnectCtaButton from "@/components/ui/ConnectCtaButton";

export default function CtaSection({
  title = "Put NeuroGen On Your Genset",
  description = "Predictive maintenance, anomaly detection, and remaining-useful-life intelligence — reducing unplanned downtime from day one.",
  backgroundImage = "/images/neurogen/cta-background.svg",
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
            <h3 className="font-body text-2xl font-normal sm:text-[32px] break-words">
              {title}
            </h3>
            <p className="mt-4 font-body text-base font-light leading-[1.5] break-words">
              {description}
            </p>
          </div>

          <ConnectCtaButton href={buttonHref} label={buttonLabel} align="end" />
        </div>
      </div>
    </section>
  );
}
