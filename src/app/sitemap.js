import { siteConfig } from "@/lib/seo/site";
import { getAllSitemapRoutes } from "@/lib/seo/routes";

export default function sitemap() {
  const lastModified = new Date();

  return getAllSitemapRoutes().map(({ path, changeFrequency, priority }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
