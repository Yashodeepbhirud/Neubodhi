import { siteConfig } from "@/lib/seo/site";

export default function manifest() {
  const { light, dark } = siteConfig.favicon;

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
      { src: light, sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: dark, sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
