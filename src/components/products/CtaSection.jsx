import OptimizedImage from "@/components/ui/OptimizedImage";
import ConnectCtaButton from "@/components/ui/ConnectCtaButton";

export default function CtaSection({
  backgroundImage = "/images/neurogen/cta-background.svg",
  title = "Put NeuroGen On Your Genset",
  description = "Predictive maintenance, anomaly detection, and remaining-useful-life intelligence — reducing unplanned downtime from day one.",
  buttonText = "Connect Now",
  buttonLink = "/contact",
}) {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-20">
      <div className="relative mx-auto h-72 sm:h-[470px] max-w-8xl overflow-hidden rounded-[32px] sm:rounded-[72px]">
        <OptimizedImage
          src={backgroundImage}
          alt=""
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
        />
        <div className="absolute inset-y-0 right-0 w-full bg-gradient-to-r from-transparent via-[rgba(27,27,27,0.5)] to-[#1b1b1b] sm:w-[56%] lg:w-[720px]" />

        <div className="absolute right-6 top-1/2 z-10 flex w-[270px] sm:w-full max-w-[484px] -translate-y-30 sm:-translate-y-1/2 flex-col items-end gap-4 sm:gap-8 sm:right-16">
          <div className="text-right text-[#f8f8ff]">
            <h3 className="font-body text-xl font-medium sm:font-normal sm:text-[32px] text-slate-50">
              {title}
            </h3>
            <p className="mt-2 sm:mt-4 font-body text-sm sm:text-base font-light leading-[1.5]">
              {description}
            </p>
          </div>

          <ConnectCtaButton href={buttonLink} label={buttonText} align="end" />
        </div>
      </div>
    </section>
  );
}
