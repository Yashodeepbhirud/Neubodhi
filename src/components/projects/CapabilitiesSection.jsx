import { neurogenCapabilities } from "@/data/neurogen";

export default function CapabilitiesSection({
  tag = "Core Capabilities",
  title,
  description,
  capabilities = neurogenCapabilities,
}) {
  const topRow = capabilities.slice(0, 4);
  const bottomRow = capabilities.slice(4, 8);

  return (
    <section className="w-full px-4 sm:px-6 lg:px-20">
      <div className="mx-auto flex max-w-8xl flex-col items-center gap-8">
        <div className="rounded-[24px] bg-[#f3f3ff] p-4">
          <p className="font-['Exo_2'] text-sm font-normal text-[#1b1b1b]">
            {tag}
          </p>
        </div>

        {title && (
          <div className="flex w-full flex-col items-center gap-6">
            <h2 className="text-center font-['Orbitron'] text-[34px] sm:text-[40px] font-medium leading-[50px] text-[#1b1b1b]">
              {title}
            </h2>
            <div className="h-1 -mt-2 w-[22px] rounded-[40px] bg-[#1b1b1b]" />
            {description && (
              <p className="max-w-full text-center font-['Exo_2'] text-lg sm:text-xl font-light leading-[1.52] text-[#808080]">
                {description}
              </p>
            )}
          </div>
        )}

        <div className="flex w-full flex-col gap-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topRow.map((item) => (
              <CapabilityCard key={item.title} {...item} />
            ))}
          </div>
          {bottomRow.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {bottomRow.map((item) => (
                <CapabilityCard key={item.title} {...item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function CapabilityCard({ title, description }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#e3e3e3] px-[22px] py-6">
      <div className="flex size-[46px] items-center justify-center rounded-xl border border-[#dddef7] bg-[#f3f3ff]">
        <div className="size-[18px] rounded-[5px] bg-[#1b1b1b]" />
      </div>
      <p className="font-['Exo_2'] text-[17px] font-medium leading-[1.2] text-[#1b1b1b]">
        {title}
      </p>
      <p className="font-['Exo_2'] text-sm font-light leading-[1.45] text-[#808080]">
        {description}
      </p>
    </div>
  );
}
