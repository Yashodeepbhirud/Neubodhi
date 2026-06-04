export const alddsHero = {
  heading: "Data Collection & Leak Detection Platform",
  title: "ALDDS",
  description:
    "Enhancing LPG safety through intelligent post-filling inspection, acoustic leak detection, and real-time operational visibility",
  image: "/aldds/aldds-hero.png",
  imageAlt: "ALDDS platform dashboard on production hardware",
};

export const alddsIntro = {
  titlePrefix: "What is a",
  productName: "ALDDS",
  description:
    "An integrated software stack for LPG cylinder post-filling that fuses industrial vision with acoustic imaging on the production line — recording, synchronising, and reviewing multi-modal data while running real-time acoustic leak detection straight into a central operations dashboard.",
};

export const alddsCoreCapabilities = [
  {
    title: "Capture",
    description:
      "Capture synchronised industrial vision and acoustic imaging data from LPG cylinder production lines.",
  },
  {
    title: "Detect",
    description:
      "Perform real-time acoustic leak detection and instantly identify potential cylinder defects.",
  },
  {
    title: "Operate",
    description:
      "Monitor, review, and manage all operations through a centralised intelligence dashboard.",
  },
];

export const alddsKeyCapabilities = [
  {
    title: "Multi-Camera Data Recording",
    description:
      "Synchronised capture across three camera sensors — frames plus acoustic video and soundmaps — chunked and stored for review and training.",
  },
  {
    title: "Acoustic Leak Detection",
    description:
      "Soundmaps overlaid on the video stream with configurable ROI and dB min/max thresholds flag leak candidates automatically.",
  },
  {
    title: "Live Operations Dashboard",
    description:
      "A real-time feed of anomaly counters, trend charts and reports, with authentication and user management.",
  },
  {
    title: "Anomaly Notifications",
    description:
      "Leak and anomaly events are pushed to the dashboard the moment they are detected, with imagery attached.",
  },
];

export const alddsUnifiedCapabilities = [
  {
    title: "Unified sensor-to-dashboard pipeline",
    description:
      "Manual recording, spreadsheets and ad-hoc video review collapse into one deployable system.",
  },
  {
    title: "Real-time leak flagging",
    description:
      "Acoustic anomalies surface the moment they cross ROI and decibel thresholds — no waiting on spot checks.",
  },
  {
    title: "Trend visibility across shifts",
    description:
      "Anomaly counters and reports roll up across today, this week and this month for supervisors.",
  },
  {
    title: "A dataset foundation for AI",
    description:
      "Every validated event becomes labelled data for future visual-anomaly models.",
  },
];

export const alddsProductHighlight = {
  heading: "What We Brought To The Product?",
  description:
    "A snapshot of the platform's existing leak detection range and its active real-time monitoring performance.",
  sectionBackgroundImage: "/rectangle23.svg",
  cards: [
    {
      value: "3",
      text: "Camera sensors capturing the line",
      variant: "secondary",
    },
    {
      value: "0–50%",
      text: "Hz acoustic band monitored",
      variant: "primary",
    },
    {
      value: "0–150+",
      text: "dB leak detection range",
      variant: "secondary",
    },
    {
      value: "25+",
      text: "FPS live monitoring pipelines",
      variant: "secondary",
    },
  ],
};

export const alddsShowcase = {
  title: "Automated Detection & Data Capture",
  caption:
  "From Detection to Insight: How the System Captures, Processes, and Analyzes Critical Safety Data",
  image: "/aldds/aldds-dashboard.png",
  imageAlt: "ALDDS operations dashboard",
  caption:
    "From Detection to Insight: How the System Captures, Processes, and Analyzes Critical Safety Data",
};

export const alddsCta = {
  title: "Bring Intelligent Monitoring To Your Line",
  description:
    "Combining visual inspection, acoustic leak detection, and live monitoring for continuous LPG post-filling visibility.",
  backgroundImage: "/aldds/gas-image.png",
  buttonText: "Connect Now",
  buttonLink: "/contact",
};

export const alddsPlatformMetrics = {
  items: [
    { value: "25+", label: "FPS live pipeline" },
    { value: "0–50k", label: "Hz acoustic band" },
    { value: "0–120+", label: "dB detection range" },
    { value: "10 min", label: "default chunk length" },
  ],
};
