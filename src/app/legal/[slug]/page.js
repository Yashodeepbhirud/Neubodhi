import { notFound } from "next/navigation";
import { getItemBySlug, generateStaticParamsForCategory } from "@/lib/slugs";
import { createMetadata } from "@/lib/seo/create-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export async function generateStaticParams() {
  return generateStaticParamsForCategory("legal");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getItemBySlug(slug, "legal");
  if (!page) return {};

  return createMetadata({
    title: page.title || "Legal | NeuBodhi",
    description: page.description || page.intro?.[0] || "",
    path: `/legal/${slug}`,
  });
}

export default async function LegalSlugPage({ params }) {
  const { slug } = await params;
  const page = getItemBySlug(slug, "legal");

  if (!page) {
    notFound();
  }

  return (
    <>
      <PageSeoExtras
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Legal", path: "/legal" },
          { name: page.title, path: `/legal/${slug}` },
        ]}
      />
    <section className="bg-[#F7F8FB] text-gray-900">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20 py-10 sm:py-16">
        <h1 className="text-4xl sm:text-5xl font-display mb-2">
          {page.title}
        </h1>

        <p className="text-base text-gray-500 mb-6">
          (Last Updated: {page.updated})
        </p>

        <hr className="mb-6 sm:mb-10 border-gray-300" />

        {page.intro?.map((text, i) => (
          <p
            key={i}
            className="text-base sm:text-base font-body leading-7 mb-4"
          >
            {text}
          </p>
        ))}

        <div className="space-y-10 sm:space-y-12 mt-10">
          {page.sections?.map((section, i) => (
            <div key={i}>
              <h2 className="text-2xl font-body font-semibold mb-4">
                {section.title}
              </h2>

              {section.blocks?.map((block, j) => (
                <div key={j} className="mb-4">
                  {block.subtitle && (
                    <p className="text-base sm:text-base font-semibold font-body mb-3">
                      {block.subtitle}
                    </p>
                  )}

                  {block.list && block.list.length > 0 && (
                    <ul className="list-disc pl-6 space-y-2 text-base sm:text-base font-body mb-3">
                      {block.list.map((item, k) => (
                        <li key={k}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {block.text && (
                    <p className="text-base sm:text-base font-body leading-7">
                      {block.text}
                    </p>
                  )}

                  {block.email && (
                    <p className="text-base sm:text-base font-body leading-7">
                      Email:{" "}
                      <a
                        href={`mailto:${block.email}`}
                        className="text-zinc-900 hover:underline font-bold"
                      >
                        {block.email}
                      </a>
                    </p>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}