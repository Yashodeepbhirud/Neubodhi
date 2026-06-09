import { buildJobPostingSchema } from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/seo/JsonLd";

export function JobPostingJsonLd({ job, slug }) {
  if (!job || !slug) return null;

  const schema = {
    "@context": "https://schema.org",
    ...buildJobPostingSchema(job, slug),
  };

  return <JsonLd data={schema} />;
}
