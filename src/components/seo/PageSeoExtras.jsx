import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { JobPostingJsonLd } from "@/components/seo/JobPostingJsonLd";

/**
 * Server-rendered structured data extras for inner pages.
 * @param {{
 *   breadcrumbs?: Array<{ name: string; path: string }>;
 *   job?: object;
 *   jobSlug?: string;
 * }} props
 */
export function PageSeoExtras({ breadcrumbs, job, jobSlug }) {
  return (
    <>
      {breadcrumbs?.length ? <BreadcrumbJsonLd items={breadcrumbs} /> : null}
      {job && jobSlug ? <JobPostingJsonLd job={job} slug={jobSlug} /> : null}
    </>
  );
}
