import OptimizedImage from "@/components/ui/OptimizedImage";
import ProductSectionBadge from "@/components/products/ProductSectionBadge";
import SectionHeadingDivider, {
  SECTION_HEADING_STACK_CLASS,
} from "@/components/products/SectionHeadingDivider";

const ASSET_PREFIX = "/images/digital-twin";

export function WhatIsSection({ description, shellClassName }) {
  return (
    <section className="w-full pt-12 sm:pt-16 lg:pt-20">
      <div className={`${shellClassName} flex w-full flex-col items-center`}>
        <div className={SECTION_HEADING_STACK_CLASS}>
          <h2 className="w-full text-center font-display text-3xl font-normal text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
            What is a <span className="font-semibold">DIGITAL TWIN</span>?
          </h2>
          <SectionHeadingDivider />
        </div>
        <p className="mt-6 w-full text-center font-body text-base font-light leading-8 tracking-wide text-[#808080] sm:text-lg lg:text-xl lg:leading-10">
          {description}
        </p>
      </div>
    </section>
  );
}

export function DigitalTwinCapabilityCard({ item }) {
  return (
    <article className="flex w-full min-w-0 flex-col items-center gap-4">
      <header className="inline-flex max-w-full items-center justify-center gap-3">
        <div className="flex size-6 shrink-0 items-center justify-center">
          <OptimizedImage
            src={`${ASSET_PREFIX}/${item.icon}.svg`}
            alt=""
            width={24}
            height={24}
            className="size-6 object-contain"
            aria-hidden
          />
        </div>
        <h3 className="text-center font-body text-lg font-medium leading-snug text-[#1b1b1b] sm:text-xl">
          {item.title}
        </h3>
      </header>
      <p className="max-w-xl text-center font-body text-base font-light text-[#808080] sm:text-lg lg:text-xl lg:leading-8">
        {item.description}
      </p>
    </article>
  );
}

export function CoreCapabilitiesSection({ title, items, shellClassName }) {
  const rows = Array.from({ length: Math.ceil(items.length / 2) }, (_, index) => ({
    left: items[index * 2],
    right: items[index * 2 + 1],
  }));

  return (
    <section className="w-full pt-10 sm:pt-14 lg:pt-[60px]">
      <div className={`${shellClassName} w-full`}>
        <div className="flex justify-center">
          <ProductSectionBadge>{title}</ProductSectionBadge>
        </div>

        <div className="mt-10 flex w-full flex-col gap-y-10 pb-12 sm:mt-16 sm:gap-y-16 sm:pb-20 lg:gap-y-20">
          {rows.map((row, index) => (
            <div
              key={index}
              className="grid w-full grid-cols-1 items-start gap-y-10 sm:gap-y-16 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-32 [&>article]:min-w-0"
            >
              {row.left ? <DigitalTwinCapabilityCard item={row.left} /> : null}
              {row.right ? (
                <DigitalTwinCapabilityCard item={row.right} />
              ) : (
                <div className="hidden lg:block" aria-hidden />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DigitalTwinModuleCard({ item }) {
  return (
    <article className="flex w-full max-w-[520px] flex-col items-center gap-6">
      <header className="flex flex-col items-center gap-4">
        <OptimizedImage
          src={`${ASSET_PREFIX}/${item.icon}.svg`}
          alt=""
          width={72}
          height={72}
          className="size-14 object-contain sm:size-[72px]"
        />
        <h3 className="text-center font-body text-xl font-normal text-[#1b1b1b] sm:text-2xl">
          {item.title}
        </h3>
      </header>
      <p className="text-center font-body text-base font-light text-[#808080] sm:text-lg">
        {item.description}
      </p>
    </article>
  );
}

export function CoreSystemModulesSection({ items, shellClassName }) {
  const moduleRows = [
    { left: items[0], right: items[1] },
    { left: items[2], right: items[3] },
  ];

  return (
    <>
      <section className="w-full pt-16 sm:pt-20">
        <div className={`${shellClassName} flex w-full flex-col items-center`}>
          <h2 className="text-center font-display text-3xl font-normal leading-tight text-[#1b1b1b] sm:text-4xl md:text-5xl lg:text-7xl lg:leading-[100.80px]">
            CORE SYSTEM MODULES
          </h2>
          <OptimizedImage
            src={`${ASSET_PREFIX}/dotted-line-icon.svg`}
            alt=""
            width={1000}
            height={42}
            className="mt-2 h-auto w-full max-w-[1000px]"
            aria-hidden
          />

          <div className="mt-10 w-full sm:mt-16 lg:mt-20">
            <OptimizedImage
              src={`${ASSET_PREFIX}/digital-twin-view.png`}
              alt="JNPA Digital Twin 3D port view on laptop"
              width={1000}
              height={634}
              className="mx-auto h-auto w-full max-w-[1000px]"
            />
          </div>
        </div>
      </section>

      <section className="w-full pb-16 pt-12 sm:pb-24 lg:pb-32 lg:pt-16">
        <div className={`${shellClassName} w-full`}>
          <div className="flex w-full flex-col gap-y-12 sm:gap-y-16 lg:gap-y-24">
            {moduleRows.map((row, index) => (
              <div
                key={index}
                className="grid w-full grid-cols-1 gap-y-12 sm:gap-y-16 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-0 xl:gap-x-28"
              >
                <div className="flex justify-center px-2 lg:px-6">
                  <DigitalTwinModuleCard item={row.left} />
                </div>
                <div className="flex justify-center px-2 lg:px-6">
                  <DigitalTwinModuleCard item={row.right} />
                </div>
              </div>
            ))}
          </div>

          {items[4] ? (
            <div className="mt-12 flex justify-center px-2 sm:mt-16 lg:mt-24">
              <DigitalTwinModuleCard item={items[4]} />
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}

export function TrackingTechSection({ highlight, shellClassName }) {
  return (
    <section className="w-full -mt-8 pb-12 sm:-mt-12 sm:pb-20 lg:-mt-16 lg:pb-20">
      <div className={`${shellClassName} w-full`}>
        <div className="relative h-[280px] w-full overflow-hidden rounded-3xl sm:h-[360px] sm:rounded-[48px] md:h-[460px] lg:h-[560px]">
          <OptimizedImage
            src={highlight.backgroundImage}
            alt=""
            fill
            sizes="(max-width: 1480px) 100vw, 1480px"
            className="object-cover object-[center_35%]"
          />

          <div
            className="absolute inset-0 z-10 bg-gradient-to-r from-black/70 via-black/35 to-transparent"
            aria-hidden
          />

          <div className="relative z-20 flex h-full w-full items-center justify-start px-6 sm:px-12 lg:px-16">
            <div className="flex w-full max-w-md flex-col items-center gap-4 sm:max-w-lg lg:max-w-[480px]">
              <ProductSectionBadge>{highlight.tag}</ProductSectionBadge>

              <div className="flex w-full flex-col items-center gap-3 sm:gap-4">
                <h3 className="w-full text-center font-body text-2xl font-normal text-slate-50 sm:text-3xl lg:text-4xl">
                  {highlight.title}
                </h3>
                <p className="w-full max-w-md text-center font-body text-sm font-light text-slate-50/70 sm:text-base lg:text-lg lg:leading-7">
                  {highlight.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechStackItem({ item }) {
  return (
    <>
      <h4 className="mb-2 font-body text-xl font-medium leading-tight text-[#1b1b1b] sm:mb-3 lg:text-[32px]">
        {item.title || item.icon}
      </h4>
      <p className="font-body text-base leading-7 text-[#808080] sm:text-lg lg:text-xl">
        {item.description}
      </p>
    </>
  );
}

function TechStackZigzagLine({ className = "" }) {
  return (
    <svg
      className={`block w-full ${className}`.trim()}
      viewBox="0 0 1046 173"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M0.305176 172.091L222.805 0.591309L550.805 172.091L815.305 0.591309L1095.31 172.091"
        stroke="#9B9B9B"
        strokeDasharray="4 4"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const TECH_STACK_TOP_COL = ["col-start-1", "col-start-3", "col-start-5"];
const TECH_STACK_BOTTOM_COL = ["col-start-2", "col-start-4"];

export function TechnologyStackSection({ heading, items, shellClassName }) {
  return (
    <section className="w-full pb-12 sm:pb-20 lg:pb-32">
      <div className={`${shellClassName} w-full`}>
        <div className="mb-8 flex justify-center sm:mb-12 lg:mb-16">
          <ProductSectionBadge>{heading}</ProductSectionBadge>
        </div>

        <div className="flex w-full flex-col gap-8 sm:gap-10 lg:hidden">
          {items.map((item) => (
            <article key={item.id} className="px-2 text-center">
              <TechStackItem item={item} />
            </article>
          ))}
        </div>

        <div className="relative hidden w-full lg:block">
          <div className="relative grid w-full grid-cols-5 grid-rows-[auto_minmax(8.5rem,10.75rem)_auto] items-stretch gap-x-2 xl:gap-x-4">
            {[0, 2, 4].map((index, i) => (
              <article
                key={items[index].id}
                className={`${TECH_STACK_TOP_COL[i]} row-start-1 z-10 self-end px-1 pb-3 text-center`}
              >
                <TechStackItem item={items[index]} />
              </article>
            ))}

            <div className="col-span-5 row-start-2 flex min-h-[8.5rem] items-center self-center">
              <TechStackZigzagLine className="h-[172px] max-h-full" />
            </div>

            {[1, 3].map((index, i) => (
              <article
                key={items[index].id}
                className={`${TECH_STACK_BOTTOM_COL[i]} row-start-3 z-10 self-start px-1 pt-3 text-center`}
              >
                <TechStackItem item={items[index]} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
