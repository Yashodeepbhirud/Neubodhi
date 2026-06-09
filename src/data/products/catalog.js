import isacaProduct from "./isaca";
import { securewatchHeroSection } from "./securewatch";
import { digitalTwinData } from "./digital-twin";
import { nmesHero } from "./retrofitting";
import { alddsHero } from "./aldds";
import { neurogenIntroSection } from "./neurogen";

/** @typedef {{ type: "image" | "video", src: string, fit?: "cover" | "contain" }} ProductListingMedia */

/** @type {(src: string, fit?: "cover" | "contain") => ProductListingMedia} */
const heroImage = (src, fit = "cover") => ({ type: "image", src, fit });

/** @type {(src: string) => ProductListingMedia} */
const heroVideo = (src) => ({ type: "video", src, fit: "cover" });

/**
 * Product listing metadata — each product page owns its own layout and content.
 * Card media uses each product's hero image/video until dedicated listing assets are added.
 */
export const productCatalog = [
  {
    slug: "isaca",
    name: "ISACA",
    tagline: "Autonomous Surface Vessel",
    description:
      "AI operational autonomous surface vessel that detects obstacles in its path with a collision avoidance system.",
    href: "/products/isaca",
    media: heroImage(isacaProduct.heroSection.heroImage),
  },
  {
    slug: "securewatch",
    name: "SECUREWATCH",
    tagline: "SECUREWATCH",
    description:
      "AI-powered industrial safety and surveillance platform for real-time monitoring and incident response.",
    href: "/products/securewatch",
    media: heroImage(securewatchHeroSection.image),
  },
  {
    slug: "digital-twin",
    name: "Digital Twin",
    tagline: "Battery & energy intelligence",
    description:
      "Live digital twin platform for battery and energy systems with telemetry, analytics, and operational visibility.",
    href: "/products/digital-twin",
    media: heroImage(`/jnpaDIgitalTwin/${digitalTwinData.heroImage}`),
  },
  {
    slug: "neurogen",
    name: "Neurogen",
    tagline: "Neural systems platform",
    description:
      "Predictive maintenance and anomaly detection for generator sets with continuous telemetry and RUL intelligence.",
    href: "/products/neurogen",
    media: heroImage(neurogenIntroSection.heroImage),
  },
  {
    slug: "retrofitting",
    name: "Retrofitting",
    tagline: "Fleet modernization",
    description:
      "Integrated marine electrification platform combining electric propulsion, smart power management, and renewable energy harvesting.",
    href: "/products/retrofitting",
    media: heroImage(nmesHero.image),
  },
  {
    slug: "gbas",
    name: "GBAS",
    tagline: "Ground-based augmentation",
    description:
      "End-to-end ground autonomy platform combining perception, terrain assessment, route planning, and vehicle control.",
    href: "/products/gbas",
    media: heroImage("/images/gbas/gbas.svg"),
  },
  {
    slug: "aldds",
    name: "ALDDS",
    tagline: "LPG leak detection & monitoring",
    description:
      "Intelligent post-filling inspection with acoustic leak detection and real-time operational visibility for LPG safety.",
    href: "/products/aldds",
    media: heroImage(alddsHero.image),
  },
];

export default productCatalog;
