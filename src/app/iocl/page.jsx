import Image from "next/image";
import Link from "next/link";
import ProjectCTA from "@/components/projects/ProjectCTA";
import ioclData from "@/data/iocl";

const IoclPage = () => {
  return (
    <section className="w-full overflow-hidden bg-white">
      <div
        className="w-full"
        style={{
          background:
            "linear-gradient(180deg, #F8F8FF 0%, #DFEBFF 50%, #DEFBF3 100%)",
        }}
      >
        <div className="mx-auto flex h-[92vh] w-full max-w-[1440px] flex-col px-6 pb-8 pt-4 sm:h-[90vh] sm:pt-5 lg:px-12 lg:pb-10 lg:pt-7">
          <Link
            href="/projects"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-slate-50/20 p-3"
          >
            <span className="relative h-4 w-4 overflow-hidden">
              <Image
                src="/iocl/back-arrow-icon.svg"
                alt="Back"
                width={16}
                height={16}
                className="h-4 w-4"
              />
            </span>
            <span className="text-center text-base font-medium text-zinc-900 font-['Exo_2']">
              Back
            </span>
          </Link>

          <div className="mt-5 text-center sm:mt-6 lg:mt-7">
            <h2 className="text-zinc-900 text-3xl font-normal font-['Orbitron'] leading-[67px]">
              Data Collection &amp; Leak Detection Platform
            </h2>
            <h1 className="mt-1.5 text-[clamp(2rem,9vw,6rem)] font-bold leading-[0.95] text-white font-['Orbitron']">
              IOCL
            </h1>
          </div>

          <div className="mx-auto mt-4 w-full max-w-[920px] sm:mt-5 lg:mt-6">
            <Image
              src="/iocl/iocl-hero.png"
              alt="IOCL hero dashboard"
              width={1024}
              height={619}
              priority
              className="mx-auto h-auto w-full max-h-[58vh] object-contain"
            />
          </div>
        </div>
      </div>



      <div className="mt-4 sm:mt-0 lg:-mt-12">
        <ProjectCTA
          data={ioclData.howItWorks}
          mutedDescription
        />
      </div>
    </section>
  );
};

export default IoclPage;