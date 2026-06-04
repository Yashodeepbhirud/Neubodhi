import Link from "next/link";
import Image from "next/image";

export default function BackButton({
  href = "/projects",
  label = "Back",
  className = "",
}) {
  return (
    <Link
      href={href}
      className={`
        flex w-fit items-center gap-2
        rounded-[20px]
        border border-white/30
        bg-white/15
        backdrop-blur-xl
        px-4 py-3
        shadow-[0_8px_24px_rgba(0,0,0,0.08)]
        transition-all duration-300
        hover:bg-white/20
        ${className}
      `}
    >
      <Image
        src="/images/neurogen/back-arrow.svg"
        alt=""
        width={18}
        height={18}
        aria-hidden
      />

      <span className="font-['Exo_2'] text-base font-medium text-[#1b1b1b]">
        {label}
      </span>
    </Link>
  );
}