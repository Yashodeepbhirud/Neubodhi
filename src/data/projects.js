const projects = [
  {
    slug: "isaca",

    heroSection: {
      heroVideo: "/videos/ISACA PROJECT DEMO VIDEO.mp4",
      heroTitle: "AUTONOMOUS",
      heroSubtitle: "Vessel",
      title: "ISACA",
      year: "2025",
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
      ],
    },

    showcaseSection: {
      heading: {
        line1: { normal: "The Ultimate", bold: "Autonomous" },
        line2: { bold: "Navigation", normal: "System" },
      },
      pathImage: "/images/Group 35.svg",
      centerImage: "/images/boat1.svg",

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
          description:
            "Computes safest and most efficient navigation routes",
        },
        {
          title: "Fail-Safe Redundancy",
          description:
            "Ensures mission continuity through fallback systems",
        },
        {
          title: "Dead-Reckoning",
          description:
            "Maintains navigation accuracy in GPS-denied environments",
        },
      ],

      highlight: {
        tag: "User Control",
        title: "Manual Override Capability",
        description:
          "Operators can instantly take control whenever required.",
        backgroundImage: "/images/boat2.svg",
      },
    },

    featuresSection: {
      heading: "Advanced Capabilities",
      description: "Enterprise-grade autonomous system",
      backgroundImage: "/Rectangle 23.svg",
      cards: [
        { value: "99%", text: "System Accuracy", variant: "primary" },
        { value: "AI", text: "Decision Engine", variant: "secondary" },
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

    ctaSection: {
      backgroundImage: "/images/Bg2.svg",
      foregroundImage: "/images/boat4.svg",
      title: "Built for NAVY",
      description: "Designed for extreme maritime conditions.",
      buttonText: "Connect Now",
      buttonLink: "/contact",
    },
  },

  {
    slug: "surveillance-ai",

    heroSection: {
      heroVideo: "/videos/surveillance.mp4",
      heroTitle: "SURVEILLANCE AI",
      heroSubtitle: "Smart Monitoring System",
      title: "Surveillance AI",
      year: "2025",
      description:
        "Real-time AI-based monitoring system for comprehensive security coverage with intelligent threat detection and automated alert protocols.",
      splineUrl: "",
      heroFeatures: [
        {
          title: "Object Detection",
          description:
            "AI-powered real-time tracking system using deep learning models for precise identification.",
        },
        {
          title: "Threat Analysis",
          description:
            "Automatic anomaly detection engine that classifies and prioritizes security events.",
        },
        {
          title: "Multi-Camera Fusion",
          description:
            "Unified monitoring across multiple camera feeds with cross-view tracking.",
        },
        {
          title: "Automated Alerts",
          description:
            "Instant notification system triggered by detected anomalies and security breaches.",
        },
      ],
    },

    showcaseSection: {
      heading: {
        line1: { normal: "Intelligent", bold: "Surveillance" },
        line2: { bold: "Monitoring", normal: "Platform" },
      },
      pathImage: "/images/Group 35.svg",
      centerImage: "/images/surveillance.svg",

      leftFeatures: [
        {
          title: "Object Detection",
          description: "AI-powered real-time tracking system.",
        },
        {
          title: "Face Recognition",
          description: "Biometric identification for access control.",
        },
      ],

      rightFeatures: [
        {
          title: "Threat Analysis",
          description: "Automatic anomaly detection engine.",
        },
        {
          title: "Behavioral Analytics",
          description: "Pattern recognition for suspicious activity.",
        },
      ],

      highlight: {
        tag: "Monitoring",
        title: "Intelligent Surveillance",
        description: "24/7 monitoring with AI-based insights.",
        backgroundImage: "/images/surveillance-bg.svg",
      },
    },

    featuresSection: {
      heading: "AI Capabilities",
      description: "Advanced surveillance intelligence.",
      backgroundImage: "/Rectangle 23.svg",
      cards: [
        { value: "AI", text: "Detection", variant: "primary" },
        { value: "24/7", text: "Monitoring", variant: "secondary" },
      ],
    },

    capabilitiesSection: {
      topCards: [],
      center: {},
      bottom: [],
    },

    ctaSection: {
      backgroundImage: "/images/surveillance-bg.svg",
      foregroundImage: "/images/surveillance.svg",
      title: "Security System",
      description: "AI-powered surveillance platform.",
      buttonText: "Connect Now",
      buttonLink: "/contact",
    },
  },

  {
    slug: "battery-digital-twin",

    heroSection: {
      heroVideo: "/videos/battery.mp4",
      heroTitle: "BATTERY DIGITAL TWIN",
      heroSubtitle: "Energy Intelligence System",
      title: "Battery Digital Twin",
      year: "2025",
      description:
        "Predictive battery lifecycle system that monitors cell health, forecasts degradation, and optimizes charging strategies in real time.",
      splineUrl: "",
      heroFeatures: [
        {
          title: "Health Prediction",
          description:
            "AI-based battery lifecycle prediction using electrochemical models and telemetry data.",
        },
        {
          title: "Real-Time Monitoring",
          description:
            "Live energy performance tracking with cell-level granularity and thermal mapping.",
        },
        {
          title: "Charge Optimization",
          description:
            "Adaptive charging algorithms that extend battery lifespan and reduce degradation.",
        },
        {
          title: "Fault Detection",
          description:
            "Early warning system for cell imbalance, overheating, and capacity loss.",
        },
      ],
    },

    showcaseSection: {
      heading: {
        line1: { normal: "Advanced", bold: "Battery" },
        line2: { bold: "Digital Twin", normal: "Platform" },
      },
      pathImage: "/images/Group 35.svg",
      centerImage: "/images/battery.svg",

      leftFeatures: [
        {
          title: "Health Prediction",
          description: "AI-based battery lifecycle prediction.",
        },
        {
          title: "Thermal Management",
          description: "Real-time thermal monitoring and control.",
        },
      ],

      rightFeatures: [
        {
          title: "Real-Time Monitoring",
          description: "Live energy performance tracking.",
        },
        {
          title: "Degradation Analysis",
          description: "Capacity fade and aging pattern detection.",
        },
      ],

      highlight: {
        tag: "Battery Analytics",
        title: "Digital Twin Platform",
        description: "Predictive maintenance and monitoring.",
        backgroundImage: "/images/battery-bg.svg",
      },
    },

    featuresSection: {
      heading: "Energy Intelligence",
      description: "Battery optimization system.",
      backgroundImage: "/Rectangle 23.svg",
      cards: [
        { value: "AI", text: "Prediction", variant: "primary" },
        { value: "Live", text: "Monitoring", variant: "secondary" },
      ],
    },

    capabilitiesSection: {
      topCards: [],
      center: {},
      bottom: [],
    },

    ctaSection: {
      backgroundImage: "/images/battery-bg.svg",
      foregroundImage: "/images/battery.svg",
      title: "Energy System",
      description: "Smart battery intelligence platform.",
      buttonText: "Connect Now",
      buttonLink: "/contact",
    },
  },
];

export default projects;
