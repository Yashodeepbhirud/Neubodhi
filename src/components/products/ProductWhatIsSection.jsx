import SectionHeadingDivider, {
  SECTION_HEADING_STACK_CLASS,
} from "@/components/products/SectionHeadingDivider";

export default function ProductWhatIsSection({
  titlePrefix,
  productName,
  description,
  shellClassName = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20",
  className = "w-full pt-6 sm:pt-20 ",
  descriptionClassName = "mt-1 text-center font-['Exo_2'] text-xl font-light leading-8 text-zinc-500",
}) {
  return (
    <section className={className}>
      <div
        className={`${shellClassName} flex flex-col items-center`}
      >
        <div className={SECTION_HEADING_STACK_CLASS}>
        <h2 className="text-center font-['Orbitron'] text-3xl font-normal leading-tight text-zinc-900 sm:text-4xl sm:leading-[1.2] lg:text-5xl lg:leading-[67px]">
  {titlePrefix}{" "}
  <span className="font-semibold">{productName}</span>?
</h2>
          <SectionHeadingDivider />
        </div>
        <p className={descriptionClassName}>{description}</p>
      </div>
    </section>
  );
}
