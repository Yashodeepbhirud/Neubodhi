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
    seo: {
      title: "ISACA | NeuBodhi",
      description:
        "ISACA is NeuBodhi's autonomous surface vehicle for intelligent maritime navigation, collision avoidance, and real-world deployment.",
    },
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
    seo: {
      title: "SECUREWATCH — AI Industrial Safety Platform | NeuBodhi",
      description:
        "SECUREWATCH is an AI-powered industrial safety and surveillance platform with real-time analytics, incident management, and sensor telemetry.",
    },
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
    seo: {
      title: "JNPA Digital Twin — Port Operations Platform | NeuBodhi",
      description:
        "JNPA Digital Twin is a browser-based 3D platform providing real-time operational visibility of Jawaharlal Nehru Port.",
    },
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
    seo: {
      title: "NeuroGen — Predictive Maintenance & AI Monitoring | NeuBodhi",
      description:
        "NeuroGen is an advanced platform for predictive maintenance, anomaly detection, and remaining useful life estimation across generator sets.",
    },
    media: heroImage(neurogenIntroSection.heroImage),
  },
  {
    slug: "retrofitting",
    name: "ELECTRIC BOAT RETROFITTINGS",
    tagline: "Fleet modernization",
    description:
      "A complete retrofit solution for converting conventional boats into intelligent electric vessels",
    href: "/products/retrofitting",
    seo: {
      title: "Electric Boat Retrofitting — Fleet Electrification | NeuBodhi",
      description:
        "NMES converts conventional fuel-powered boats into intelligent electric vessels with solar-assisted charging, battery management, and real-time monitoring.",
    },
    media: heroImage(nmesHero.image),
  },
  {
    slug: "gbas",
    name: "GBAS",
    tagline: "Ground-based augmentation",
    description:
      "An autonomous UGV platform for intelligent navigation and mission execution across challenging terrain",
    href: "/products/gbas",
    seo: {
      title: "GBAS — Autonomous Ground Vehicle Platform | NeuBodhi",
      description:
        "GBAS is an autonomous unmanned ground vehicle platform for real-time terrain-aware operation and safe off-road autonomy.",
    },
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
    seo: {
      title: "ALDDS — LPG Leak Detection System | NeuBodhi",
      description:
        "ALDDS is an integrated LPG post-filling platform combining industrial vision, acoustic leak detection, and real-time operations monitoring.",
    },
    media: heroImage(alddsHero.cardImage),
  },
];

export default productCatalog;
