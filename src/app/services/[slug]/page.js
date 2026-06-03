import Image from "next/image";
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

  const introCards = [
    { title: "What We Do?", content: service.introduction.description },
    { title: "How We Approach?", content: service.introduction.highlight },
  ];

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

      <section className="w-full py-10 lg:py-14">
        <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-20">
          <div className="grid gap-6 lg:grid-cols-2">
            {introCards.map((card) => (
              <article
                key={card.title}
                className="rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 text-center"
              >
                <div className="flex justify-center">
                  <h3 className="mb-4 inline-flex items-center rounded-3xl bg-[#F3F3FF] px-4 py-3 text-sm font-light text-zinc-900 font-['Exo_2']">
                    {card.title}
                  </h3>
                </div>

                <p className="text-sm font-light leading-relaxed text-zinc-900 font-['Exo_2']">
                  {card.content}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="w-full py-10 lg:py-14">
        <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-20">
          <div className="rounded-[40px] sm:rounded-[56px] lg:rounded-[72px] bg-zinc-900 px-6 py-12 sm:px-10 sm:py-14 lg:py-16 min-h-[420px] sm:min-h-[480px] lg:min-h-[539px] flex flex-col justify-center text-center">
            <h2 className="mb-8 text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.2] text-slate-50 font-['Orbitron']">
              Key Capabilities
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.capabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex min-h-[100px] sm:min-h-[112px] items-center justify-center rounded-[20px] sm:rounded-[24px] border border-slate-50 bg-zinc-950/70 p-5 sm:p-6"
                >
                  <p className="text-lg sm:text-xl lg:text-2xl font-light leading-relaxed text-center text-slate-50 font-['Exo_2']">
                    {capability}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="w-full py-10 lg:py-14">
        <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-20">
          <div className="mb-10 text-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.2] text-[#1B1B1B] font-['Orbitron']">
              Applications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.applications.map((item, index) => {
              const isLast = index === service.applications.length - 1;
              const shouldCenterOnLg =
                service.applications.length > 3 &&
                service.applications.length % 3 === 1 &&
                isLast;

              return (
              <article
                key={item.title}
                className={`w-full ${shouldCenterOnLg ? "lg:col-start-2" : ""}`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative h-[220px] sm:h-[260px] lg:h-[320px] w-full overflow-hidden rounded-[32px] sm:rounded-[40px] lg:rounded-[48px]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <p className="mt-5 text-base sm:text-lg font-light leading-relaxed text-zinc-900 font-['Exo_2']">
                    {item.title}
                  </p>
                </div>
              </article>
            )})}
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
