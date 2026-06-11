import { getBrandMetadataFields, mergeKeywords } from "@/lib/seo/brand-metadata";
import { absoluteUrl } from "@/lib/seo/json-ld";
import { siteConfig } from "@/lib/seo/site";

/**
 * Build Next.js Metadata for a route.
 * @param {{
 *   title: string;
 *   description: string;
 *   path: string;
 *   noIndex?: boolean;
 *   image?: string;
 *   keywords?: string | string[];
 * }} options
 */
export function createMetadata({
  title,
  description,
  path,
  noIndex = false,
  image,
  keywords,
}) {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const pageUrl = absoluteUrl(canonicalPath);
  const ogImagePath = image ?? siteConfig.defaultOgImage;
  const ogImageUrl = absoluteUrl(ogImagePath);

  const twitter = {
    card: "summary_large_image",
    title,
    description,
    images: [ogImageUrl],
  };

  if (siteConfig.twitterHandle) {
    twitter.site = siteConfig.twitterHandle;
    twitter.creator = siteConfig.twitterHandle;
  }

  return {
    ...getBrandMetadataFields({ keywords: mergeKeywords(keywords) }),
    title: { absolute: title },
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        [siteConfig.language]: canonicalPath,
      },
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      emails: [siteConfig.contactEmail],
      countryName: siteConfig.address.country,
      images: [
        {
          url: ogImageUrl,
          alt: `${siteConfig.name} — ${title}`,
          ...(ogImagePath.endsWith(".svg")
            ? { type: "image/svg+xml" }
            : ogImagePath.endsWith(".png")
              ? { type: "image/png", width: 1200, height: 630 }
              : {}),
        },
      ],
    },
    twitter,
  };
}
