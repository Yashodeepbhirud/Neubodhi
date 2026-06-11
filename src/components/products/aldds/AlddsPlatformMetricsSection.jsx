const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function AlddsPlatformMetricsSection({ items = [] }) {
  if (!items.length) return null;

  return (
    <section className="w-full bg-[#f8f8ff] pt-10 pb-10 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-[80px]">
      <div className={PAGE_SHELL}>
        {/* 2×2 on mobile/tablet; single row of 4 on lg+ */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex min-w-0 flex-col items-center justify-center gap-1 px-1 py-3 text-center sm:gap-2 sm:py-4"
            >
              <span className="w-full font-body text-[clamp(1.125rem,4.5vw,1.75rem)] font-semibold leading-tight text-zinc-900 sm:text-3xl lg:text-4xl">
                {item.value}
              </span>
              <span className="w-full font-body text-xs font-normal leading-snug text-neutral-400 sm:text-sm lg:text-base">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
