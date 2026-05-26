const isaca = {
  slug: "isaca",

  heroSection: {
    heroVideo: "/videos/ISACA PROJECT DEMO VIDEO.mp4",
    heroTitle: "AUTONOMOUS",
    heroSubtitle: "Vessel",
    title: "ISACA",
    description:
      "The ISACA Autonomous Surface Vehicle (ASV) is a next-generation unmanned marine platform engineered to operate independently across a wide range of maritime missions.",
    splineUrl:
      "https://my.spline.design/iphone14procopy-qijzJmE1z29lTOuY7tAn5lpi/",
  },

  autonomousSection: {
    boatImage: "/images/boat1.svg",

    leftFeatures: [
      {
        title: "GPS-Based Navigation",
        description:
          "GPS-driven localization for intelligent maritime navigation",
      },
      {
        title: "Autopilot-Enabled",
        description: "Pre-set waypoints and adaptive course correction",
      },
      {
        title: "Remote Manual Override",
        description:
          "Control from land-based or onboard operator stations when necessary",
      },
    ],

    rightFeatures: [
      {
        title: "Path Optimization Algorithms",
        description: "Computes safest and most efficient navigation routes",
      },
      {
        title: "Fail-Safe Redundancy",
        description: "Ensures mission continuity through fallback systems",
      },
      {
        title: "Dead-Reckoning",
        description: "Maintains navigation accuracy in GPS-denied environments",
      },
    ],

    userControl: {
      tag: "User Control",
      title: "Manual Override Capability",
      description: "Operators can instantly take control whenever required.",
      backgroundImage: "/images/boat2.svg",
    },
  },

  featuresSection: {
    heading: "Advanced Capabilities",
    description: "Enterprise-grade autonomous system",

    cards: [
      {
        value: "99%",
        text: "System Accuracy",
        variant: "primary",
      },
      {
        value: "AI",
        text: "Decision Engine",
        variant: "secondary",
      },
    ],
  },

  capabilitiesSection: {
    topCards: [
      {
        tag: "Navigation",
        title: "Smart Navigation Engine",
        description: "AI-powered route planning and obstacle avoidance.",
        highlight: "Real-Time Routing",
        icons: ["/icons/gps.svg", "/icons/radar.svg"],
      },
    ],

    center: {
      tag: "Capabilities",
      title: "Built For Autonomous Operations",
      description: "Advanced sensor fusion and navigation intelligence.",
    },

    bottom: [
      {
        icon: "/icons/ai.svg",
        title: "AI",
        description: "Artificial Intelligence",
      },
      {
        icon: "/icons/radar.svg",
        title: "Radar",
        description: "Obstacle Detection",
      },
      {
        icon: "/icons/gps.svg",
        title: "GPS",
        description: "Precision Navigation",
      },
    ],
  },

  navySection: {
    backgroundImage: "/images/Bg2.svg",
    boatImage: "/images/boat4.svg",
    title: "Built for NAVY",
    description: "Designed for extreme maritime conditions.",
    buttonText: "Connect Now",
    buttonLink: "/contact",
  },
};

export default isaca;
