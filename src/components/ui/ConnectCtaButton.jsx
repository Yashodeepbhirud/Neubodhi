import Link from "next/link";
import clsx from "clsx";

const CTA_BUTTON_SIZE_CLASS =
  "group relative inline-flex h-11 min-h-10 w-full min-w-0 cursor-pointer items-center justify-center rounded-lg px-4 py-2.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#484AB8]/40 focus-visible:ring-offset-2 sm:h-12 sm:min-w-[12rem] sm:rounded-xl sm:px-5 sm:py-3 md:h-14 md:min-w-[15rem] md:px-6 md:py-4";

export const CTA_BUTTON_DARK_CLASS =
  `${CTA_BUTTON_SIZE_CLASS} border border-white bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-[#1B1B1B]`;

export const CTA_BUTTON_OUTLINE_CLASS =
  `${CTA_BUTTON_SIZE_CLASS} border border-white bg-transparent text-white shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-white/5`;

export const CTA_BUTTON_OUTLINE_CLASS =
  `${CTA_BUTTON_SIZE_CLASS} border border-white bg-transparent text-white shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-white/5`;

export const CTA_BUTTON_LIGHT_CLASS =
  `${CTA_BUTTON_SIZE_CLASS} border-2 border-dashed border-black bg-[#F8F8FF] text-zinc-900`;

const ALIGN_CLASS = {
  center: "mx-auto sm:mx-0",
  start: "mx-auto sm:ml-0 sm:mr-auto",
  end: "mx-auto sm:ml-auto sm:mr-0",
};

function CtaButtonContent({ label }) {
  return (
    <>
      <span className="relative z-[1] whitespace-nowrap pr-6 font-body text-base transition-all duration-300 ease-in-out group-hover:-translate-x-3 group-hover:opacity-0 sm:pr-8 sm:text-lg md:text-xl">
        {label}
      </span>
      <span
        className="absolute top-1/2 right-3 -translate-y-1/2 font-body text-base leading-none transition-all duration-300 ease-in-out group-hover:left-1/2 group-hover:right-auto group-hover:-translate-x-1/2 sm:right-4 sm:text-lg md:text-xl"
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
  align = "center",
  className = "",
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex w-full max-w-[13.5rem] sm:w-auto sm:max-w-none",
        ALIGN_CLASS[align] ?? ALIGN_CLASS.center,
        className,
      )}
    >
      <CtaAnimatedButtonFace label={label} variant={variant} />
    </Link>
  );
}
