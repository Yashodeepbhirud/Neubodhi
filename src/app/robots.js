import { siteConfig } from "@/lib/seo/site";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/careers/apply/success"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
