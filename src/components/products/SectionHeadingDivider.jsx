/** Shared underline under section titles (Figma: 22×4px, 40px radius). */
export const SECTION_HEADING_DIVIDER_CLASS =
  "h-1 w-[22px] shrink-0 rounded-[40px] bg-[#1b1b1b]";

/** Standard gap between title and underline — do not use negative margin. */
export const SECTION_HEADING_STACK_CLASS = "flex flex-col items-center gap-4";

export default function SectionHeadingDivider({ className = "" }) {
  return (
    <div
      className={`${SECTION_HEADING_DIVIDER_CLASS} ${className}`.trim()}
      aria-hidden
    />
  );
}
