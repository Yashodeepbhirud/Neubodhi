import Image from "next/image";
import { notFound } from "next/navigation";
import { services } from "@/data";
import ServiceBanner from "@/components/services/ServiceBanner";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";
import { createMetadata } from "@/lib/seo/create-metadata";

function getApplicationCardWidthClass() {
  return "w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]";
}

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

  return createMetadata({
    title: service.seo?.title || `${service.title} | NeuBodhi`,
    description: service.seo?.description || service.description,
    path: `/services/${slug}`,
    image: service.applications?.[0]?.image,
  });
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
      <PageSeoExtras
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: service.title, path: `/services/${slug}` },
        ]}
      />
      {/* HERO SECTION */}
      <ServiceBanner
        title={service.hero.title}
        subtitle={service.hero.subtitle}
        buttonText={service.cta.buttonText}
        buttonLink={service.cta.buttonLink}
        background={service.hero.background}
      />

      <section className="w-full pt-4 pb-6 lg:pt-4 lg:pb-6">
        <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-20">
          <div className="grid gap-6 lg:grid-cols-2">
            {introCards.map((card) => (
              <article
                key={card.title}
                className="rounded-[32px] p-6 text-center sm:rounded-[40px] sm:p-8"
              >
                <div className="flex justify-center">
                  <h3 className="mb-4 inline-flex items-center rounded-3xl bg-[#F3F3FF] px-4 py-3 font-body text-sm font-light text-zinc-900">
                    {card.title}
                  </h3>
                </div>

                <p className="font-body text-sm font-light leading-relaxed text-zinc-900">
                  {card.content}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="w-full pt-2 pb-6 sm:pb-8 lg:pb-10">
        <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-20">
          <div className="flex flex-col rounded-[40px] bg-[#1B1B1B] px-6 py-8 text-center sm:rounded-[56px] sm:px-10 sm:py-10 lg:rounded-[72px] lg:px-12 lg:py-12">
            <h2 className="mb-10 font-display text-4xl font-normal leading-[1.2] text-slate-50 sm:mb-12 sm:text-5xl lg:text-6xl">
              Key Capabilities
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.capabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex min-h-[100px] items-center justify-center rounded-[20px] border border-slate-50  p-5 sm:min-h-[112px] sm:rounded-[24px] sm:p-6"
                >
                  <p className="text-center font-body text-lg font-light leading-relaxed text-slate-50 sm:text-xl lg:text-2xl">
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
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.2] text-[#1B1B1B] font-display">
              Applications
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {service.applications.map((item) => (
              <article
                key={item.title}
                className={getApplicationCardWidthClass()}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative h-[220px] w-full overflow-hidden rounded-[32px] sm:h-[260px] sm:rounded-[40px] lg:h-[320px] lg:rounded-[48px]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <p className="mt-5 font-body text-base font-light leading-relaxed text-zinc-900 sm:text-lg">
                    {item.title}
                  </p>
                </div>
              </article>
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
        height="lg:min-h-[460px]"
      />
    </main>
  );
}
