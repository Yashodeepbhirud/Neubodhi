import { notFound } from "next/navigation";
import { getItemBySlug, generateStaticParamsForCategory } from "@/lib/slugs";

export async function generateStaticParams() {
  return generateStaticParamsForCategory("legal");
}

export default async function LegalSlugPage({ params }) {
  const { slug } = await params;

  const page = getItemBySlug(slug, "legal");

  if (!page) {
    notFound();
  }

  return (
    <section className="bg-[#F7F8FB] text-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">{page.title}</h1>
        <p className="text-gray-500 mb-6">(Last Updated: {page.updated})</p>

        {page.intro?.map((text, i) => (
          <p key={i} className="mb-4 text-gray-700">
            {text}
          </p>
        ))}

        <div className="space-y-10 mt-10">
          {page.sections?.map((section, i) => (
            <div key={i}>
              <h2 className="text-2xl font-semibold mb-3">{section.title}</h2>

              {section.text && <p className="text-gray-700">{section.text}</p>}

              {section.content?.list && (
                <ul className="list-disc pl-6 space-y-2">
                  {section.content.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {section.content?.note && (
                <p className="mt-3 text-gray-600">{section.content.note}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
