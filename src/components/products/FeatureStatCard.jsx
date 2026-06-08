/** @typedef {{ value: string, text: string, unit?: string, variant?: 'primary' | 'secondary' | 'default', valueClassName?: string, wrapValue?: boolean }} FeatureStat */

/**
 * Split only on whitespace: "6 hr" → 6 + hr, "25 km/h" → 25 + km/h.
 * Values like 24/7, 6+, 90%, 360° stay whole unless `unit` is set on the card.
 */
export function parseStatValue(value) {
  const trimmed = value.trim();
  const spaceIndex = trimmed.indexOf(" ");

  if (spaceIndex === -1) {
    return { main: trimmed, unit: null };
  }

  return {
    main: trimmed.slice(0, spaceIndex),
    unit: trimmed.slice(spaceIndex + 1).trim(),
  };
}

export function getStatParts(card) {
  if (card.unit) {
    return { main: card.value, unit: card.unit };
  }
  return parseStatValue(card.value);
}

export function isPrimaryCard(variant) {
  return variant === "primary";
}

/**
 * Figma mobile: 175×203 min, 24px padding, value 36px, label 16px.
 * lg+: 272px fixed height, content vertically centered.
 */
const CARD_SHELL =
  "box-border flex h-full min-h-[190px] w-full min-w-0 flex-col items-start justify-start overflow-visible rounded-[28px] p-4 sm:min-h-[210px] sm:p-6 lg:h-[230px] lg:min-h-[230px] lg:justify-center";

const CARD_BODY =
  "flex h-full w-full min-w-0 flex-col items-start justify-start gap-3 sm:gap-4 lg:h-auto lg:gap-4";

const VALUE_SLOT =
  "m-0 flex min-h-[36px] w-full min-w-0 shrink-0 items-baseline lg:min-h-[52px]";

const VALUE_SLOT_MULTILINE =
  "m-0 flex w-full min-w-0 shrink-0 flex-col items-start justify-start gap-0 lg:min-h-0";

const VALUE_HEADING = "m-0 w-full min-w-0 shrink-0 leading-none";

const VALUE_CLASS =
  "font-display text-[34px] font-bold leading-none lg:text-[52px] lg:font-semibold lg:leading-none";

const LABEL_CLASS =
  "m-0 w-full font-body text-base font-light leading-normal lg:max-w-[170px] lg:text-xl lg:leading-6";

const UNIT_CLASS =
  "ml-1.5 shrink-0 font-display text-sm font-normal leading-none lg:ml-2 lg:text-xl lg:leading-none";

/**
 * Break long range values onto a second line (Figma size unchanged).
 * e.g. "0–150+" → ["0–150", "+"], "0–50%" → ["0–50", "%"]
 */
/** Split trailing + or % onto the next line; keep Figma 36px / 64px on both lines. */
function splitValueLines(main) {
  if (main.length <= 4) return null;

  const suffixMatch = main.match(/^(.+?)(\+|%)$/);
  if (suffixMatch) {
    return [suffixMatch[1], suffixMatch[2]];
  }

  return null;
}

function getValueLayout(card) {
  const { main, unit } = getStatParts(card);

  if (card.wrapValue === false) {
    return { mode: "inline", main, unit };
  }

  if (card.wrapValue === true) {
    return { mode: "wrap", main, unit };
  }

  const lines = splitValueLines(main);
  if (lines) {
    return { mode: "stack", lines };
  }

  if (/[A-Za-z]/.test(main) && main.length > 5) {
    return { mode: "wrap", main, unit };
  }

  return { mode: "inline", main, unit };
}

function StatValue({ layout, lightText, valueClassName = "" }) {
  const tone = lightText ? "text-[#F8F8FF]" : "text-[#1B1B1B]";
  const valueClass = `${VALUE_CLASS} ${valueClassName} ${tone}`.trim();

  if (layout.mode === "stack") {
    return (
      <span className="flex flex-col items-start leading-none">
        {layout.lines.map((line) => (
          <span key={line} className={valueClass}>
            {line}
          </span>
        ))}
      </span>
    );
  }

  if (layout.mode === "wrap") {
    return (
      <span className="inline-flex w-full min-w-0 max-w-full flex-wrap items-baseline gap-x-1.5">
        <span className={`${valueClass} break-words`}>{layout.main}</span>
        {layout.unit ? (
          <span className={`${UNIT_CLASS} ${tone}`}>{layout.unit}</span>
        ) : null}
      </span>
    );
  }

  const { main, unit } = layout;
  return (
    <span className="inline-flex w-full min-w-0 max-w-full items-baseline">
      <span className={valueClass}>{main}</span>
      {unit ? <span className={`${UNIT_CLASS} ${tone}`}>{unit}</span> : null}
    </span>
  );
}

/**
 * @param {'grid' | 'platform'} size
 */
export function FeatureStatCard({ card, size = "grid", className = "" }) {
  const isPrimary = isPrimaryCard(card.variant);
  const lightText = isPrimary;
  const surfaceClass = isPrimary ? "bg-[#484AB8]" : "bg-surface";
  const shadowClass = size === "grid" ? "shadow-lg" : "";
  const layout = getValueLayout(card);
  const valueSlotClass =
    layout.mode === "stack" || layout.mode === "wrap"
      ? VALUE_SLOT_MULTILINE
      : VALUE_SLOT;

  const Tag = size === "grid" ? "article" : "div";

  return (
    <Tag
      className={`${CARD_SHELL} ${surfaceClass} ${shadowClass} ${className}`.trim()}
    >
      <div className={CARD_BODY}>
        <h3
          className={`${valueSlotClass} ${VALUE_HEADING} ${lightText ? "text-[#F8F8FF]" : "text-[#1B1B1B]"}`}
        >
          <StatValue
            layout={layout}
            lightText={lightText}
            valueClassName={card.valueClassName}
          />
        </h3>
        <p
          className={`${LABEL_CLASS} break-words ${lightText ? "text-[#F8F8FF]" : "text-[#1B1B1B]"}`}
        >
          {card.text}
        </p>
      </div>
    </Tag>
  );
}
