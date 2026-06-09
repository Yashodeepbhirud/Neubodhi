import Link from "next/link";
import jobs from "@/data/careers";
import { ArrowRight } from "@/components/ui/icons";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

const JOB_LIST_GRID =
  "md:grid-cols-[minmax(0,1.1fr)_minmax(72px,0.35fr)_minmax(0,1.5fr)_auto] md:gap-6 lg:gap-8";

export default function CareersPage() {
  return (
    <main className="min-h-screen w-full bg-[#F8F8FF] font-body text-base text-[#969696]">
      <PageSeoExtras
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ]}
      />
      <section
        className={`${PAGE_SHELL} pb-16 sm:pb-20 lg:pb-24 pt-10 sm:pt-12`}
      >
        <h1 className="text-center font-display text-2xl font-normal leading-[1.2] tracking-tight text-[#1B1B1B] sm:text-3xl md:text-4xl lg:text-5xl">
          Join the team{" "}
          <span className="block md:inline">behind the future of work</span>
        </h1>

        <p className="mt-4 text-center font-body text-sm font-light leading-relaxed text-[#969696] sm:mt-5 sm:text-base md:mt-6 md:text-lg">
          Apply to the position best suitable for you!
        </p>

        <div className="mt-10 w-full border-t border-[#E0E0E0] sm:mt-12 md:mt-14 lg:mt-16 xl:mt-20">
          <div
            className={`hidden w-full items-center border-b border-[#E0E0E0] py-6 md:grid md:py-7 lg:py-8 ${JOB_LIST_GRID}`}
          >
            <img
              src="/icons/mingcute-suitcase-2-fill.svg"
              alt=""
              aria-hidden
              className="h-4 w-5 opacity-70"
            />
            <img
              src="/icons/fluent-location-16-filled.svg"
              alt=""
              aria-hidden
              className="h-5 w-4 opacity-70"
            />
            <img
              src="/icons/solar-pen-bold.svg"
              alt=""
              aria-hidden
              className="h-5 w-5 opacity-70"
            />
            <span className="sr-only">Actions</span>
          </div>

          {jobs.map((job) => (
            <Link
              key={job.slug}
              href={`/careers/${job.slug}`}
              className={`grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-4 border-b border-[#E0E0E0] py-6 sm:gap-5 sm:py-7 md:items-center md:py-8 lg:py-9 xl:py-10 ${JOB_LIST_GRID}`}
            >
              <div className="min-w-0 pr-2 md:pr-0">
                <h2 className="font-display text-xl font-semibold leading-tight text-[#1B1B1B] sm:text-2xl md:text-[26px] lg:text-3xl lg:font-bold xl:text-[32px]">
                  {job.title}
                </h2>
                <p className="mt-1 font-display text-sm font-normal text-[#969696] sm:text-base md:mt-1.5 lg:text-lg xl:text-xl">
                  {job.department}
                </p>
                <p className="mt-2 font-display text-sm text-[#969696] md:hidden">
                  {job.location}
                </p>
                <p className="mt-2 font-body text-xs leading-[1.6] text-[#969696] sm:text-sm md:hidden">
                  {job.skills}
                </p>
              </div>

              <p className="hidden min-w-0 self-center justify-self-start font-display text-base font-normal text-[#969696] md:block lg:text-lg xl:text-xl">
                {job.location}
              </p>

              <p className="hidden min-w-0 justify-self-start self-center font-body text-sm font-normal leading-[1.65] text-[#969696] md:block md:text-base lg:leading-[1.7] xl:text-lg">
                {job.skills}
              </p>

              <div className="flex aspect-square h-10 w-10 shrink-0 items-center justify-center justify-self-end rounded-full border border-[#1B1B1B] text-[#1B1B1B] sm:h-11 sm:w-11 md:h-12 md:w-12 md:justify-self-start lg:h-[52px] lg:w-[52px]">
                <span className="flex scale-[0.6] items-center justify-center sm:scale-[0.68] md:scale-75 lg:scale-100">
                  <ArrowRight />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
