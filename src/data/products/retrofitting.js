/** NMES / Electric Boat Retrofitting — Figma node 5581:1056 */

export const nmesHero = {
  eyebrow: "ELECTRIC BOAT",
  title: "RETROFITTING",
  image: "/images/retrofitting/hero.png",
  imageAlt: "Solar-equipped electric boat on open water",
};

export const nmesIntro = {
  heading: "What is a",
  headingBold: "NMES",
  body: "The NeoBodhi Marine Electrification System (NMES) is a complete retrofit solution designed to convert conventional fuel-powered boats into intelligent electric vessels. It integrates electric propulsion, advanced battery management, solar-assisted charging, and real-time energy monitoring to deliver clean, efficient marine transportation. By addressing rising fuel costs, environmental concerns, and emission regulations, NMES lets existing vessels transition toward sustainable operation — combining renewable energy with modern marine propulsion to reduce operating costs and cut carbon footprint.",
};

export const nmesWhyChange = {
  badge: "Core Capabilities",
  title: "Why conventional vessels need to change",
  items: [
    {
      title: "Rising Fuel Costs",
      description:
        "Diesel and petrol propulsion makes daily operation expensive and exposes operators to volatile, unpredictable fuel prices.",
    },
    {
      title: "Emission & Compliance",
      description:
        "Tightening environmental regulations and carbon targets put growing pressure on conventional fuel-powered fleets.",
    },
    {
      title: "Costly Fleet Replacement",
      description:
        "Buying new electric vessels outright is capital-intensive and disruptive for operators with boats already in service.",
    },
  ],
};

export const nmesStats = {
  title: "What We Brought To The Product?",
  description:
    "An integrated marine electrification platform combining electric propulsion, smart power management, and renewable energy harvesting for efficient, sustainable vessel operations.",
  stats: [
    {
      value: "80",
      unit: "%",
      text: "Reduction in operating fuel cost during operations",
      variant: "default",
    },
    {
      value: "0",
      unit: "%",
      text: "Operational carbon emission",
      variant: "primary",
    },
    {
      value: "2",
      unit: "kw+",
      text: "Total solar charging capacity",
      variant: "default",
    },
    {
      value: "25",
      unit: "kwh+",
      text: "Total typical onboard battery capacity",
      variant: "default",
    },
  ],
};

export const retrofittingFeaturesSection = {
  heading: nmesStats.title,
  description: nmesStats.description,
  sectionBackgroundImage: "/rectangle23.svg",
  cards: nmesStats.stats,
};

export const nmesApproach = {
  badge: "Core Approach",
  title: "Retrofit, don't replace",
  description:
    "Rather than replacing entire fleets, NMES converts existing boats into intelligent electric vessels — integrating propulsion, storage, solar, and monitoring into one retrofit-ready platform that continuously optimizes energy for clean, efficient operation.",
  items: [
    {
      title: "Integrate",
      description:
        "Electric propulsion, battery storage, and solar fit into existing hulls.",
    },
    {
      title: "Optimize",
      description:
        "Continuous energy management across vessel operation and conditions.",
    },
    {
      title: "Harvest",
      description:
        "Solar-assisted charging extends range and cuts shore dependency.",
    },
    {
      title: "Monitor",
      description:
        "Cloud telemetry for health, performance, and predictive maintenance.",
    },
  ],
};

export const nmesArchitecture = {
  badge: "System Architecture",
  title: "How energy flows through the system",
  description:
    "From solar capture to propulsion, NMES manages the full energy chain — continuously monitored end-to-end.",
  steps: [
    {
      number: "1",
      title: "Solar Array",
      description: "2 kW+ panels capture renewable energy",
    },
    {
      number: "2",
      title: "MPPT Controller",
      description: "Maximizes solar harvest efficiency",
    },
    {
      number: "3",
      title: "Battery + BMS",
      description: "25 kWh+ LiFePO4, health-monitored",
    },
    {
      number: "4",
      title: "Power Distribution",
      description: "Stable delivery to all systems",
    },
    {
      number: "5",
      title: "Electric Motor",
      description: "BLDC / PMSM marine propulsion",
    },
    {
      number: "6",
      title: "Propulsion",
      description: "Clean, efficient thrust",
    },
  ],
};

export const nmesStatement = {
  line1: "The Ultimate Marine Electrification &",
  line2: "Energy Management Design",
  gallery: [
    {
      src: "/images/retrofitting/gallery-1.png",
      alt: "NMES electrical control unit installed on vessel",
    },
    {
      src: "/images/retrofitting/gallery-2.png",
      alt: "NMES team with retrofitted boat on shore",
    },
    {
      src: "/images/retrofitting/gallery-3.png",
      alt: "NMES battery and power electronics modules",
    },
  ],
};

export const nmesCoreModules = {
  badge: "Core System Modules",
  modules: [
    {
      title: "Electric Propulsion Control",
      description:
        "Manages motor speed, torque delivery, and propulsion efficiency — continuously optimizing power output to maximize range and vessel performance.",
    },
    {
      title: "Battery Management System",
      description:
        "Monitors battery health, temperature, voltage, and charging cycles, ensuring safe operation while extending overall battery lifespan.",
    },
    {
      title: "Thermal Management",
      description:
        "Regulates operating temperature across batteries, motors, and power electronics to protect performance, safety, and longevity.",
    },
    {
      title: "Solar Energy Management",
      description:
        "Captures and regulates energy from onboard solar panels, intelligently prioritizing charging and onboard energy distribution.",
    },
    {
      title: "Power Distribution Unit",
      description:
        "Controls power delivery to propulsion, navigation electronics, and auxiliary equipment for stable, reliable operation across all systems.",
    },
    {
      title: "Remote Monitoring Platform",
      description:
        "Delivers real-time vessel health, battery status, charging performance, and operational analytics through a web-based dashboard.",
    },
  ],
};

export const nmesMonitoring = {
  title: "Integrated Renewable Energy & Vessel Monitoring",
  description:
    "NMES combines data from battery systems, electric propulsion units, solar panels, environmental sensors, and onboard electronics to optimize vessel performance. The platform continuously monitors energy generation, storage, and consumption to maximize efficiency and endurance — giving operators actionable insight for maintenance and performance optimization.",
  features: [
    {
      title: "Battery Monitoring System",
      description: "Cell voltage, temperature & health monitoring",
    },
    {
      title: "Solar Power Controller",
      description: "Maximum Power Point Tracking (MPPT)",
    },
    {
      title: "Electric Motor Controller",
      description: "Precision torque & speed control",
    },
    {
      title: "GPS & Telemetry Module",
      description: "Real-time vessel tracking & diagnostics",
    },
    {
      title: "Energy Analytics Platform",
      description: "Cloud-based monitoring & reporting",
    },
  ],
};

export const nmesOutcomes = {
  badge: "Outcomes & Impact",
  title: "Measurable impact for operators",
  description:
    "By converting existing vessels instead of replacing them, operators cut running costs, eliminate direct emissions, and extend daily range — all while keeping their current boats in service.",
  outcomes: [
    {
      title: "Up to 80% lower fuel costs",
      description:
        "Electric propulsion replaces volatile diesel and petrol spend.",
    },
    {
      title: "Zero direct emissions",
      description:
        "Clean operation that meets tightening environmental rules.",
    },
    {
      title: "6–10 hr daily endurance",
      description:
        "Solar-assisted range supports a full operating day.",
    },
    {
      title: "Low-disruption adoption",
      description:
        "Retrofit-ready architecture avoids full vessel replacement.",
    },
  ],
};

export const nmesFuelChart = {
  title: "Operating fuel cost — Conventional vs NMES",
  conventionalLabel: "Conventional fuel",
  conventionalValue: "100%",
  electricLabel: "NMES electric",
  electricValue: "≈ 20%",
  electricBarWidth: "20%",
  footnote:
    "Up to ~80% reduction in operating fuel cost by replacing diesel and petrol with solar-assisted electric propulsion.",
};

export const nmesCta = {
  title: "Built For Clean Marine Operations",
  description:
    "NMES enables commercial operators, ferry services, and maritime programs to electrify existing fleets without full replacement — cutting fuel spend, meeting emissions targets, and extending operational range with solar-assisted electric propulsion.",
  backgroundImage: "/images/retrofitting/cta-bg.png",
  buttonText: "Connect Now",
  buttonLink: "/contact",
};
