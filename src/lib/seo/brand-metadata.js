import { siteConfig } from "@/lib/seo/site";

const FAVICON_PNG = "image/png";

/** Favicon + apple-touch icons that follow prefers-color-scheme. */
export function getSiteIcons() {
  const { lightScheme, darkScheme } = siteConfig.favicon;
  const themed = (url, media) => ({ url, type: FAVICON_PNG, media });

  return {
    icon: [
      themed(lightScheme, "(prefers-color-scheme: light)"),
      themed(darkScheme, "(prefers-color-scheme: dark)"),
    ],
    apple: [
      themed(lightScheme, "(prefers-color-scheme: light)"),
      themed(darkScheme, "(prefers-color-scheme: dark)"),
    ],
  };
}

/** Shared brand meta fields applied site-wide (root layout + every page). */
export function getBrandMetadataFields({ keywords } = {}) {
  return {
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    keywords: keywords ?? siteConfig.defaultKeywords,
    category: "technology",
    referrer: "origin-when-cross-origin",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

/**
 * Merge default brand keywords with page-specific terms (deduped, brand first).
 * @param {string | string[] | undefined} pageKeywords
 */
export function mergeKeywords(pageKeywords) {
  if (!pageKeywords) return siteConfig.defaultKeywords;

  const extra = Array.isArray(pageKeywords) ? pageKeywords : [pageKeywords];
  return [...new Set([siteConfig.name, ...siteConfig.defaultKeywords, ...extra])];
}
