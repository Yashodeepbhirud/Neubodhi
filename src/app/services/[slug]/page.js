import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data";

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
      <section className="w-full pt-10 lg:pt-14 pb-10 lg:pb-16">
        <div
          className="relative w-[96%] xl:w-[92%] 2xl:w-[92%] mx-auto min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-[40px] sm:rounded-[56px] lg:rounded-[72px] flex items-center justify-center px-6 sm:px-10 py-12 text-center"
          style={{
            backgroundImage: service.hero.background
              ? `url(${service.hero.background})`
              : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-black/35" />

          <div className="relative z-10 flex flex-col items-center">
            <h1 className="mb-4 text-4xl sm:text-5xl lg:text-6xl font-normal text-white font-['Orbitron']">
              {service.hero.title}
            </h1>

            <p className="mb-8 max-w-3xl text-16px sm:text-lg leading-7 text-white font-light font-['Exo_2']">
              {service.hero.subtitle}
            </p>

            <Link href={service.cta.buttonLink}>
              <button className="group relative flex w-fit items-center justify-center rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] px-6 py-4 text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] transition-all duration-300 hover:bg-gray-900">
                <span className="pr-6 text-xl transition-all duration-300 group-hover:-translate-x-3 group-hover:opacity-0">
                  {service.cta.buttonText}
                </span>

                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xl transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                  ➜
                </span>
              </button>
            </Link>
          </div>
        </div>
      </section>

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
        
        <div
          key={item.title}
          className="w-full sm:w-[48%] lg:w-[31.5%]"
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
      <section className="w-full pt-12 pb-20 lg:pb-24">
        <div
          className="relative w-[96%] xl:w-[92%] 2xl:w-[92%] mx-auto min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden rounded-[40px] sm:rounded-[56px] lg:rounded-[72px] flex items-center justify-center px-6 sm:px-10 py-12 text-center"
          style={{
            backgroundImage: service.hero.background
              ? `url(${service.hero.background})`
              : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 flex flex-col items-center text-slate-50">
            <h2 className="mb-4 text-4xl sm:text-5xl lg:text-6xl font-normal font-['Orbitron']">
              {service.cta.title}
            </h2>

            <p className="mb-8 max-w-2xl text-base sm:text-lg leading-6 font-light font-['Exo_2']">
              {service.cta.subtitle}
            </p>

            <Link href={service.cta.buttonLink}>
              <button className="group relative flex w-fit items-center justify-center rounded-xl border-2 border-white bg-white/10 px-6 py-4 text-white shadow-[4px_4px_10px_rgba(255,255,255,0.15)] transition-all duration-300 hover:bg-white/20">
                <span className="pr-6 text-xl transition-all duration-300 group-hover:-translate-x-3 group-hover:opacity-0">
                  {service.cta.buttonText}
                </span>

                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xl transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                  ➜
                </span>
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
