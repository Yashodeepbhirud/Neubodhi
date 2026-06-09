/** ISACA product content — used only by /products/isaca (not a shared template). */
const isacaProduct = {
  slug: "isaca",

  heroSection: {
    heroVideo: "/images/isaca/videos/isaca-project-demo-video.mp4",
    heroTitle: "AUTONOMOUS",
    heroSubtitle: "Vessel",
    title: "ISACA",
    year: "2025",
    heroTitle1: "ISACA",
    heroImage: "/images/isaca/isaca.svg",
    description:
      "The ISACA Autonomous Surface Vehicle (ASV) is a next-generation unmanned marine platform engineered to operate independently across a wide range of maritime missions.",
    boatImage: "/images/isaca/vessel-sensor-suite.svg",
    boatImage5: "/images/isaca/hero-vessel-accent.svg",
    heroFeatures: [
      {
        title: "Autonomous Mission Execution",
        description:
          "GPS-driven localization for intelligent maritime navigation",
      },
      {
        title: "COLREGs-Compliant Navigation",
        description: "Pre-set waypoints and adaptive course correction",
      },
      {
        title: "Real-Time Obstacle Avoidance",
        description:
          "Control from land-based or onboard operator stations when necessary",
      },
      {
        title: "Remote Manual Override",
        description:
          "Incorporates terrain data, marine traffic, and environmental conditions to compute the most efficient and safest navigation path",
      },
      {
        title: "Fail-Safe Mission Recovery",
        description:
          "Ensure mission continuity through intelligent error correction and fallback systems",
      },
      {
        title: "Continuous Situational Awareness",
        description:"INS(Inertial Navigation System) offers 1% distance travelled performace in GPS/GNSS denied conditions"
      },
    ],
  },

  showcaseSection: {
    heading: {
      line1: { normal: "The Ultimate", bold: "Autonomous" },
      line2: { bold: "Navigation", normal: "System" },
    },
    pathImage: "/images/isaca/navigation-route-path.svg",
    centerImage: "/images/isaca/navigation-center-vessel.svg",
    leftFeatures: [
      {
        title: "Collision Avoidance",
        description:
          "COLREG by International Maritime Organization MARPOL (Marine Pollution)",
      },
      {
        title: "Environmental Compliance",
        description:
          "Noise - Low Noise Level.\nPollution Prevention - Zero Emission.\nOperating Range - 0°C to 55°C.\nStorage Range - 20°C to 70°C",
      },
    ],
    rightFeatures: [
      {
        title: "Safety Operations of Autonomous Vessels",
        description: "Unmanned Surface Vehicle (USV)",
      },
      {
        title: "Emergency System",
        description: "Distress Signals, Shutdown Systems, GPS-Enabled Beacons",
      },
    ],
    highlight: {
      tag: "User Control",
      title: "Human Oversight with Seamless Control Transfer",
      description:
        "ISACA's navigation core is built for fully autonomous operations, yet flexible enough to allow manual interventions",
      backgroundImage: "/images/isaca/human-oversight-background.svg",
    },
  },

  featuresSection: {
    heading: "What We Brought to the Vessel",
    description:
      "Engineering the intelligence, safety, and autonomy behind real-world maritime operations",
    sectionBackgroundImage: "/images/shared/rectangle23.svg",
    cards: [
      {
        value: "360°",
        text: "Continuous monitoring using radar",
        variant: "primary",
      },
      {
        value: "20",
        unit: "km",
        text: "Long-range maritime target detection",
      },
      {
        value: "100+",
        text: "Navigation decisions aligned with maritime collision regulations",
      },
      {
        value: "90%",
        text: "Autonomous decision support and navigation",
      },
    ],
  },

  capabilitiesSection: {
    hideTopVisualOnMobile: true,
    topCards: [
      {
        tag: "Sensor Suite",
        title: "Multi Sensor Integration",
        description:
          "A robust mix of Radar and Infra-red/RGB cameras that continuously scans the environment to detect obstacles and gather real-time data.",
        boatImage: "/images/isaca/vessel-sensor-suite.svg",
        specs: [
          {
            icon: "/images/isaca/icons/chip-fill.svg",
            label: "Visual Sensor",
            range: "Up to 2nm range",
          },
          {
            icon: "/images/isaca/icons/chip-fill.svg",
            label: "Thermal Sensor",
            range: "Up to 3km range",
          },
          {
            icon: "/images/isaca/icons/chip-fill.svg",
            label: "Radar Detection",
            range: "5nm+ range",
          },
        ],
      },
    ],
    center: [
      {
        tag: "Autonomous Navigation",
        title: "Environmental Detection",
        description:
          "Enables the boat to move without human input by sensing its surroundings, planning routes to waypoints, and dynamically replanning when obstacles appear.",
        distance: "2-5 nautical miles",
      },
      {
        tag: "Override",
        title: "Autonomous With Override",
        description:
          "The boat runs autonomously but can be instantly taken over using the remote joystick if a collision risk or replanning failure occurs.",
        control: "Take control when needed",
      },
    ],
    chargeCapacity: {
      tag: "Autonomous Navigation",
      title: "Last up to 46-55Km straight",
      description:
        "Fully electric propulsion for cleaner and noise-free operations",
    },
    bottom: [
      {
        icon: "/images/isaca/icons/engine-outboard-icon.svg",
        title: "300 HP",
        description: "Mercury OBM Combabilities",
      },
      {
        icon: "/images/isaca/icons/engine-bldc-icon.svg",
        title: "BLDC",
        description:
          "The motor type we have integrated in the vessel with 20HP output",
      },
      {
        icon: "/images/isaca/icons/speed.svg",
        title: "20 Knots",
        description: "Autonomous speed could reach up to ",
      },
    ],
  },

  ctaSection: {
    layout: "foreground",
    backgroundImage: "/images/isaca/cta-background.svg",
    foregroundImage: "/images/isaca/cta-vessel-foreground.svg",
    title: "Built for Maritime Operations",
    description:
      "Enables autonomous maritime surveillance, monitoring, and vessel operations across coastal, inland, and offshore environments",
    buttonText: "Learn More",
    buttonLink: "/contact",
  },
};

export default isacaProduct;
