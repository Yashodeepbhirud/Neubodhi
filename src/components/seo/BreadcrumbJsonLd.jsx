import { buildBreadcrumbSchema } from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/seo/JsonLd";

/**
 * @param {{ items: Array<{ name: string; path: string }> }} props
 */
export function BreadcrumbJsonLd({ items }) {
  if (!items?.length) return null;

  const schema = {
    "@context": "https://schema.org",
    ...buildBreadcrumbSchema(items),
  };

  return <JsonLd data={schema} />;
}
