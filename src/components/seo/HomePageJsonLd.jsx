import { buildWebSiteSchema } from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/seo/JsonLd";

/** WebSite schema on the home page (Organization is in root layout). */
export function HomePageJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    ...buildWebSiteSchema(),
  };

  return <JsonLd data={schema} />;
}
