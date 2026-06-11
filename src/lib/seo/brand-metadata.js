import { siteConfig } from "@/lib/seo/site";

/** Icon is set by FaviconHeadScript (theme-aware). SSR icon would stick on refresh in Firefox. */
export function getSiteIcons() {
  return {
    apple: { url: siteConfig.favicon.light, type: siteConfig.favicon.type },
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
