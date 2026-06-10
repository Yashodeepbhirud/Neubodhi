import { siteConfig } from "@/lib/seo/site";

export default function manifest() {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f8ff",
    theme_color: "#1B1B1B",
    lang: siteConfig.language,
    icons: [
      {
        src: "/images/shared/NeuBodhi-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
