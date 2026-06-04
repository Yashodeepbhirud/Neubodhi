import Link from "next/link";

export default function ConnectCtaButton({
  href = "/contact",
  label = "Connect Now",
  className = "",
}) {
  return (
    <Link href={href} className={`block ${className}`.trim()}>
      <span className="group relative inline-flex h-14 w-full min-h-11 min-w-[11.5rem] cursor-pointer items-center justify-center rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] px-6 text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] transition-colors duration-300 hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#484AB8]/40 focus-visible:ring-offset-2">
        <span className="relative z-[1] whitespace-nowrap pr-8 font-body text-xl transition-all duration-300 ease-in-out group-hover:-translate-x-3 group-hover:opacity-0">
          {label}
        </span>
        <span
          className="absolute top-1/2 right-4 -translate-y-1/2 font-body text-xl leading-none transition-all duration-300 ease-in-out group-hover:left-1/2 group-hover:right-auto group-hover:-translate-x-1/2"
          aria-hidden
        >
          ➜
        </span>
      </span>
    </Link>
  );
}
