export const gbasHero = {
  eyebrow: "GROUND BASED AUTONOMOUS SYSTEM",
  title: "GBAS",
  video: "/images/gbas/videos/gbas-hero.mp4",
  contentPosition: "bottom",
  showBottomGradient: true,
};

export const gbasApproachCards = [
  {
    title: "Perceive",
    description:
      "360° real-time perception detects, classifies, and tracks obstacles.",
  },
  {
    title: "Assess",
    description:
      "Terrain is classified drivable, caution, or impassable as it moves.",
  },
  {
    title: "Plan",
    description: "Routes are generated and continuously re-planned around hazards.",
  },
  {
    title: "Oversee",
    description: "Operators keep oversight and can take control at any moment.",
  },
];

export const gbasChallengeCards = [
  {
    title: "Hazardous Terrain",
    description:
      "Operating ground vehicles across rough, unmapped, or hazardous terrain is slow, manpower-intensive, and exposes personnel to real risk.",
  },
  {
    title: "Fragile Teleoperation",
    description:
      "Remote operation demands constant operator attention and a reliable comms link — both of which break down over distance and difficult ground.",
  },
  {
    title: "Obstacles ≠ Drivability",
    description:
      "Conventional autonomy can spot obstacles, but it cannot judge whether the ground itself is actually safe to drive across.",
  },
];

export const gbasProductCards = [
  {
    value: "360",
    unit: "°",
    text: "Continues surround situation awareness",
    variant: "secondary",
  },
  {
    value: "90%",
    text: "Reduction in operator workload",
    variant: "primary",
  },
  {
    value: "6",
    unit: "hr",
    text: "Total endurance it can reach",
    variant: "secondary",
  },
  {
    value: "25",
    unit: "km/h",
    text: "The max autonomous speed",
    variant: "secondary",
  },
];

export const gbasFeaturesSection = {
  heading: "What We Bought To The Product?",
  description:
    "An end-to-end ground autonomy platform developed in-house, combining environment perception, obstacle tracking, terrain assessment, route planning, and vehicle control for safe, reliable operation across challenging terrain.",
  sectionBackgroundImage: "/images/shared/rectangle23.svg",
  cards: gbasProductCards,
};

export const gbasCoreProductFeatures = [
  {
    title: "Autonomous Off-Road Navigation",
    description:
      "Executes missions fully autonomously across unstructured, unprepared, and GPS-degraded terrain, with no predefined road network or continuous teleoperation.",
  },
  {
    title: "Real-Time Environment Perception",
    description:
      "Builds a continuous 3D representation of the surroundings, detecting and classifying obstacles in real time across varying lighting and weather conditions.",
  },
  {
    title: "Terrain Traversability Assessment",
    description:
      "Analyzes ground geometry such as slope, surface roughness, and elevation discontinuities to classify terrain as traversable, caution, or non-traversable before committing to a path.",
  },
  {
    title: "Dynamic Obstacle Tracking",
    description:
      "Performs multi-object detection and tracking with persistent object identities, estimating each obstacle's motion to anticipate its future position.",
  },
  {
    title: "Adaptive Path Re-Planning",
    description:
      "Continuously re-plans local trajectories in response to newly detected obstacles, terrain changes, and route deviations, maintaining a dynamically feasible path.",
  },
  {
    title: "Terrain-Aware Navigation",
    description:
      "Fuses terrain traversability with live obstacle data into a unified cost map, so path selection accounts for ground conditions and not just free space.",
  },
  {
    title: "Onboard Mapping & Localization",
    description:
      "Performs real-time mapping and high-accuracy localization to position the vehicle within its environment, including in GPS-denied or previously unmapped areas.",
  },
  {
    title: "Real-Time Collision Avoidance",
    description:
      "Continuously evaluates collision risk against tracked obstacles and executes evasive maneuvers within the vehicle's kinematic and dynamic limits.",
  },
];

export const gbasArchitectureSteps = [
  { number: "1", title: "Sense", description: "3D sensing + precise positioning" },
  {
    number: "2",
    title: "Perceive",
    description: "Detect, classify & track obstacles",
  },
  {
    number: "3",
    title: "Assess Terrain",
    description: "Drivable / caution / impassable",
  },
  {
    number: "4",
    title: "Map & Localize",
    description: "Consistent map, accurate pose",
  },
  {
    number: "5",
    title: "Plan & Re-plan",
    description: "Safe routes, recomputed live",
  },
  {
    number: "6",
    title: "Control & Drive",
    description: "Execute motion, avoid collisions",
  },
];

export const gbasArchitectureSection = {
  tag: "System Architecture",
  title: "Inside the autonomy stack",
  description:
    "From raw sensing to safe motion — perception, terrain reasoning, planning, and control in one continuously looping framework.",
  steps: gbasArchitectureSteps,
};

export const gbasModules = [
  {
    title: "Perception Engine",
    description:
      "Continuously senses the surroundings to detect, classify, and track obstacles in real time — the environmental awareness required for safe autonomous driving.",
  },
  {
    title: "Terrain Analysis & Traversability",
    description:
      "Classifies the ground ahead as drivable, caution, or impassable — reasoning about whether terrain is safe to cross, not just whether an obstacle is present.",
  },
  {
    title: "Mapping & Localization",
    description:
      "Builds and maintains a map of the environment while keeping the vehicle accurately positioned within it, underpinning route following over unmapped terrain.",
  },
  {
    title: "Mission & Route Planning",
    description:
      "Generates routes and patrol patterns within the vehicle's movement constraints, supporting multi-checkpoint missions that adapt as conditions change.",
  },
  {
    title: "Navigation & Collision Avoidance",
    description:
      "Combines terrain assessment with live obstacle detection and re-plans a safe path in real time, triggering timely avoidance maneuvers around moving obstacles.",
  },
  {
    title: "Command & Control",
    description:
      "Gives operators real-time status, mission monitoring, sensor feeds, and remote intervention — preserving human oversight alongside autonomous operation.",
  },
];

export const gbasCtaSection = {
  backgroundImage: "/images/gbas/cta-bg.svg",
  title: "Built For Autonomous Ground Operations",
  description:
    "Designed for autonomous mobility and persistent ground awareness, the platform supports reconnaissance, patrol, monitoring, and logistics missions across challenging off-road environments.",
  buttonText: "Connect Now",
  buttonLink: "/contact",
};
