/**
 * Blog posts — static content for SEO and thought leadership.
 * @typedef {{ type: "p" | "h2" | "h3", text: string }} BlogBlock
 * @typedef {{ slug: string, title: string, description: string, publishedAt: string, readingMinutes: number, blocks: BlogBlock[], cta?: { href: string, label: string } }} BlogPost
 */

/** @type {BlogPost[]} */
export const blogPosts = [
  {
    slug: "what-is-an-autonomous-robotic-system",
    title: "What Is an Autonomous Robotic System? A Plain-English Guide",
    description:
      "A practical introduction to autonomous robotic systems — perception, planning, control, and what it takes to deploy them in the real world.",
    publishedAt: "2025-11-15",
    readingMinutes: 7,
    blocks: [
      {
        type: "p",
        text: "An autonomous robotic system is a machine that can sense its environment, make decisions, and act without continuous human control. That sounds simple, but reliable autonomy is one of the hardest problems in engineering because the physical world is unpredictable.",
      },
      {
        type: "p",
        text: "Industrial teams often use the word autonomous to mean anything from basic automation to fully unmanned operation. In practice, most fielded systems sit on a spectrum: semi-autonomous platforms with human oversight, conditionally autonomous systems that hand off in edge cases, and fully autonomous missions in bounded environments.",
      },
      { type: "h2", text: "The core building blocks" },
      {
        type: "p",
        text: "Every autonomous platform combines perception, planning, and control. Perception uses sensors — cameras, lidar, radar, IMUs, encoders — to estimate where the robot is and what is around it. Planning turns that situational awareness into a safe path or task sequence. Control executes motion or actions through motors, thrusters, or actuators with tight timing requirements.",
      },
      {
        type: "p",
        text: "Software ties the stack together. Modern systems add AI for object detection, terrain classification, anomaly detection, and predictive maintenance. But AI alone does not create autonomy. The integration layer — calibration, fail-safes, diagnostics, and operator interfaces — determines whether a demo becomes a product.",
      },
      { type: "h2", text: "Where autonomous robots are used today" },
      {
        type: "p",
        text: "Autonomous systems appear in warehouses, ports, mines, farms, inspection corridors, and maritime routes. Surface vessels, ground vehicles, and fixed industrial cells each impose different constraints: GPS denial, vibration, salt corrosion, regulatory rules, and the cost of failure.",
      },
      {
        type: "p",
        text: "At NeuBodhi, we engineer platforms such as ISACA for autonomous maritime navigation with collision avoidance, GBAS for terrain-aware ground autonomy, and industrial analytics products that keep fleets observable after deployment.",
      },
      { type: "h2", text: "What to look for in an engineering partner" },
      {
        type: "p",
        text: "If you are evaluating robotics engineering services, prioritize teams that think in systems rather than isolated algorithms. Ask how they test edge cases, how operators intervene, how logs support incident review, and how mechanical and electrical design align with software release cycles.",
      },
      {
        type: "p",
        text: "Autonomy is not a feature you bolt on at the end. It is an outcome of disciplined architecture, field testing, and honest scoping of what the machine must do when conditions change.",
      },
    ],
    cta: { href: "/services/robotics", label: "Explore robotics services" },
  },
  {
    slug: "ai-in-industrial-automation",
    title: "AI in Industrial Automation: Real-World Applications",
    description:
      "How computer vision, predictive maintenance, and integrated software platforms are changing industrial automation — with examples from production environments.",
    publishedAt: "2025-12-02",
    readingMinutes: 8,
    blocks: [
      {
        type: "p",
        text: "Industrial automation used to mean fixed logic: sensors trigger actuators, PLCs run predefined sequences, and humans respond when something breaks. AI expands that model by letting systems interpret complex sensor data, detect subtle drift, and support decisions that rule-based logic cannot encode cheaply.",
      },
      { type: "h2", text: "Computer vision on the factory floor" },
      {
        type: "p",
        text: "Vision models can inspect welds, detect leaks, monitor personal protective equipment, and track assets across cameras. The value is not just accuracy in a lab dataset — it is stable performance under changing lighting, occlusions, and camera aging. Production vision systems need versioning, retraining workflows, and clear escalation when confidence drops.",
      },
      {
        type: "p",
        text: "NeuBodhi's SECUREWATCH and ALDDS platforms apply multi-modal sensing — video plus acoustic or telemetry inputs — to industrial safety and leak detection scenarios where missing an event has operational or safety consequences.",
      },
      { type: "h2", text: "Predictive maintenance and fleet intelligence" },
      {
        type: "p",
        text: "Predictive maintenance uses vibration, temperature, load, and runtime patterns to estimate when equipment will degrade. The goal is fewer unplanned outages and better spare-parts planning. Effective programs connect edge acquisition, feature engineering, and dashboards that maintenance teams actually use.",
      },
      {
        type: "p",
        text: "NeuroGen focuses on generator and rotating asset health — anomaly detection, remaining useful life signals, and operational visibility so teams act before failure modes cascade.",
      },
      { type: "h2", text: "Digital twins and operational visibility" },
      {
        type: "p",
        text: "Digital twins unify 3D models with live operational data so planners and control-room staff share one picture of the facility. Ports, plants, and large campuses benefit when asset state, incidents, and workflows appear in a single interface instead of scattered spreadsheets and siloed SCADA views.",
      },
      { type: "h2", text: "Starting with a focused use case" },
      {
        type: "p",
        text: "The most successful industrial AI programs start narrow: one line, one asset class, one measurable KPI. Prove reliability, document integration with existing OT/IT systems, then expand. Custom AI development beats generic tooling when your environment has unusual layouts, legacy equipment, or compliance constraints.",
      },
      {
        type: "p",
        text: "If you are scoping an automation or AI initiative, begin with the operational decision you want to improve — not the model architecture. The right system reduces downtime, risk, or manual review time in a way your team can verify.",
      },
    ],
    cta: { href: "/services/ai", label: "Explore AI services" },
  },
];

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}

export function getAllBlogSlugs() {
  return blogPosts.map((post) => post.slug);
}

export default blogPosts;
