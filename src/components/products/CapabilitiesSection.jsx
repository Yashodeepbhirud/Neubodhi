import { neurogenCapabilities } from "@/data/products/neurogen";
import {
  ApproachCardGrid,
  ApproachCardSplitGrid,
} from "@/components/products/ApproachCard";
import ProductSectionBadge from "@/components/products/ProductSectionBadge";
import SectionHeadingDivider, {
  SECTION_HEADING_STACK_CLASS,
} from "@/components/products/SectionHeadingDivider";
import { cn } from "@/lib/utils";

export default function CapabilitiesSection({
  tag = "Core Capabilities",
  title,
  description,
  capabilities = neurogenCapabilities,
  columns = 4,
  variant = "default",
  splitRows,
  className = "",
  sectionClassName = "w-full px-4 sm:px-6 lg:px-20",
  titleClassName,
  contentClassName = "",
}) {
  const useSplitRows =
    splitRows ?? (capabilities.length > 4 && columns === 4);

  return (
    <section className={`${sectionClassName} ${className}`}>
      <div
        className={cn(
          "mx-auto flex w-full max-w-8xl flex-col items-center gap-6 px-0 sm:gap-8",
          contentClassName
        )}
      >
        <ProductSectionBadge>{tag}</ProductSectionBadge>

        {title && (
          <div className="flex w-full flex-col items-center gap-6">
            <div className={SECTION_HEADING_STACK_CLASS}>
              <h2
                className={cn(
                  "text-center font-display text-[26px] font-semibold leading-[1.15] text-[#1b1b1b] sm:text-[34px] sm:leading-[50px] lg:text-[40px]",
                  titleClassName
                )}
              >
                {title}
              </h2>
              <SectionHeadingDivider />
            </div>
            {description && (
              <p className="w-full max-w-full px-1 text-center font-light text-base font-light leading-[1.52] text-[#808080] sm:px-0 sm:text-lg lg:text-xl">
                {description}
              </p>
            )}
          </div>
        )}

        {useSplitRows ? (
          <ApproachCardSplitGrid items={capabilities} variant={variant} />
        ) : (
          <ApproachCardGrid
            items={capabilities}
            columns={columns}
            variant={variant}
          />
        )}
      </div>
    </section>
  );
}

export { default as ApproachCard } from "@/components/products/ApproachCard";
export {
  ApproachCardGrid,
  ApproachCardSplitGrid,
  CapabilityCard,
} from "@/components/products/ApproachCard";
