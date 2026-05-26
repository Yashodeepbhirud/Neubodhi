import { notFound } from "next/navigation";
import { getItemBySlug, generateStaticParamsForCategory } from "@/lib/slugs";

export async function generateStaticParams() {
  return generateStaticParamsForCategory("services");
}

export default async function ServicePage({ params }) {
  const { slug } = await params;

  const service = getItemBySlug(slug, "services");

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F7F8FB]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {service.title}
          </h1>

          {service.hero?.subtitle && (
            <p className="text-xl text-zinc-600 mb-4">
              {service.hero.subtitle}
            </p>
          )}

          {service.introduction?.highlight && (
            <p className="text-lg font-semibold text-zinc-900 mb-4">
              {service.introduction.highlight}
            </p>
          )}

          {service.introduction?.description && (
            <p className="text-zinc-700 leading-relaxed max-w-3xl">
              {service.introduction.description}
            </p>
          )}
        </div>

        {/* Sections */}
        {service.sections && (
          <div className="space-y-12">
            {service.sections.map((section, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-zinc-900 mb-3">
                  {section.title}
                </h2>

                {section.description && (
                  <p className="text-zinc-700 mb-6 leading-relaxed">
                    {section.description}
                  </p>
                )}

                {section.items && (
                  <ul className="space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-3 text-zinc-900">•</span>
                        <span className="text-zinc-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Capabilities */}
        {service.capabilities && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-zinc-900 mb-8">
              Key Capabilities
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.capabilities.map((capability, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <p className="text-zinc-900 font-semibold">{capability}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 bg-linear-to-r from-zinc-900 to-zinc-700 rounded-2xl p-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to get started?
          </h3>

          <p className="text-zinc-200 mb-6 max-w-2xl mx-auto">
            Let's discuss how {service.title} can help your project succeed.
          </p>

          <a
            href="/contact"
            className="inline-block bg-white text-zinc-900 px-8 py-3 rounded-lg font-semibold hover:bg-zinc-100 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}
