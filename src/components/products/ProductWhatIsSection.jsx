import SectionHeadingDivider, {
  SECTION_HEADING_STACK_CLASS,
} from "@/components/products/SectionHeadingDivider";
import { cn } from "@/lib/utils";

export default function ProductWhatIsSection({
  titlePrefix,
  productName,
  description,
  shellClassName = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20",
  className = "w-full pt-6",
  titleClassName,
  descriptionClassName = "mt-1 text-center font-body text-lg font-light leading-[1.6] text-[#808080] sm:text-[21px]",
}) {
  return (
    <section className={className}>
      <div
        className={`${shellClassName} flex flex-col items-center`}
      >
        <div className={SECTION_HEADING_STACK_CLASS}>
          <h2
            className={cn(
              "text-center font-display text-[26px] font-normal leading-[1.08] tracking-[-0.04em] text-[#1b1b1b] sm:text-[40px] lg:text-[54px]",
              titleClassName
            )}
          >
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
