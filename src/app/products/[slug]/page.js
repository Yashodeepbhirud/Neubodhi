import { notFound } from "next/navigation";
import Link from "next/link";
import { getItemBySlug, generateStaticParamsForCategory } from "@/lib/slugs";

export async function generateStaticParams() {
  return generateStaticParamsForCategory("products");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getItemBySlug(slug, "products");
  if (!product) return {};

  return {
    title: product.seo.title,
    description: product.seo.description,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getItemBySlug(slug, "products");

  if (!product) notFound();

  const hasRichLayout = product.introduction || product.sections;

  return (
    <main className="w-full bg-[#F7F7FB] min-h-screen font-exo2 text-[16px] text-[#6B6B6B]">
      <section className="px-6 lg:px-20 pt-32 pb-24">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="font-orbitron text-[36px] lg:text-[48px] font-bold text-center text-[#1B1B1B]">
            {product.hero.title}
          </h1>

          {hasRichLayout ? (
            <>
              {product.introduction && (
                <div className="mt-12 max-w-[800px] mx-auto text-center">
                  {product.introduction.highlight && (
                    <p className="text-[20px] text-[#1B1B1B] font-medium leading-relaxed">
                      {product.introduction.highlight}
                    </p>
                  )}
                  {product.introduction.description && (
                    <p className="mt-4 leading-relaxed">
                      {product.introduction.description}
                    </p>
                  )}
                </div>
              )}

              {product.sections?.length > 0 && (
                <div className="mt-20 space-y-16">
                  {product.sections.map((section, i) => (
                    <div key={i}>
                      <h2 className="font-orbitron text-[24px] font-bold text-[#1B1B1B]">
                        {section.title}
                      </h2>
                      {section.description && (
                        <p className="mt-3 leading-relaxed max-w-[800px]">
                          {section.description}
                        </p>
                      )}
                      {section.items?.length > 0 && (
                        <ul className="mt-4 list-disc ml-6 space-y-2">
                          {section.items.map((item, j) => (
                            <li key={j}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {product.contact && (
                <div className="mt-20 p-8 bg-white rounded-2xl max-w-[600px] mx-auto text-center">
                  <h3 className="font-orbitron text-[20px] font-bold text-[#1B1B1B]">
                    {product.contact.title}
                  </h3>
                  {product.contact.description && (
                    <p className="mt-3">{product.contact.description}</p>
                  )}
                  {product.contact.email && (
                    <a
                      href={`mailto:${product.contact.email}`}
                      className="mt-3 inline-block text-[#1B1B1B] underline"
                    >
                      {product.contact.email}
                    </a>
                  )}
                </div>
              )}

              {product.cta && (
                <div className="mt-12 text-center">
                  <Link
                    href={product.cta.link}
                    className="inline-block px-8 py-3 bg-[#1B1B1B] text-white rounded-full hover:bg-[#333] transition"
                  >
                    {product.cta.text}
                  </Link>
                </div>
              )}
            </>
          ) : (
            product.description && (
              <p className="mt-8 text-center text-[18px] max-w-[800px] mx-auto leading-relaxed">
                {product.description}
              </p>
            )
          )}
        </div>
      </section>
    </main>
  );
}
