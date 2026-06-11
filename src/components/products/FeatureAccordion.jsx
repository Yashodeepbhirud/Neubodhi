"use client";

import { useCallback, useState } from "react";
import SectionHeadingDivider, {
  SECTION_HEADING_STACK_CLASS,
} from "@/components/products/SectionHeadingDivider";

function useAccordionState(allowMultiple, defaultOpen = []) {
  const [openIndexes, setOpenIndexes] = useState(defaultOpen);

  const isOpen = useCallback(
    (index) => openIndexes.includes(index),
    [openIndexes],
  );

  const toggle = useCallback(
    (index) => {
      setOpenIndexes((prev) => {
        if (prev.includes(index)) {
          return prev.filter((i) => i !== index);
        }
        return allowMultiple ? [...prev, index] : [index];
      });
    },
    [allowMultiple],
  );

  return { isOpen, toggle };
}

const ICON_SLOT = "h-9 w-9 shrink-0 sm:h-10 sm:w-10";

function AccordionToggleIcon({ isOpen }) {
  return (
    <span
      className={`inline-flex items-center justify-center transition-transform duration-300 ${
        isOpen ? "rotate-45" : "rotate-0"
      }`}
      aria-hidden
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`block ${isOpen ? "text-white" : "text-[#1B1B1B]"}`}
      >
        <path
          d="M9 3.5V14.5M3.5 9H14.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function FeatureAccordionItem({ item, index, isOpen, onToggle, panelId }) {
  return (
    <div
      className={`overflow-hidden rounded-card-lg border transition-colors duration-300 ${
        isOpen
          ? "border-[#1B1B1B] bg-[#1B1B1B]"
          : "border-[#ECEAF3] bg-[#F3F3FF]"
      }`}
    >
      <div className="px-4 py-3.5 sm:px-5 sm:py-4">
        <button
          type="button"
          onClick={() => onToggle(index)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center gap-3 text-left"
        >
          <div
            className={`grid ${ICON_SLOT} place-items-center rounded-full ${
              isOpen ? "bg-transparent" : "bg-surface"
            }`}
          >
            <AccordionToggleIcon isOpen={isOpen} />
          </div>

          <h3
            className={`min-w-0 flex-1 font-body text-base font-semibold leading-snug sm:text-lg ${
              isOpen ? "text-white" : "text-[#1B1B1B]"
            }`}
          >
            {item.title}
          </h3>
        </button>

        <div
          id={panelId}
          className={`grid transition-all duration-300 ease-in-out ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex gap-3 pt-2">
              <div className={ICON_SLOT} aria-hidden />
              <p
                className={`min-w-0 flex-1 font-body text-sm font-light leading-relaxed sm:text-base ${
                  isOpen ? "text-[#D6D6E0]" : "text-[#6F6F79]"
                }`}
              >
                {item.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Feature accordion — one visual style; use `columns` for layout (1 = ISACA hero, 2 = GBAS / securewatch).
 *
 * @param {{ title: string, description: string }[]} items
 * @param {1 | 2} [columns]
 */
export function FeatureAccordion({
  items = [],
  allowMultiple = true,
  defaultOpen = [],
  columns = 2,
  className = "",
  listClassName = "",
  idPrefix = "feature-accordion",
}) {
  const { isOpen, toggle } = useAccordionState(allowMultiple, defaultOpen);

  const renderItem = (item, index) => (
    <FeatureAccordionItem
      key={item.title ?? index}
      item={item}
      index={index}
      isOpen={isOpen(index)}
      onToggle={toggle}
      panelId={`${idPrefix}-panel-${index}`}
    />
  );

  const itemGapClass = "gap-4 sm:gap-5";

  if (columns === 2) {
    return (
      <>
        <div
          className={`flex flex-col ${itemGapClass} md:hidden ${listClassName} ${className}`.trim()}
        >
          {items.map((item, index) => renderItem(item, index))}
        </div>
        <div
          className={`hidden md:grid md:grid-cols-2 md:items-start md:gap-5 ${listClassName} ${className}`.trim()}
        >
          <div className={`flex flex-col ${itemGapClass}`}>
            {items.map((item, index) =>
              index % 2 === 0 ? renderItem(item, index) : null
            )}
          </div>
          <div className={`flex flex-col ${itemGapClass}`}>
            {items.map((item, index) =>
              index % 2 === 1 ? renderItem(item, index) : null
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 items-start ${itemGapClass} ${listClassName} ${className}`.trim()}
    >
      {items.map((item, index) => renderItem(item, index))}
    </div>
  );
}

/**
 * Section wrapper with optional centered title (GBAS / securewatch pattern).
 */
export function FeatureAccordionSection({
  title,
  items,
  allowMultiple = true,
  defaultOpen = [],
  columns = 2,
  className = "",
  headingClassName = "",
  showDivider = true,
  children,
}) {
  return (
    <section className={`w-full px-4 py-12 sm:px-6 lg:px-20 ${className}`.trim()}>
      <div className="mx-auto max-w-8xl">
        {title ? (
          <div
            className={`mb-10 text-center ${headingClassName}`.trim()}
          >
            <div className={SECTION_HEADING_STACK_CLASS}>
              <h2 className="font-display text-[28px] font-normal  leading-[1.2] text-[#1B1B1B] sm:text-[40px]">
                {title}
              </h2>
              {showDivider ? <SectionHeadingDivider /> : null}
            </div>
          </div>
        ) : null}

        {items ? (
          <FeatureAccordion
            items={items}
            allowMultiple={allowMultiple}
            defaultOpen={defaultOpen}
            columns={columns}
          />
        ) : null}

        {children}
      </div>
    </section>
  );
}

export default FeatureAccordionSection;
