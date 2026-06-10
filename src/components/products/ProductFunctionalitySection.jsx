import SectionHeadingDivider, {
  SECTION_HEADING_STACK_CLASS,
} from "@/components/products/SectionHeadingDivider";

function FunctionalityBlock({ label, title, items }) {
  return (
    <article className="min-h-[267px] rounded-3xl border border-[#e3e3e3] bg-[#f8f8ff] p-9">
      <p className="font-display text-xs tracking-[0.48px] text-[#808080]">
        {label}
      </p>
      <h3 className="mt-4 font-display text-2xl font-semibold leading-[1.15] text-[#1b1b1b]">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <span
              className="size-[7px] shrink-0 rounded-full bg-[#1b1b1b]"
              aria-hidden
            />
            <span className="font-body text-base font-normal leading-[1.3] text-[#3a3a3a]">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ProductFunctionalitySection({
  title = "Key Functionalities",
  blocks = [],
  shellClassName = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20",
  className = "w-full pt-10 sm:pt-20 ",
}) {
  if (!blocks.length) {
    return null;
  }

  const rowPairs = [
    blocks.slice(0, 2),
    blocks.slice(2, 4),
  ].filter((row) => row.length > 0);

  return (
    <section className={className}>
      <div className={`${shellClassName} flex flex-col items-center gap-[42px]`}>
        <div className={SECTION_HEADING_STACK_CLASS}>
          <h2 className="text-center font-display text-3xl font-normal text-[#1b1b1b] sm:text-[40px] sm:leading-[67px]">
            {title}
          </h2>
          <SectionHeadingDivider />
        </div>

        <div className="flex w-full flex-col gap-6">
          {rowPairs.map((row, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-6 lg:grid-cols-2"
            >
              {row.map((block) => (
                <FunctionalityBlock key={block.label} {...block} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
