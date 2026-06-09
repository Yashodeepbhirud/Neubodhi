export const securewatchHeroSection = {
  eyebrow: "Artificial Intelligence for",
  title: "SECUREWATCH",
  image: "/images/securewatch/hero-section.png",
  cardImage: "/images/securewatch/securewatch.svg",
  imageAlt: "Surveillance AI dashboard",
};

export const securewatchIntroSection = {
  titlePrefix: "What is a",
  productName: "SECUREWATCH",
  description: "AI-Powered Industrial Safety & Surveillance Platform",
};

export const securewatchFeatureTabs = [
  {
    title: "Smart Portal",
    icon: "/images/securewatch/icons/smart-portal-icon.svg",
    image: "/images/securewatch/smart-portal.png",
    description:
      "Securewatch AI v3 is a full-stack, AI-powered surveillance platform that processes multi- camera RTSP feeds in real time using NVIDIA Triton-hosted YOLO models",
  },
  {
    title: "Advanced Modules",
    icon: "/images/securewatch/icons/modules-icon.png",
    image: "/images/securewatch/advanced-modules.png",
    description:
      "It detects safety violations (helmet/hardhat),tracks people and vehicles, recognizes faces, and monitors crane activity for operational safety",
  },
  {
    title: "Stronghold Protection",
    icon: "/images/securewatch/icons/protection-icon.png",
    image: "/images/securewatch/stronghold-protection.png",
    description:
      "The system enables rapid detection, incident logging, and response through automated monitoring, centralized dashboards, alerts, and workflow-driven incident management",
  },
  {
    title: "AI - Human Driven",
    icon: "/images/securewatch/icons/ai-icon.png",
    image: "/images/securewatch/ai-human-driven.png",
    description:
      "Its innovation is continuous 24/7 background AI processing with human-in-the-loop controls for acknowledgement,escalation, and action",
  },
];

export const securewatchFeaturesData = {
  heading: "Key Platform Highlights",
  description:
    "A snapshot of the platform's key capabilities, operational scale, and real-time monitoring performance",
  backgroundImage: "/images/shared/rectangle23.svg",
  cards: [
    {
      value: "3",
      text: "Types of user control roles with vary authorities",
      variant: "secondary",
    },
    {
      value: "6+",
      text: "Incidents modules tracking available",
      variant: "primary",
    },
    {
      value: "7",
      text: "Number of active sensors as of now used for tracking",
      variant: "secondary",
    },
    {
      value: "24/7",
      text: "Continues security surveillance available",
      variant: "secondary",
    },
  ],
};

export const securewatchCoreFeatureDescriptions = {
  "Real-Time Multi-Camera Analytics":
    "Processes multiple RTSP camera feeds in parallel with live AI inference for instant safety and security insights.",
  "Helmet/Hardhat Violation Detection":
    "Detects missing or improper PPE in real time and raises actionable safety violations.",
  "Face Recognition & Attendance":
    "Identifies personnel at entry points and links recognition events to attendance workflows.",
  "License Plate Detection":
    "Reads vehicle plates from camera feeds to support access control and site monitoring.",
  "Crane Utilization Tracking":
    "Monitors crane activity and utilization patterns to improve operational safety and efficiency.",
  "Incident Sync & SOP Workflow":
    "Synchronizes detections into managed incidents with acknowledgement, notes, and SOP-driven actions.",
  "Live Alerts & Notifications":
    "Pushes real-time alerts to operators when violations or anomalies are detected.",
  "Report Export (CSV/Excel/PDF)":
    "Exports incident and analytics data in standard formats for audits and reporting.",
};

export const securewatchCoreFeatures = Object.keys(securewatchCoreFeatureDescriptions);

export const securewatchCoreFeatureItems = securewatchCoreFeatures.map((title) => ({
  title,
  description: securewatchCoreFeatureDescriptions[title],
}));

export const securewatchChatbotSection = {
  eyebrow: "Introducing our own smart",
  title: "Chatbot",
  highlights: [
    "Fast insights gathering",
    "Multi language model",
    "Detailed insights",
    "Fast & precise",
    "Voice inputs",
    "Context-aware detection",
  ],
  image: "/images/securewatch/chatbot.png",
  imageAlt: "SAI chatbot preview",
};

export const securewatchPipelineSection = {
  vision: {
    badge: "How we detect?",
    title: "Vision Inference Pipeline",
    description:
      "Processes RTSP feeds through Triton-hosted YOLO models for person/vehicle/PPE/crane detections. This is the core perception layer that drives all downstream automation",
    image: "/images/securewatch/vision-inference-dashboard.png",
    imageAlt: "Vision inference dashboard",
    stat: {
      icon: "/images/securewatch/icons/camera-icon.png",
      iconAlt: "Camera icon",
      title: "Camera Sensors",
      description: "6 Active as of now",
    },
  },
  incident: {
    badge: "Smart Detect",
    title: "Incident Intelligence Engine",
    description:
      "Synchronizes incidents from violation sources and manages status transitions, acknowledgements, false-positive marking, notes, and SOP/report actions. This converts raw detections into managed operational incidents.",
    stat: {
      icon: "/images/securewatch/icons/settings-icon.png",
      iconAlt: "Settings icon",
      title: "Smart Incidents Management",
      description: "AI based detection with manual interventions",
    },
  },
  sensors: {
    badge: "Multi Sensor System",
    title: "Sensor Telemetry & Monitoring",
    description:
      "Aggregates intrusion, sound, smoke, temperature, and environmental telemetry from multiple sensor types. It adds context beyond vision-only surveillance for stronger safety situational awareness",
    stats: [
      {
        icon: "/images/securewatch/icons/fire-icon.png",
        iconAlt: "Fire icon",
        title: "Fire Detection",
        description: "Protect before cause",
      },
      {
        icon: "/images/securewatch/icons/noise-icon.png",
        iconAlt: "Noise icon",
        title: "Noise Detection",
        description: "Manage noise levels",
      },
      {
        icon: "/images/securewatch/icons/temp-icon.png",
        iconAlt: "Temperature icon",
        title: "Temperature Detection",
        description: "Inform radical activities",
      },
    ],
  },
};

export const securewatchCtaSection = {
  backgroundImage: "/images/securewatch/cta.png",
  title: "Secure Your Organization Now",
  description:
    "Industries, Schools, Hospitals, etc. no matter where you work at, our smart intelligence covers everything",
  buttonText: "Connect Now",
  buttonLink: "/contact",
};

/** @deprecated Use securewatchFeaturesData.cards */
export const securewatchStats = securewatchFeaturesData.cards;

/** @deprecated Use securewatchChatbotSection.highlights */
export const securewatchChatbotHighlights = securewatchChatbotSection.highlights;

/** @deprecated Use securewatchPipelineSection incident block */
export const securewatchPipelineDetails = [
  {
    title: "Smart Detect",
    description: securewatchPipelineSection.incident.description,
  },
  {
    title: "Incident Intelligence Engine",
    description: securewatchPipelineSection.incident.description,
  },
  {
    title: "Sensor Telemetry & Monitoring",
    description: securewatchPipelineSection.sensors.description,
  },
];
