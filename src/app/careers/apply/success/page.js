import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "@/components/ui/icons";
import { CELEBRATE_ICON_SRC } from "@/lib/careers-application";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function SuccessPage() {
  return (
    <section
      className={`${PAGE_SHELL} flex min-h-[calc(100dvh-5rem)] flex-col bg-[#F8F8FF] pb-16 pt-10 sm:pt-12`}
    >
      <Link
        href="/careers"
        className="mb-10 inline-flex w-fit items-center gap-2 font-exo2 text-base text-[#1B1B1B]"
      >
        <ArrowLeft /> Openings
      </Link>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <Image
          src={CELEBRATE_ICON_SRC}
          alt=""
          width={48}
          height={48}
          className="mx-auto mb-5 h-10 w-10 sm:mb-6 sm:h-12 sm:w-12"
          priority
        />
        <h1 className="font-orbitron text-2xl font-semibold leading-tight text-[#1B1B1B] sm:text-3xl md:text-4xl lg:text-5xl">
          Application Successfully Submitted!
        </h1>
        <p className="mt-3 max-w-lg font-exo2 text-sm font-light leading-relaxed text-[#969696] sm:mt-4 sm:text-base md:text-lg">
          You will hear back from us soon if you get shortlisted!
        </p>
      </div>
    </section>                  
    
  );
}
 