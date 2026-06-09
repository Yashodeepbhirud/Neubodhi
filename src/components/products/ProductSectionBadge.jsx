/**
 * Section eyebrow pill — securewatch pipeline spec (shared on all product pages).
 * rounded-full · bg #efeff5 · px-6 py-3 · 13px medium · #5e5e66
 */
export default function ProductSectionBadge({ children, className = "" }) {
  if (children == null || children === "") {
    return null;
  }

  return (
    <div
      className={[
        "inline-flex items-center justify-center rounded-full",
        "bg-[#F3F3FF] px-6 py-4",
        "font-body text-[13px] font-medium leading-none text-[#5e5e66]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
