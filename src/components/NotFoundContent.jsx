import Image from "next/image";
import ConnectCtaButton from "@/components/ui/ConnectCtaButton";

export default function NotFoundContent() {
  return (
    <section className="relative flex min-h-[calc(100dvh-5.5rem)] flex-col items-center justify-center overflow-hidden bg-[#F8F8FF] px-4 py-8 sm:min-h-[calc(100dvh-12rem)] sm:px-6 sm:py-12 md:py-16">
      {/* Desktop watermark — behind headline block only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex"
      >
        <span
          className="
            bg-gradient-to-b from-[#F7FAFF] to-[#DDE4F3] bg-clip-text text-center font-body
            text-[31.25rem] font-normal leading-[100%] tracking-normal text-transparent lg:text-[50rem]
          "
        >
          404
        </span>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[20rem] flex-col items-center justify-center gap-4 sm:max-w-[482px] sm:gap-6 md:gap-8">
        {/* Logo */}
        <Image
          src="/images/neubodhi-logo.png"
          alt="NeuBodhi"
          width={48}
          height={58}
          className="h-12 w-auto shrink-0 opacity-90 sm:h-[65px] sm:w-[54px]"
          priority
        />

        {/* Mobile / tablet: 404 in flow, above “Page not found!” */}
        <div aria-hidden className="flex w-full justify-center md:hidden">
          <span
            className="
              w-full bg-gradient-to-b from-[#F7FAFF] to-[#DDE4F3] bg-clip-text text-center font-body
              text-[clamp(9rem,44vw,12.5rem)] font-normal leading-[0.9] tracking-[-0.06em] text-transparent
              sm:text-[14rem]
            "
          >
            404
          </span>
        </div>

        <div className="flex w-full flex-col items-center gap-3 sm:gap-6">
          <h1 className="text-center font-display text-[1.75rem] font-medium leading-tight text-zinc-900 sm:text-4xl">
            Page not found!
          </h1>
          <p className="max-w-[18rem] text-center font-body text-base font-normal leading-relaxed text-neutral-500 sm:max-w-none sm:text-xl">
            This page does not exist. Please head back home and try again.
          </p>
        </div>

        <ConnectCtaButton href="/" label="Back To Home" className="w-full sm:w-auto" />
      </div>
    </section>
  );
}
