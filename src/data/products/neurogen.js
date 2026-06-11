export const neurogenCapabilities = [
  {
    title: "Predictive Maintenance",
    description:
      "Forecast failures before they happen and act ahead of downtime.",
  },
  {
    title: "Anomaly Detection",
    description: "Spot abnormal behavior in telemetry the moment it appears.",
  },
  {
    title: "RUL Estimation",
    description:
      "Estimate remaining useful life for accurate lifecycle planning.",
  },
  {
    title: "Real-time Monitoring",
    description: "Track power output, voltages, and currents continuously.",
  },
  {
    title: "Data Acquisition",
    description: "Ingest sensor and IoT telemetry from every connected genset.",
  },
  {
    title: "Performance Analytics",
    description: "Turn raw signals into clear performance insight and trends.",
  },
  {
    title: "Real-time Alerts",
    description:
      "Push instant notifications the moment thresholds are breached.",
  },
  {
    title: "Remote Monitoring",
    description: "Supervise distributed gensets from one cloud dashboard.",
  },
];

export const neurogenProductCards = [
  {
    value: "Real-Time",
    text: "Anomaly detection on live telemetry",
    variant: "secondary",
  },
  {
    value: "6+",
    text: "Incidents modules tracking available",
    variant: "primary",
  },
  {
    value: "7",
    text: "Number of active sensors used for tracking",
    variant: "secondary",
  },
  {
    value: "24/7",
    text: "Continuous genset tracking available",
   valueClassName: "tracking-[0.18em]",
  },
];

export const neurogenIntroSection = {
  titlePrefix: "What is a",
  productName: "NeuroGen",
  description:
    "NeuroGen is an advanced platform for predictive maintenance, anomaly detection, and remaining useful life (RUL) estimation across generator sets. It continuously monitors key metrics — power output, line voltages, currents, and other telemetry — and uses IoT connectivity with advanced sensors to detect anomalies in real time, predict potential failures, and estimate equipment lifespan. An intuitive dashboard delivers real-time alerts and performance analytics, while cloud-based remote monitoring enables proactive maintenance scheduling that cuts unplanned downtime and boosts asset reliability.",
  heroImage: "/images/neurogen/neurogen.svg",
};

export const neurogenFeaturesSection = {
  heading: "What We Brought To The Product?",
  description:
    "We turned raw genset telemetry into a predictive decision-support platform. Instead of reacting to breakdowns, teams see anomalies as they emerge, get a remaining-useful-life estimate for every unit, and schedule maintenance proactively — cutting unplanned downtime while improving reliability, efficiency, and the lifespan of critical assets.",
  backgroundImage: "/images/shared/rectangle23.svg",
  cards: neurogenProductCards,
};

export const neurogenShowcaseSection = {
  eyebrow: "Track Genset Data",
  title: "Like Never Before",
  image: "/images/neurogen/dashboard.svg",
  imageAlt: "NeuroGen monitoring dashboard",
    imageClassName: "object-contain",
  caption:
    "NeuroGen monitoring dashboard — live genset telemetry, anomaly flags, and RUL estimates in one view",
};

export const neurogenFlowSteps = [
  {
    number: "01",
    title: "Sense",
    description: "IoT sensors capture power, voltage, current & telemetry",
  },
  {
    number: "02",
    title: "Analyze",
    description: "Performance analytics surface trends and baselines",
  },
  {
    number: "03",
    title: "Predict",
    description: "Models flag anomalies and estimate remaining useful life",
  },
  {
    number: "04",
    title: "Alert",
    description: "Real-time notifications reach the right operators",
  },
  {
    number: "05",
    title: "Schedule",
    description: "Proactive maintenance is planned before failure",
  },
];

export const neurogenArchitectureSection = {
  tag: "How NeuroGen Works?",
  title: "From signal to scheduled action",
  description:
    "NeuroGen closes the loop between live genset telemetry and proactive maintenance — turning raw signals into decisions before failures occur.",
  steps: neurogenFlowSteps,
};

export const neurogenKeyFunctionalities = [
  {
    label: "CORE",
    title: "Core Functionality",
    items: [
      "Predictive Maintenance",
      "Anomaly Detection",
      "Remaining Useful Life (RUL) Estimation",
      "Real-time Monitoring",
    ],
  },
  {
    label: "DATA & ANALYTICS",
    title: "Data & Analytics",
    items: ["Data Acquisition", "Data Analysis", "Performance Analytics"],
  },
  {
    label: "INTERFACE & COMMS",
    title: "UI & Communication",
    items: ["Intuitive Dashboard", "Real-time Alerts", "Remote Monitoring"],
  },
  {
    label: "SYSTEM & INFRA",
    title: "System & Infrastructure",
    items: [
      "IoT Connectivity",
      "Cloud-Based Platform",
      "Security",
      "Proactive Maintenance Scheduling",
    ],
  },
];

export const neurogenCtaSection = {
  backgroundImage: "/images/neurogen/cta.svg",
  title: "Put NeuroGen On Your Genset",
  description:
    "Predictive maintenance, anomaly detection, and remaining-useful-life intelligence — reducing unplanned downtime from day one.",
  buttonText: "Connect Now",
  buttonLink: "/contact",
};
