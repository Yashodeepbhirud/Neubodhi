export const ioclHero = {
  heading: "Data Collection & Leak Detection Platform",
  title: "IOCL",
};

export const ioclSection = {
  title: "what is IOCL?",
  icon: "/icons/dash-icon.svg",
  description:
    "An integrated software stack for LPG cylinder post-filling that fuses industrial vision with acoustic imaging on the production line — recording, synchronising, and reviewing multi-modal data while running real-time acoustic leak detection straight into a central operations dashboard.",
};

export const ioclCoreCapabilities = [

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
  ]


export const keycapabilities = [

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
  ]


export const getunifiedsection = [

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
      title: " A dataset foundation for AI",
      description:
        "Every validated event becomes labelled data for future visual-anomaly models.",
    },
  ]






export const ioclProductHighlight = {
  title: "What We Brought To The Product?",
  description:
    "A snapshot of the platform's existing leak detection range and its active real-time monitoring performance.",
  backgroundImage: "/iocl/stat-card-bg.svg",
  cards: [
    { value: "3", text: "Camera sensors capturing the line" },
    { value: "0–50%", text: "Hz acoustic band monitored" },
    { value: "0–150+", text: "dB leak detection range" },
    { value: "25+", text: "FPS live monitoring pipelines" },
  ],
};


export const ioclHowItWorks = {
  title: "Bring Intelligent Monitoring To Your Line",
  description:
    "Combining visual inspection, acoustic leak detection, and live monitoring for continuous LPG post-filling visibility.",
  backgroundImage: "/iocl/gas-image.png",
  gradientimage: "/iocl/Rectangle-41.svg",
  imageAlt: "gas-image",
  buttonText: "Connect Now",
  buttonLink: "/contact",
};

export const ioclUnifiedPipeline = {
  title: "From Fragmented Checks To A Unified Pipeline",
  description:
    "The platform consolidates long-term data from a single actionable pipeline — surfacing clarity across multiple detection sites and helping teams prioritise meaningful LPG safety work.",
  icon: "/icons/realtime.svg",
  items: [
    {
      title: "Unified Incident Dashboard Pipeline",
      description:
        "All site data in one pane — no switching between tools or manual aggregation.",
    },
    {
      title: "Real-time Logging",
      description:
        "Every event is timestamped and persisted the moment it occurs on any node.",
    },
    {
      title: "Send Data To Partners / Tools",
      description:
        "Native integrations to push events directly into your existing safety management tools.",
    },
    {
      title: "A Database For Your AI",
      description:
        "Structured event data ready for ML model training and predictive leak analysis.",
    },
  ],
};

export const ioclPlatformMetrics = {
  items: [
    { value: "25+", label: "FPS live pipeline" },
    { value: "0–50k", label: "Hz acoustic band" },
    { value: "0–120+", label: "dB detection range)" },
    { value: "10 min", label: "default chunk length" },
  ],
};
