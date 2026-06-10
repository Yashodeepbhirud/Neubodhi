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
        src: siteConfig.favicon.lightScheme,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
