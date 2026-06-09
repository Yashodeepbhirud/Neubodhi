import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/seo/JsonLd";

/** Linked Organization + WebSite graph for brand entity recognition on the home page. */
export function HomePageJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [buildOrganizationSchema(), buildWebSiteSchema()],
  };

  return <JsonLd data={schema} />;
}
