import { ApproachCardGrid } from "@/components/products/ApproachCard";
import ProductSectionBadge from "@/components/products/ProductSectionBadge";

/** Same horizontal measure as Navbar inner content. */
const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

function FuelChartRow({ label, value, valueClassName = "", children }) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-5">
      <div className="flex items-center justify-between gap-3 md:hidden">
        <span className="font-body text-sm font-normal text-zinc-600">{label}</span>
        <span
          className={`shrink-0 font-body text-sm font-semibold tabular-nums ${valueClassName}`}
        >
          {value}
        </span>
      </div>

      <span className="hidden w-[8.75rem] shrink-0 font-body text-sm font-normal text-zinc-600 md:block">
        {label}
      </span>

      <div className="h-8 w-full min-w-0 md:flex-1">{children}</div>

      <span
        className={`hidden w-12 shrink-0 text-right font-body text-sm font-semibold tabular-nums md:block ${valueClassName}`}
      >
        {value}
      </span>
    </div>
  );
}

export default function RetrofittingOutcomesSection({
  badge,
  title,
  description,
  outcomes = [],
  fuelChart,
}) {
  return (
    <section className="w-full bg-[#1b1b1b] py-12 sm:py-16 lg:py-20">
      <div className={`${PAGE_SHELL} flex flex-col items-center gap-6 sm:gap-8`}>
        <ProductSectionBadge>{badge}</ProductSectionBadge>

        <div className="flex w-full flex-col items-center gap-3 text-center sm:gap-4">
          <h2 className="w-full font-display text-[24px] font-semibold leading-[1.2] text-[#f8f8ff] sm:text-[34px]">
            {title}
          </h2>

          <p className=" max-w-[980px] px-1 font-body text-[15px] font-light leading-[1.52] text-[#969696] sm:px-0 sm:text-base sm:text-lg">
            {description}
          </p>
        </div>

        <ApproachCardGrid items={outcomes} columns={4} variant="filled" />

        {fuelChart ? (
          <div className="flex w-full flex-col gap-5 rounded-[20px] border border-neutral-200 bg-surface px-4 py-6 sm:gap-6 sm:rounded-[28px] sm:px-9 sm:py-8">
            <p className="text-left font-body text-[15px] font-medium leading-snug text-zinc-900 sm:text-base">
              {fuelChart.title}
            </p>

            <div className="flex flex-col gap-5 sm:gap-7">
              <FuelChartRow
                label={fuelChart.conventionalLabel}
                value={fuelChart.conventionalValue}
                valueClassName="text-zinc-500"
              >
                <div
                  className="h-full w-full rounded-full bg-zinc-400"
                  role="img"
                  aria-label={`${fuelChart.conventionalLabel} ${fuelChart.conventionalValue}`}
                />
              </FuelChartRow>

              <FuelChartRow
                label={fuelChart.electricLabel}
                value={fuelChart.electricValue}
                valueClassName="text-indigo-700"
              >
                <div
                  className="relative h-full w-full overflow-hidden rounded-full bg-neutral-200"
                  role="img"
                  aria-label={`${fuelChart.electricLabel} ${fuelChart.electricValue}`}
                >
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-indigo-700"
                    style={{ width: fuelChart.electricBarWidth ?? "20%" }}
                  />
                </div>
              </FuelChartRow>
            </div>

            <p className="text-left font-body text-xs font-light leading-relaxed text-zinc-500 sm:text-sm">
              {fuelChart.footnote}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
