import OptimizedImage from "@/components/ui/OptimizedImage";
import ProductGradientHeading from "@/components/products/ProductGradientHeading";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

function HighlightPill({ label }) {
  return (
    <div className="flex items-center gap-4 rounded-full bg-white/95 px-7 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-md">
      <div
        className="h-10 w-10 shrink-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #D9B8FF 0%, #A855F7 55%, #7C3AED 100%)",
          boxShadow: "0 0 25px rgba(168,85,247,0.45)",
        }}
        aria-hidden
      />
      <div className="whitespace-nowrap font-body text-[15px] font-medium text-[#1B1B1B]">
        {label}
      </div>
    </div>
  );
}

export default function SecurewatchChatbotSection({
  eyebrow,
  title,
  highlights = [],
  image = "/images/securewatch/chatbot.png",
  imageAlt = "SAI chatbot preview",
}) {
  const leftHighlights = [highlights[0], highlights[2], highlights[4]].filter(
    Boolean,
  );
  const rightHighlights = [highlights[1], highlights[3], highlights[5]].filter(
    Boolean,
  );

  return (
    <section className="relative overflow-hidden bg-[#1B1B1B] pt-10 pb-0 text-white sm:pt-14">
      <div className={`${PAGE_SHELL} flex flex-col`}>
        <ProductGradientHeading
          eyebrow={eyebrow}
          title={title}
          shellClassName=""
          className="shrink-0 text-center"
          eyebrowClassName="font-display text-lg text-[#969696] sm:text-2xl"
          titleClassName="mt-1 font-display text-[clamp(3rem,14vw,10rem)] font-semibold leading-none tracking-[-0.02em] bg-[linear-gradient(90deg,#A07DBE_0%,#C07EBE_100%)] bg-clip-text text-transparent sm:mt-2"
        />

        <div className="relative mx-auto -mt-3 flex w-full max-w-5xl items-end justify-center sm:-mt-5 lg:-mt-8">
          <div className="pointer-events-none absolute left-0 top-0 hidden h-full w-[260px] lg:block">
            {leftHighlights.map((label, index) => (
              <div
                key={label}
                className={`absolute ${
                  index === 0
                    ? "-left-50 top-[-10%]"
                    : index === 1
                      ? "-left-40 top-[38%]"
                      : "-left-28 bottom-[7%]"
                }`}
              >
                <HighlightPill label={label} />
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[260px] lg:block">
            {rightHighlights.map((label, index) => (
              <div
                key={label}
                className={`absolute ${
                  index === 0
                    ? "left-44 top-[-18%]"
                    : index === 1
                      ? "left-70 top-[38%]"
                      : "left-52 bottom-[7%]"
                }`}
              >
                <HighlightPill label={label} />
              </div>
            ))}
          </div>

          <div className="relative z-10 w-full max-w-[90vw] sm:max-w-[700px] lg:max-w-[980px]">
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 top-1/4 rounded-[32px] bg-[#A855F7]/10 blur-3xl sm:rounded-[42px]"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-t-[24px] sm:rounded-t-[34px]">
              <div className="absolute inset-0 rounded-t-[24px] ring-1 ring-white/10 sm:rounded-t-[34px]" />
              <OptimizedImage
                src={image}
                alt={imageAlt}
                width={1400}
                height={900}
                sizes="(max-width: 1024px) 100vw, 1400px"
                className="relative z-10 block h-auto w-full select-none object-bottom object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
