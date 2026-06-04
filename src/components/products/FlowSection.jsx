import ProductSectionBadge from "@/components/products/ProductSectionBadge";

function formatStepNumber(number) {
  const raw = String(number ?? "").trim();
  if (/^\d+$/.test(raw)) {
    return String(Number.parseInt(raw, 10));
  }
  return raw;
}

export function FlowStepCard({
  number,
  title,
  description,
  layout = "vertical",
  className = "",
}) {
  const isHorizontal = layout === "horizontal";

  return (
    <div
      className={`relative z-10 flex ${
        isHorizontal
          ? "flex-row items-start gap-4 text-left"
          : "flex-col items-center text-center"
      } ${className}`.trim()}
    >
      <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#f8f8ff] ring-4 ring-[#1b1b1b] sm:size-14">
        <span className="font-display text-sm font-semibold leading-none text-[#1b1b1b] sm:text-base">
          {formatStepNumber(number)}
        </span>
      </div>

      <div className={isHorizontal ? "min-w-0 flex-1 pt-0.5" : "w-full"}>
        <p
          className={`font-display text-base font-semibold leading-snug text-[#f8f8ff] sm:text-lg ${
            isHorizontal ? "" : "mt-6"
          }`}
        >
          {title}
        </p>

        <p
          className={`mt-2 font-body text-xs font-light leading-[1.45] text-[#b7b7b7] sm:text-[13px] ${
            isHorizontal ? "" : "mx-auto max-w-[220px]"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/**
 * Dark “System Architecture / How it works” flow — Neurogen, GBAS, Retrofitting.
 *
 * @param {object} [data] — `{ badge|tag, title, description?, steps[] }`
 * @param {string} [tag] — pill label (alias: `badge`)
 * @param {string} title
 * @param {string} [description]
 * @param {{ number: string, title: string, description: string }[]} [steps]
 */
export default function FlowSection({
  data,
  tag,
  badge,
  title,
  description,
  steps: stepsProp = [],
  className = "",
}) {
  const resolvedTag = data?.badge ?? data?.tag ?? badge ?? tag ?? "Process Steps";
  const resolvedTitle = data?.title ?? title;
  const resolvedDescription = data?.description ?? description;
  const steps = data?.steps ?? stepsProp;

  if (!resolvedTitle || !steps.length) return null;

  const stepCount = steps.length;
  const lineInset = `${50 / stepCount}%`;
  const scrollableDesktop = stepCount > 5;
  const desktopMinWidth = scrollableDesktop
    ? `${Math.max(stepCount * 180, 1080)}px`
    : undefined;

  return (
    <section
      className={`w-full bg-[#1b1b1b] px-4 py-12 sm:px-6 sm:py-16 lg:px-20 lg:py-20 ${className}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-8xl flex-col items-center gap-8 sm:gap-11">
        <div className="flex w-full flex-col items-center gap-3 px-1 text-center sm:gap-4 sm:px-2">
          <ProductSectionBadge>{resolvedTag}</ProductSectionBadge>

          <h2 className="max-w-[900px] font-display text-[26px] font-semibold leading-[1.18] text-[#f8f8ff] sm:text-3xl lg:text-4xl">
            {resolvedTitle}
          </h2>

          {resolvedDescription ? (
            <p className="max-w-[760px] font-body text-base font-light leading-[1.5] text-[#b7b7b7] sm:text-[17px]">
              {resolvedDescription}
            </p>
          ) : null}
        </div>

        {/* Desktop / tablet — horizontal flow (Figma) */}
        <div
          className={`hidden w-full md:block ${scrollableDesktop ? "-mx-2 overflow-x-auto px-2 pb-2" : ""}`}
        >
          <div
            className="relative w-full"
            style={desktopMinWidth ? { minWidth: desktopMinWidth } : undefined}
          >
            <div
              className="pointer-events-none absolute top-7 h-0.5 bg-[#7e80d6]"
              style={{ left: lineInset, right: lineInset }}
              aria-hidden
            />
            <div
              className="grid w-full gap-6 sm:gap-8 lg:gap-10"
              style={{
                gridTemplateColumns: `repeat(${stepCount}, minmax(0, 1fr))`,
              }}
            >
              {steps.map((step, index) => (
                <FlowStepCard
                  key={`${step.number ?? index}-${step.title}`}
                  {...step}
                  number={step.number ?? String(index + 1)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile — vertical timeline */}
        <ol className="flex w-full flex-col gap-8 md:hidden">
          {steps.map((step, index) => (
            <li key={`${step.number}-${step.title}`} className="relative flex gap-4 sm:gap-5">
              {index < stepCount - 1 ? (
                <span
                  className="absolute left-6 top-12 -bottom-8 w-0.5 bg-[#7e80d6] sm:left-7 sm:top-14 sm:-bottom-10"
                  aria-hidden
                />
              ) : null}
              <FlowStepCard
                {...step}
                number={step.number ?? String(index + 1)}
                layout="horizontal"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
