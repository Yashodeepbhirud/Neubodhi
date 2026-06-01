
export const digitalTwinData = {
  title: "Digital Twin",
  heroImage: "digitalTwin.svg",
  section: {
    description:
      "JNPA Digital Twin is a browser-based 3D platform that provides a real-time operational view of the Jawaharlal Nehru Port. It visualizes key port assets—including terminals, vessels, cranes, trucks, gates, roads, and rail links—in a single interactive environment, enabling stakeholders to monitor operations, track movement, and identify congestion efficiently.",
  },
  trackingTechHighlight: {
    tag: "Tech Integration",
    title: "Tracking Tech",
    description:
      "The JNPA Digital Twin combines operational systems and simulated live data to deliver a unified, scalable, and intelligent real-time port view.",
    backgroundImage: "/jnpaDIgitalTwin/jnptTracking.svg",
  },
  keyPlatformFeatures: {
    layout: "platformHighlights",
    heading: "Key Platform Highlights",
    description:
      "A snapshot of the platform's key capabilities, operational scale, and real-time monitoring performance",
    backgroundImage: "/jnpaDIgitalTwin/jnpaLinearGredient.svg",
    cards: [
      {
        value: "6+",
        text: "Core entity types tracked (Ships, Trucks, Cranes, Road. Gate, Rail)",
        variant: "secondary",
      },
      {
        value: "360°",
        text: "Complete port operational visibility",
        variant: "primary",
      },
      {
        value: "1",
        text: "Unified 3D operational port view",
        variant: "secondary",
      },
      {
        value: "24 / 7",
        text: "Continuous port monitoring capability",
        variant: "secondary",
        valueClassName: "text-5xl",
      },
    ],
  },
  wantToTrackPortsCta: {
    backgroundImage: "/jnpaDIgitalTwin/Rectangle43.png",
    title: "Want To Track Ports?",
    description:
      "Built for port operators, planners, and maritime logistics teams",
    buttonText: "Connect Now",
    buttonLink: "/contact",
  },
  capabilities: {
    title: "Core Capabilities",
    items: [
      {
        id: 1,
        icon: "portView",
        title: "Real-time 3D port view",
        description:
          "A live, three-dimensional visual of the entire port scene—terminals, roads, berths—all updating continuously so operators always see the current state at a glance.",
      },
      {
        id: 2,
        icon: "terminalActivity",
        title: "Terminal activity visualization",
        description:
          "Shows which terminal blocks and cranes are active, idle, or busy with cargo handling—making it easy to see resource usage across the port at any moment.",
      },
      {
        id: 3,
        icon: "railRoad",
        title: "Rail and road flow mapping",
        description:
          "Displays the movement of goods and vehicles along internal roads and rail links, including rake positions and any delays or diversions.",
      },
      {
        id: 4,
        icon: "operatorNotification",
        title: "Operator notification overlays",
        description:
          "Important alerts, warnings, and status updates are displayed directly on the 3D scene as overlays, so operators don't need to switch between screens to stay informed.",
      },
      {
        id: 5,
        icon: "VesselTracking",
        title: "Vessel and truck tracking",
        description:
          "Monitors the position and movement of ships and trucks within the port, showing where they are, where they're headed, and their current status.",
      },
      {
        id: 6,
        icon: "GetCongestion",
        title: "Gate congestion monitoring",
        description:
          "Tracks vehicle queues and wait times at entry and exit gates, highlighting bottlenecks so operators can act before congestion spreads.",
      },
      {
        id: 7,
        icon: "eventAlert",
        title: "Event alert cascade",
        description:
          "When one incident occurs (like a gate closure), the system automatically triggers and displays the chain of follow-on effects across the port.",
      },
      {
        id: 8,
        icon: "SecenarioSimulation",
        title: "Scenario-based simulation",
        description:
          "Allows planners to run 'what-if' situations—replaying past events or simulating future ones—to test responses and improve decision-making without affecting live operations.",
      },
    ],
  },

  modules: {
    items: [
    {
      id: 1,
      icon: "vesselTrackingModel",
      title: "Vessel Tracking Model",
      description:
        "Tracks ship positions, berth status, and movement cycles across the port scene. It supports arrival, docking, operation, and departure states so operators can understand vessel flow clearly.",
    },
    {
      id: 2,
      icon: "landsideTrafficModule",
      title: "Landside Traffic Module",
      description:
        "Visualizes trucks, road congestion, gate queues, and cargo rerouting around the terminal. This helps highlight bottlenecks and operational delays on the landside network.",
    },
    {
      id: 3,
      icon: "simulationEngineModule",
      title: "Simulation Engine Module",
      description:
        "Generates structured, repeatable state changes for port entities using deterministic logic. This allows the scene to replay scenarios and later connect to real port feeds.",
    },
    {
      id: 4,
      icon: "terminalActivityModule",
      title: "Terminal Activity Module",
      description:
        "Displays terminal blocks, crane operations, and cargo handling areas in 3D. It gives a clear visual picture of which terminal zones are active and how resources are being used.",
    },
    {
      id: 5,
      icon: "eventCascadeModule",
      title: "Event Cascade Module",
      description:
        "Handles operational incidents such as gate closure, inter-terminal transfers, ITHRO alerts, FOIS exceptions, and operator notifications. It shows how one disruption can trigger a visible chain reaction across port operations.",
    },
    ],
  },
  technologyStack: {
    heading: "How did we built it?",
    items: [
    {
      id: 1,
      title: "Three.js",
      description: "For rendering and 3d environment",
    },
    {
      id: 2,
      title: "WebGL",
      description: "Browser-based graphics rendering",
    },
    {
      id: 3,
      title: "Deterministic Simulation Engine",
      description: "State-based logic for entity movement",
    },
    {
      id: 4,
      icon: "REST / WebSocket",
      description: "Live data feed integration layer",
    },
    {
      id: 5,
      title: "GIS Mapping Layer",
      description: "Geospatial coordinate mapping",
    },
    ],
  },
};