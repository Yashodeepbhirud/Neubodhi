/** Verified site constants — do not invent URLs or copy not backed by project data. */
export const siteConfig = {
  name: "NeuBodhi",
  legalName: "NeuBodhi",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://neubodhi.in",
  locale: "en_IN",
  language: "en-IN",
  defaultDescription:
    "NeuBodhi drives innovation in AI and robotics to solve complex engineering challenges and advance technology.",
  /** PNG logo for Open Graph / link previews (SVG is not supported by most chat apps) */
  defaultOgImage: "/images/shared/neubodhi-logo.png",
  logo: "/images/shared/NeuBodhi-logo.svg",
  /** Theme-aware favicons — dark mark on light UI, light mark on dark UI */
  favicon: {
    lightScheme: "/images/shared/neubodhi-logo.png",
    darkScheme: "/images/shared/neubodhi-logo1.png",
  },
  foundingDate: "2023",
  contactEmail: "sarvesh.devi@neubodhi.in",
  /** City from careers listings — no street address in project data */
  address: {
    locality: "Pune",
    country: "IN",
  },
  /** Verified social profiles (also linked in footer) */
  socialProfiles: {
    linkedin: "https://www.linkedin.com/company/neubodhi/",
    youtube: "https://www.youtube.com/@NeuBodhi",
  },
  /** Set when an official X/Twitter handle is confirmed */
  twitterHandle: undefined,
  /** Entity topics — supports brand + topical relevance in Organization schema */
  knowsAbout: [
    "Artificial Intelligence",
    "Robotics",
    "Autonomous Systems",
    "Industrial Automation",
    "Maritime Technology",
    "Predictive Maintenance",
  ],
  /** Default meta keywords — brand first; Google largely ignores, Bing may use lightly */
  defaultKeywords: [
    "NeuBodhi",
    "NeuBodhi AI",
    "NeuBodhi robotics",
    "artificial intelligence",
    "robotics",
    "autonomous systems",
    "industrial automation",
    "engineering",
    "Pune",
    "India",
  ],
};

export function getOrganizationId() {
  return `${siteConfig.url}/#organization`;
}

export function getWebsiteId() {
  return `${siteConfig.url}/#website`;
}

export function getSocialProfileUrls() {
  return Object.values(siteConfig.socialProfiles).filter(Boolean);
}
