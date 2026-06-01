import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data";
import ServiceBanner from "@/components/services/ServiceBanner";

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {};
  }

  return {
    title: service.seo?.title || service.title,
    description: service.seo?.description || service.description,
  };
}

export default async function ServiceDetailsPage({ params }) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="w-full overflow-hidden bg-[#F7F8FB]">
      {/* HERO SECTION */}
      <ServiceBanner
        title={service.hero.title}
        subtitle={service.hero.subtitle}
        buttonText={service.cta.buttonText}
        buttonLink={service.cta.buttonLink}
        background={service.hero.background}
      />

      <section className="w-full py-12">
        <div className="w-[96%] xl:w-[92%] 2xl:w-[92%] mx-auto">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 text-center">
              <div className="flex justify-center">
                <h3 className="mb-4 inline-flex items-center rounded-3xl bg-[#F3F3FF] px-4 py-3 text-sm font-light text-zinc-900 font-['Exo_2']">
                  What We Do?
                </h3>
              </div>

              <p className="text-[14px] font-light leading-[150%] tracking-[0%] text-center align-middle text-zinc-900 font-['Exo_2']">
                {service.introduction.description}
              </p>
            </div>

            <div className="rounded-[32px] sm:rounded-[40px] p-6 sm:p-8">
              <div className="flex justify-center">
                <h3 className="mb-4 inline-flex items-center rounded-3xl bg-[#F3F3FF] px-4 py-3 text-sm font-light text-zinc-900 font-['Exo_2']">
                  How We Approach?
                </h3>
              </div>

              <p className="text-[14px] font-light leading-[150%] tracking-[0%] text-center align-middle text-zinc-900 font-['Exo_2']">
                {service.introduction.highlight}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="w-full py-12">
        <div className="w-[96%] xl:w-[92%] 2xl:w-[92%] mx-auto">
          <div className="rounded-[40px] sm:rounded-[56px] lg:rounded-[72px] bg-zinc-900 px-6 py-12 sm:px-10 sm:py-14 lg:py-16 min-h-[420px] sm:min-h-[480px] lg:min-h-[539px] flex flex-col justify-center text-center">
            {" "}
            <h2 className="mb-8 text-[40px] sm:text-[52px] lg:text-[64px] font-normal leading-[120%] tracking-[0%] text-slate-50 font-['Orbitron']">
              Key Capabilities
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.capabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex min-h-[100px] sm:min-h-[112px] items-center justify-center rounded-[20px] sm:rounded-[24px] border border-slate-50 bg-zinc-950/70 p-5 sm:p-6"
                >
                  <p className="text-[20px] sm:text-[22px] font-light leading-[150%] tracking-[0%] text-center text-slate-50 font-['Exo_2']">
                    {capability}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="w-full py-12">
        <div className="w-[96%] xl:w-[92%] mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-[40px] sm:text-[52px] lg:text-[64px] font-normal leading-[120%] text-[#1B1B1B] font-['Orbitron']">
              Applications
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {service.applications.map((item) => (
              <div key={item.title} className="w-full sm:w-[48%] lg:w-[31.5%]">
                <div className="flex flex-col items-center text-center">
                  <div className="relative h-[220px] sm:h-[260px] lg:h-[320px] w-full overflow-hidden rounded-[32px] sm:rounded-[40px] lg:rounded-[48px]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <p className="mt-5 text-[16px] sm:text-[18px] font-light leading-[150%] text-zinc-900 font-['Exo_2']">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <ServiceBanner
        title={service.cta.title}
        subtitle={service.cta.subtitle}
        buttonText={service.cta.buttonText}
        buttonLink={service.cta.buttonLink}
        background={service.hero.background}
        overlay="bg-black/40"
        height="lg:min-h-[420px]"
      />
    </main>
  );
}
