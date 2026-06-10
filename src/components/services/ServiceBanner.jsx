import ConnectCtaButton from "@/components/ui/ConnectCtaButton";
import { assetUrl } from "@/lib/assets";

export default function ServiceBanner({
  title,
  subtitle,
  buttonText,
  buttonLink,
  background,
  overlay = "bg-black/35",
  height = "lg:min-h-[460px]",
}) {
  return (
    <section className="w-full py-10 lg:py-14">
      <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-20">
        <div
          className={`relative min-h-[340px] sm:min-h-[380px] ${height} overflow-hidden rounded-[28px] sm:rounded-[40px] lg:rounded-[72px] px-4 py-6 sm:px-8 sm:py-10 lg:px-10 lg:py-12 flex items-center justify-center text-center`}
          style={{
            backgroundImage: background ? `url(${assetUrl(background)})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className={`absolute inset-0 ${overlay}`} />

          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
            <h1 className="mb-3 text-2xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#F8F8FF] font-display text-balance">
              {title}
            </h1>

            <p className="mb-6 max-w-3xl text-sm sm:text-base leading-relaxed text-[#F8F8FF] font-light font-body">
              {subtitle}
            </p>

            {buttonText && buttonLink ? (
              <ConnectCtaButton href={buttonLink} label={buttonText} />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
