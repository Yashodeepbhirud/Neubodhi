import Image from "next/image";

const DEFAULT_HEADING = "Data Collection & Leak Detection Platform";

export default function AlddsHeroSection({
  heading,
  headingLines,
  title,
  description,
  image = "/aldds/aldds-hero.png",
  imageAlt = "ALDDS platform hero visual",
}) {
  const eyebrow =
    heading ?? headingLines?.join(" ") ?? DEFAULT_HEADING;

  return (
    <section
      className="relative overflow-hidden min-h-0 sm:min-h-[520px] sm:max-h-[770px] w-full"
      style={{
        background:
          "linear-gradient(180deg, #F8F8FF 0%, #DFEBFF80 50%, #D3DAF5 100%)",
      }}
    >
      <div className="mx-auto max-w-8xl px-4 pb-0 pt-20 sm:px-6 sm:pb-12 sm:pt-20 md:px-10 md:pb-14 md:pt-4 lg:px-20 lg:pb-16 lg:pt-8">
        <div className="grid grid-cols-1 items-center gap-2 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div className="order-1 flex flex-col items-start text-left md:max-w-none">
            <p className="mt-0 font-['Orbitron'] text-lg font-medium leading-snug text-[#1b1b1b] sm:text-xl md:-mt-32 md:text-2xl lg:-mt-[300px] lg:text-[32px] lg:leading-tight">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-['Orbitron'] text-5xl font-bold leading-none text-transparent bg-gradient-to-r from-[#1B1B1B] to-[#3D8EFF] bg-clip-text sm:mt-4 sm:text-6xl md:text-7xl lg:text-8xl xl:text-[120px] 2xl:text-[150px]">
              {title}
            </h1>
            {description ? (
              <p className="mt-4 max-w-xl font-['Exo_2'] text-sm font-light leading-relaxed text-[#808080] sm:mt-5 sm:text-base sm:leading-[1.6] md:mt-6 md:text-lg lg:max-w-lg">
                {description}
              </p>
            ) : null}
          </div>

          <div className="order-2 relative mx-auto aspect-[16/10] w-full max-w-lg sm:max-w-2xl md:mx-0 md:max-w-none md:h-[650px] lg:h-[800px] xl:h-[900px]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-contain object-bottom md:object-right md:translate-y-10 md:-translate-x-45 md:scale-140"
              priority
              sizes="(max-width: 40px) 100vw, (max-width: 1024px) 50vw, 600px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
