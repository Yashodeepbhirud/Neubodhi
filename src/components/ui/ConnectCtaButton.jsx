import Link from "next/link";

const CTA_BUTTON_SIZE_CLASS =
  "group relative inline-flex h-14 min-h-11 w-full min-w-[15rem] cursor-pointer items-center justify-center rounded-xl px-6 py-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#484AB8]/40 focus-visible:ring-offset-2";

export const CTA_BUTTON_DARK_CLASS =
  `${CTA_BUTTON_SIZE_CLASS} border-0 bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-[#1B1B1B]`;

export const CTA_BUTTON_OUTLINE_CLASS =
  `${CTA_BUTTON_SIZE_CLASS} border border-white bg-transparent text-white shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-white/5`;

export const CTA_BUTTON_LIGHT_CLASS =
  `${CTA_BUTTON_SIZE_CLASS} border-2 border-dashed border-black bg-[#F8F8FF] text-zinc-900`;

function CtaButtonContent({ label }) {
  return (
    <>
      <span className="relative z-[1] whitespace-nowrap pr-8 font-body text-xl transition-all duration-300 ease-in-out group-hover:-translate-x-3 group-hover:opacity-0">
        {label}
      </span>
      <span
        className="absolute top-1/2 right-4 -translate-y-1/2 font-body text-xl leading-none transition-all duration-300 ease-in-out group-hover:left-1/2 group-hover:right-auto group-hover:-translate-x-1/2"
        aria-hidden
      >
        ➜
      </span>
    </>
  );
}

export function CtaAnimatedButtonFace({
  label,
  variant = "dark",
  className = "",
}) {
  const buttonClass =
    variant === "light"
      ? CTA_BUTTON_LIGHT_CLASS
      : variant === "outline"
        ? CTA_BUTTON_OUTLINE_CLASS
        : CTA_BUTTON_DARK_CLASS;

  return (
    <span className={`${buttonClass} ${className}`.trim()}>
      <CtaButtonContent label={label} />
    </span>
  );
}

export default function ConnectCtaButton({
  href = "/contact",
  label = "Connect Now",
  variant = "dark",
  className = "",
}) {
  return (
    <Link href={href} className={`inline-flex w-full sm:w-auto ${className}`.trim()}>
      <CtaAnimatedButtonFace label={label} variant={variant} />
    </Link>
  );
}
