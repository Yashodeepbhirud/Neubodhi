const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function RetrofittingMonitoringSection({
  title,
  description,
  features = [],
}) {
  return (
    <section className="w-full bg-[#f8f8ff] py-10 sm:py-16 lg:py-20">
      <div className={`${PAGE_SHELL} flex flex-col items-center gap-6 sm:gap-9`}>
        <div className="flex w-full flex-col items-center gap-3 text-center sm:gap-4">
          <h2 className="w-full font-display text-[26px] font-semibold leading-[1.15] text-[#1b1b1b] sm:text-4xl lg:text-[56px] lg:leading-[1.15]">
            {title}
          </h2>
          <p className="w-full px-1 font-body text-[15px] font-light leading-[1.6] text-[#808080] sm:px-0 sm:text-base sm:text-lg sm:leading-[27px]">
            {description}
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-2 rounded-2xl border border-[#e3e3e3] bg-surface px-4 py-5 sm:px-[28px] sm:py-[22px]"
            >
              <div className="h-1 w-7 rounded-sm bg-[#1b1b1b]" />
              <p className="font-body text-base font-semibold leading-[1.2] text-[#1b1b1b]">
                {feature.title}
              </p>
              <p className="font-body text-xs font-light leading-[1.4] text-[#808080]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
