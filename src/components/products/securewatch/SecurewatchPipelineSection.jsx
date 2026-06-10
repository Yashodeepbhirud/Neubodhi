import OptimizedImage from "@/components/ui/OptimizedImage";
import ProductSectionBadge from "@/components/products/ProductSectionBadge";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

function PipelineBlock({ badge, title, description, footer }) {
  return (
    <div className="flex flex-col items-center text-center">
      <ProductSectionBadge>{badge}</ProductSectionBadge>

      <h3 className="mt-10 font-body text-[28px] font-normal leading-[1.2] text-[#1c1c1f] sm:text-[32px]">
        {title}
      </h3>

      <p className="mt-8 max-w-[700px] text-center font-body text-base font-light leading-normal text-[#808080] sm:text-xl">
        {description}
      </p>

      {footer}
    </div>
  );
}

function IconStat({ icon, iconAlt, title, description }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex h-10 w-10 items-center justify-center">
        <OptimizedImage
          src={icon}
          alt={iconAlt}
          width={28}
          height={28}
          className="h-6 w-6 object-contain"
        />
      </div>
      <p className="mt-4 text-center font-body text-base font-medium leading-normal text-[#1B1B1B]">
        {title}
      </p>
      <p className="mt-1 text-center font-body text-base font-normal leading-normal text-[#808080]">
        {description}
      </p>
    </div>
  );
}

export default function SecurewatchPipelineSection({ vision, incident, sensors }) {
  return (
    <section className="overflow-hidden bg-[#f5f5fa] pt-10 sm:pt-20">
      <div className={PAGE_SHELL}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <PipelineBlock
            badge={vision.badge}
            title={vision.title}
            description={vision.description}
            footer={
              <div className="mt-16 flex flex-col items-center sm:mt-20">
                <IconStat {...vision.stat} />
              </div>
            }
          />

          <div className="flex justify-center">
            <div className="relative flex w-full items-center justify-center px-2 py- sm:px-6 sm:py-10">
              <OptimizedImage
                src={vision.image}
                alt={vision.imageAlt}
                width={760}
                height={470}
                sizes="(max-width: 1024px) 100vw, 760px"
                className="w-full max-w-[760px] object-contain lg:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-16 grid gap-10 lg:grid-cols-2 lg:gap-24">
          <PipelineBlock
            badge={incident.badge}
            title={incident.title}
            description={incident.description}
            footer={
              <div className="mt-10 flex flex-col items-center">
                <IconStat {...incident.stat} />
              </div>
            }
          />

          <PipelineBlock
            badge={sensors.badge}
            title={sensors.title}
            description={sensors.description}
            footer={
              <div className="mt-8 sm:mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-12">
                {sensors.stats.map((stat) => (
                  <IconStat key={stat.title} {...stat} />
                ))}
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
