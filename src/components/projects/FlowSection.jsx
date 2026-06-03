import Image from "next/image";

export default function FlowSection({
  tag = "Process Steps",
  title,
  description,
  steps = [],
}) {
  return (
    <section className="w-full bg-[#1b1b1b] px-4 py-20 sm:px-6 lg:px-20">
      <div className="mx-auto flex max-w-8xl flex-col items-center gap-11">

        {/* HEADER */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="rounded-[24px] bg-[#f3f3ff] p-4">
            <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
              {tag}
            </p>
          </div>

          <h2 className="font-['Orbitron'] text-3xl font-semibold leading-[1.18] text-[#f8f8ff] sm:text-4xl">
            {title}
          </h2>

          {description && (
            <p className="max-w-[760px] font-['Exo_2'] text-base font-light leading-[1.5] text-[#b7b7b7] sm:text-[17px]">
              {description}
            </p>
          )}
        </div>

        {/* FLOW */}
        <div className="w-full overflow-x-auto">
          <div className="relative min-w-[1280px] px-4">

            {/* CONNECTOR LINES (same as your old UI) */}
            <div className="absolute left-[134px] top-[27px] h-0.5 w-[222px] bg-[#3a3c96]" />
            <div className="absolute left-[355px] top-[27px] h-0.5 w-[488px] bg-[#3a3c96]" />
            <div className="absolute left-[668px] top-[27px] h-0.5 w-[264px] bg-[#3a3c96]" />
            <div className="absolute left-[930px] top-[27px] h-0.5 w-[508px] bg-[#3a3c96]" />

            {/* STEPS */}
            <div className="flex justify-between">
              {steps.map((step) => (
                <FlowStepCard key={step.number} {...step} />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

/* STEP CARD (unchanged visual style) */
export function FlowStepCard({ number, title, description }) {
  return (
    <div className="flex w-[200px] flex-col items-center text-center">

      <div className="relative size-14">
        <Image
          src="/images/neurogen/ellipse.svg"
          alt=""
          fill
          aria-hidden
        />
        <span className="absolute inset-0 flex items-center justify-center font-['Orbitron'] text-base font-semibold text-[#1b1b1b]">
          {number}
        </span>
      </div>

      <p className="mt-6 font-['Orbitron'] text-lg font-semibold text-[#f8f8ff]">
        {title}
      </p>

      <p className="mt-2 font-['Exo_2'] text-[13px] font-light leading-[1.45] text-[#b7b7b7]">
        {description}
      </p>

    </div>
  );
}