import {
  getOrganizationId,
  getSocialProfileUrls,
  getWebsiteId,
  siteConfig,
} from "@/lib/seo/site";

export function absoluteUrl(path) {
  if (!path) return siteConfig.url;
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": getOrganizationId(),
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(siteConfig.logo),
      caption: `${siteConfig.name} logo`,
    },
    image: absoluteUrl(siteConfig.defaultOgImage),
    description: siteConfig.defaultDescription,
    foundingDate: siteConfig.foundingDate,
    email: siteConfig.contactEmail,
    sameAs: getSocialProfileUrls(),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.locality,
      ...(siteConfig.address.region
        ? { addressRegion: siteConfig.address.region }
        : {}),
      addressCountry: siteConfig.address.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.contactEmail,
      areaServed: siteConfig.address.country,
      availableLanguage: ["English"],
    },
    knowsAbout: siteConfig.knowsAbout,
  };
}

export function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": getWebsiteId(),
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.defaultDescription,
    inLanguage: siteConfig.language,
    publisher: { "@id": getOrganizationId() },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildArticleSchema({ title, description, slug, publishedAt, author }) {
  return {
    "@type": "Article",
    headline: title,
    description,
    author: {
      "@type": "Organization",
      name: author ?? siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.logo),
      },
    },
    datePublished: publishedAt,
    dateModified: publishedAt,
    mainEntityOfPage: absoluteUrl(`/blog/${slug}`),
    url: absoluteUrl(`/blog/${slug}`),
  };
}

export function buildJobPostingSchema(job, slug) {
  return {
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    identifier: {
      "@type": "PropertyValue",
      name: siteConfig.name,
      value: slug,
    },
    hiringOrganization: {
      "@type": "Organization",
      "@id": getOrganizationId(),
      name: siteConfig.name,
      sameAs: siteConfig.url,
      logo: absoluteUrl(siteConfig.logo),
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: siteConfig.address.country,
      },
    },
    employmentType: job.employmentType ?? "INTERN",
    applicantLocationRequirements: {
      "@type": "Country",
      name: siteConfig.address.country,
    },
    directApply: true,
    url: absoluteUrl(`/careers/${slug}`),
  };
}
