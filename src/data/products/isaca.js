/** ISACA product content — used only by /products/isaca (not a shared template). */
const isacaProduct = {
  slug: "isaca",

  heroSection: {
    heroVideo: "/videos/isaca-project-demo-video.mp4",
    heroTitle: "AUTONOMOUS",
    heroSubtitle: "Vessel",
    title: "ISACA",
    year: "2025",
    heroTitle1: "ISACA",
    description:
      "The ISACA Autonomous Surface Vehicle (ASV) is a next-generation unmanned marine platform engineered to operate independently across a wide range of maritime missions.",
    splineUrl:
      "https://my.spline.design/iphone14procopy-qijzJmE1z29lTOuY7tAn5lpi/",
    heroFeatures: [
      {
        title: "GPS-Based Navigation",
        description:
          "GPS-driven localization for intelligent maritime navigation with multi-satellite support.",
      },
      {
        title: "Autopilot-Enabled",
        description:
          "Pre-set waypoints and adaptive course correction for autonomous route execution.",
      },
      {
        title: "Remote Manual Override",
        description:
          "Control from land-based or onboard operator stations when necessary for safety-critical scenarios.",
      },
      {
        title: "Path Optimization Algorithms",
        description:
          "Computes safest and most efficient navigation routes using real-time environmental data.",
      },
      {
        title: "Fail-Safe Redundancy",
        description:
          "Ensures mission continuity through multi-layer fallback systems and redundant hardware.",
      },
      {
        title: "Dead-Reckoning",
        description:
          "INS (Inertial Navigation System) offers 1% distance travelled performance in GPS/GNSSdenied conditions.",
      },
    ],
  },

  showcaseSection: {
    heading: {
      line1: { normal: "The Ultimate", bold: "Autonomous" },
      line2: { bold: "Navigation", normal: "System" },
    },
    pathImage: "/images/group35.svg",
    centerImage: "/images/boat1.svg",
    leftFeatures: [
      {
        title: "Collison Avoidance",
        description:
          "COLREG by International Maritime Organization MARPOL (Marine Pollution)",
      },
      {
        title: "Environmental Compliance",
        description:
          "Noise - Low Noise Level Pollution Prevention - Zero Emission Operating Range - 0°C to 55°C Storage Range - 20°C to 70°C",
      },
    ],
    rightFeatures: [
      {
        title: "Safety Operations of Autonomous Vessels",
        description: "Unmanned Surface Vehicle (USV)",
      },
      {
        title: "Emergency System",
        description:
          "Distress Signals, Shutdown Systems, GPS-Enabled Beacons",
      },
    ],
    highlight: {
      tag: "User Control",
      title: "Real Time Manual Intervention When Needed",
      description:
        "ISACA’s navigation core is built for fully autonomous operations, yet flexible enough to allow manual interventions.",
      backgroundImage: "/images/image7.svg",
    },
  },

  featuresSection: {
    heading: "What We Brought to the Vessel",
    description:
      "Engineering the intelligence, safety, and autonomy behind real-world maritime operations",
    backgroundImage: "/rectangle23.svg",
    cards: [
      {
        value: "32+",
        text: "Sensors mounted on the vessel",
        variant: "secondary",
      },
      {
        value: "4+",
        text: "AI models trained for advance autonomy",
        variant: "primary",
      },
      {
        value: "55 npi",
        text: "Average cruising speed which is around 80-90km",
        variant: "secondary",
      },
      {
        value: "5.12 m",
        text: "Overall length (LOA) of the vessel",
        variant: "secondary",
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
        boatImage: "/images/boat3.svg",
        backgroundImage: "/images/bg1.svg",
        specs: [
          {
            icon: "/icons/chip-fill.svg",
            label: "Visual Sensor",
            range: "Up to 2nm range",
          },
          {
            icon: "/icons/chip-fill.svg",
            label: "Thermal Sensor",
            range: "Up to 2nm range",
          },
          {
            icon: "/icons/chip-fill.svg",
            label: "Radar Detection",
            range: "Up to 5nm range",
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
      tag: "Charge Capacity",
      title: "Last up to 46-55Km straight",
      description:
        "Fully electric propulsion for cleaner and noise-free operations",
    },
    bottom: [
      {
        icon: "/icons/battery1.svg",
        title: "3-4 Hrs",
        description: "Takes time to fully charge the vessel",
      },
      {
        icon: "/icons/battery2.svg",
        title: "BLDC",
        description:
          "The motor type we have integrated in the vessel with 20HP output",
      },
      {
        icon: "/icons/battery3.svg",
        title: "LiFePO4",
        description:
          "batteries 144V (Propulsion battery) 48V (System Battery)",
      },
    ],
  },

  ctaSection: {
    layout: "foreground",
    backgroundImage: "/images/bg2.svg",
    foregroundImage: "/images/boat4.svg",
    title: "Built for NAVY",
    description:
      "Designed to operate with uncompromising strength in the toughest maritime conditions",
    buttonText: "Learn More",
    buttonLink: "/contact",
  },
};

export default isacaProduct;
