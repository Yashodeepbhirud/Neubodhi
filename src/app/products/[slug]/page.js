import { notFound } from "next/navigation";
import { getItemBySlug, generateStaticParamsForCategory } from "@/lib/slugs";

export async function generateStaticParams() {
  return generateStaticParamsForCategory("products");
}

export default async function ProductPage({ params }) {
  const { slug } = await params;

  const product = getItemBySlug(slug, "products");

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold">{product.title}</h1>

      {product.description && (
        <p className="mt-4 text-lg">{product.description}</p>
      )}
    </div>
  );
}
