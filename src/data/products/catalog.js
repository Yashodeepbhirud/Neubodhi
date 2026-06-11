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
 * Card media uses dedicated cardImage assets where set; otherwise each product's hero image/video.
 */
export const productCatalog = [
  {
    slug: "isaca",
    name: "ISACA",
    tagline: "Autonomous Surface Vessel",
    description:
      "AI operational autonomous surface vehicle which detected the obstacle in the way with collusion avoidance system",
    href: "/products/isaca",
    ogImage: "/images/isaca/isaca.png",
    media: heroImage(isacaProduct.heroSection.heroImage),
  },
  {
    slug: "securewatch",
    name: "SECUREWATCH",
    tagline: "SECUREWATCH",
    description:
      "AI-powered industrial safety and surveillance platform for real-time monitoring and incident response.",
    href: "/products/securewatch",
    ogImage: "/images/securewatch/hero-section.png",
    media: heroImage(securewatchHeroSection.cardImage),
  },
  {
    slug: "digital-twin",
    name: "JNPA - DIGITAL TWIN",
    tagline: "Battery & energy intelligence",
    description:
      "A unified 3D platform for real-time port operations and asset monitoring",
    href: "/products/digital-twin",
    ogImage: "/images/digital-twin/digital-twin-hero.png",
    media: heroImage(`/images/digital-twin/${digitalTwinData.cardImage}`),
  },
  {
    slug: "neurogen",
    name: "NEUROGEN",
    tagline: "Neural systems platform",
    description:
      "AI-powered predictive maintenance and anomaly detection for real-time asset monitoring",
    href: "/products/neurogen",
    ogImage: "/images/neurogen/neurogen.png",
    media: heroImage(neurogenIntroSection.heroImage),
  },
  {
    slug: "retrofitting",
    name: "ELECTRIC BOAT RETROFITTINGS",
    tagline: "Fleet modernization",
    description:
      "A complete retrofit solution for converting conventional boats into intelligent electric vessels",
    href: "/products/retrofitting",
    media: heroImage(nmesHero.image),
  },
  {
    slug: "gbas",
    name: "GBAS",
    tagline: "Ground-based augmentation",
    description:
      "An autonomous UGV platform for intelligent navigation and mission execution across challenging terrain",
    href: "/products/gbas",
    media: heroImage("/images/gbas/gbas.svg"),
  },
  {
    slug: "aldds",
    name: "ALDDS",
    tagline: "LPG leak detection & monitoring",
    description:
      "An integrated vision and acoustic intelligence platform for real-time LPG leak detection and monitoring",
    href: "/products/aldds",
    ogImage: "/images/aldds/aldds-hero.png",
    media: heroImage(alddsHero.cardImage),
  },
];

export default productCatalog;
