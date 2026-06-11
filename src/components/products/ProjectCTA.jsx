import OptimizedImage from "@/components/ui/OptimizedImage";
import ConnectCtaButton from "@/components/ui/ConnectCtaButton";
import { cn } from "@/lib/utils";

export default function ProjectCTA({ data, size = "large", className }) {
  if (!data?.title) return null;

  const isLarge = size === "medium";
  const hasForeground =
    data.layout === "foreground" && Boolean(data.foregroundImage);

  const heightClass = isLarge
    ? "min-h-[480px] sm:min-h-[520px] lg:min-h-[600px]"
    : "min-h-[360px] sm:min-h-[360px] lg:min-h-[420px]";

  const buttonText = data.buttonText ?? "Connect Now";
  const buttonLink = data.buttonLink ?? "/contact";

  return (
   <section
      className={cn(
        "w-full bg-[#F7F8FC] px-4 pt-20 pb-10 sm:px-6 sm:pt-30 sm:pb-14 lg:px-20 lg:pt-22 lg:pb-10",
        className,
      )}
    >
      <div className="mx-auto max-w-8xl">
        <div className={hasForeground ? "relative" : "relative"}>
          <div
            className={`relative overflow-hidden rounded-[40px] sm:rounded-[48px] lg:rounded-[72px] ${heightClass}`}
          >
            <OptimizedImage
              src={data.backgroundImage}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />

            {/* Darken only the right side so the left bg stays clean (no “card” on the left) */}
            <div
              className="absolute inset-y-0 right-0 w-[72%] bg-gradient-to-l from-[#1b1b1b]/95 via-[#1b1b1b]/50 to-transparent sm:w-[68%] lg:max-w-[820px]"
              aria-hidden
            />

            {data.gradientimage ? (
              <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-[55%] max-w-md opacity-80">
                <OptimizedImage
                  src={data.gradientimage}
                  alt=""
                  fill
                  className="object-cover object-right"
                  sizes="200px"
                />
              </div>
            ) : null}

            <div className="relative z-10 flex h-full min-h-[inherit] flex-col items-end justify-end px-5 pb-8 sm:items-stretch sm:justify-center sm:px-10 sm:py-10 lg:px-14">
              <div className="max-w-[17.5rem] text-right sm:ml-auto sm:w-full sm:max-w-[560px] lg:max-w-[580px]">
                <h3 className="font-body text-2xl font-semibold leading-snug text-white sm:text-2xl lg:text-[32px] lg:font-medium lg:whitespace-nowrap">
                  {data.title}
                </h3>

                {data.description ? (
                  <p className="mt-3 font-body text-sm font-light leading-[1.5] text-[#f8f8ff] sm:mt-4 sm:text-base">
                    {data.description}
                  </p>
                ) : null}

                <div className="mt-5 flex justify-end sm:mt-6">
                  <ConnectCtaButton
                    href={buttonLink}
                    label={buttonText}
                    align="end"
                    className="!mx-0 w-auto"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* 
          {hasForeground ? (
            <div className="pointer-events-none absolute bottom-0 left-0 z-20 hidden sm:block sm:-bottom-12 sm:left-6 lg:-bottom-16 lg:left-10">
              <OptimizedImage
                src={data.foregroundImage}
                alt=""
                width={620}
                height={360}
                sizes="(max-width: 1024px) 72vw, 620px"
                className="h-auto w-[min(72vw,620px)] max-w-none object-contain object-left-bottom"
              />
            </div>
          ) : null} */}
        </div>
      </div>
    </section>
  );
}
