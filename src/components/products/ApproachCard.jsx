const variantStyles = {
  default: "border border-[#e3e3e3] bg-transparent",
  filled: "border border-[#e3e3e3] bg-surface",
};

const columnClasses = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-5",
};

/** 2-up on the smallest screens (e.g. outcomes 2×2). */
const denseMobileColumnClasses = {
  4: "grid-cols-2 lg:grid-cols-4",
};

export default function ApproachCard({
  title,
  description,
  variant = "default",
  className = "",
}) {
  return (
    <div
      className={`flex h-full flex-col gap-3 rounded-2xl px-4 py-5 sm:px-[22px] sm:py-6 ${variantStyles[variant] ?? variantStyles.default} ${className}`}
    >
      <div className="flex size-[46px] shrink-0 items-center justify-center rounded-xl border border-[#dddef7] bg-[#f3f3ff]">
        <div className="size-[18px] rounded-[5px] bg-[#1b1b1b]" aria-hidden />
      </div>
      <p className="font-body text-base font-medium leading-[1.2] text-[#1b1b1b] sm:text-[17px]">
        {title}
      </p>
      <p className="font-body text-sm font-light leading-[1.45] text-[#808080]">
        {description}
      </p>
    </div>
  );
}

function resolveGridCols(columns, itemCount, denseMobile) {
  if (denseMobile && denseMobileColumnClasses[columns]) {
    return denseMobileColumnClasses[columns];
  }
  if (columns === 3 && itemCount <= 3) {
    return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  }
  return columnClasses[columns] ?? columnClasses[4];
}

export function ApproachCardGrid({
  items = [],
  columns = 4,
  variant = "default",
  denseMobile = false,
  className = "",
  cardClassName = "",
}) {
  const gridCols = resolveGridCols(columns, items.length, denseMobile);

  return (
    <div
      className={`grid w-full gap-4 sm:gap-6 lg:gap-8 ${gridCols} ${className}`}
    >
      {items.map((item) => (
        <ApproachCard
          key={item.title}
          title={item.title}
          description={item.description}
          variant={variant}
          className={cardClassName}
        />
      ))}
    </div>
  );
}

/** Two rows of up to 4 cards — matches NeuroGen / 8-item capability layouts on desktop. */
export function ApproachCardSplitGrid({
  items = [],
  variant = "default",
  className = "",
}) {
  const topRow = items.slice(0, 4);
  const bottomRow = items.slice(4, 8);

  return (
    <div className={`flex w-full flex-col gap-6 ${className}`}>
      <ApproachCardGrid items={topRow} columns={4} variant={variant} />
      {bottomRow.length > 0 && (
        <ApproachCardGrid items={bottomRow} columns={4} variant={variant} />
      )}
    </div>
  );
}

