import Link from "next/link";

export default function Features() {
  return (
    <section className="bg-[#F7F8FB] text-gray-900">
      <div className="max-w-8xl mx-auto px-5 sm:px-6 lg:px-20 py-8 sm:py-16">
        
        {/* Page Title */}
        <h1 className="text-3xl sm:text-4xl font-normal font-['Orbitron'] mb-2">
          Neubodhi - Features & Capabilities
        </h1>

        <p className="text-base text-gray-500 mb-3 sm:mb-6">
          (Last Updated: Dec 2025)
        </p>

        <hr className="mb-6 sm:mb-10 border-gray-300" />

        {/* Intro */}
        <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-4">
          Engineering intelligent systems across AI, robotics, autonomy, 
          and electric platforms—built for real-world deployment.
        </p>

        <p className="text-zinc-900 text-sm sm:text-base font-normal font-['Exo_2'] leading-6 mb-12">
          At NeuBodhi, our work focuses on developing robust, reliable, and intelligent engineering systems. 
          Every capability we build is driven by research, tested in real conditions, 
          and designed to perform where reliability is critical.
        </p>

        {/* Content */}
        <section className="space-y-6 sm:space-y-10 pb-5">
          <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10">
            Our Core Capabilities
          </h2>

          <div>
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              Autonomous Navigation & Control
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              We design navigation intelligence that enables platforms to operate safely, accurately, 
              and independently in complex environments:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mb-4">
              <li>GPS- and IMU-based localization</li>
              <li>Multi-sensor fusion for precise positioning</li>
              <li>Real-time path planning and control logic</li>
              <li>Obstacle detection and avoidance</li>
              <li>Fail-safe modes and manual override support</li>
            </ul>
          </div>

          <div>
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              AI & Machine Learning Intelligence
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              Our AI systems are built to solve real engineering problems, not just demonstrate algorithms:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-[16px] mb-4">
              <li>Predictive analytics and anomaly detection</li>
              <li>Remaining Useful Life (RUL) estimation</li>
              <li>Data-driven decision support systems</li>
              <li>Model optimization for real-time environments</li>
              <li>Scalable AI architectures for long-term deployment</li>
            </ul>
          </div>

          <div >
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              Robotics & Embedded Systems
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              We develop tightly integrated hardware–software systems optimized for performance and reliability:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mb-4">
              <li>Embedded control systems</li>
              <li>Sensor integration and communication</li>
              <li>Low-latency real-time processing</li>
              <li>Hardware-aware software design</li>
              <li>System-level diagnostics and monitoring</li>
            </ul>
          </div>

          <div >
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              Predictive Diagnostics & Monitoring
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              We enable proactive system health monitoring to reduce downtime and improve operational safety:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-[16px] mb-4">
              <li>Real-time telemetry and data pipelines</li>
              <li>Predictive maintenance algorithms</li>
              <li>Early fault detection and alerts</li>
              <li>Health dashboards and reporting</li>
              <li>Long-term performance tracking</li>
            </ul>
          </div>

          <div >
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              Electric & Energy Systems
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              Our electric systems are designed for efficiency, safety, and intelligent energy management:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mb-4">
              <li>Electric propulsion integration</li>
              <li>Battery management and health monitoring</li>
              <li>Energy optimization strategies</li>
              <li>Thermal and safety management</li>
              <li>EV-ready system architectures</li>
            </ul>
          </div>

          <div >
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              System Integration & Control
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              We focus on building unified systems where software, hardware, and intelligence operate seamlessly together:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mb-4">
              <li>End-to-end system architecture</li>
              <li>Communication protocols and interfaces</li>
              <li>Secure data flow and control logic</li>
              <li>Modular and scalable design</li>
              <li>Integration with existing platforms</li>
            </ul>
          </div>

          <div >
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              What We Brought to the Platform
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              Key systems and intelligence engineered by NeuBodhi.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mb-4">
              <li>32+ sensors integrated for real-time situational awareness</li>
              <li>Multi-layer sensor fusion enabling precise navigation and control</li>
              <li>AI-driven diagnostics for predictive maintenance and anomaly detection</li>
              <li>Unified telemetry systems for live monitoring and analytics</li>
              <li>Fail-safe and redundancy logic for mission-critical reliability</li>
            </ul>
          </div>

          <div >
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              Built for Reliability and Safety
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              Every system we build is designed with reliability at its core.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mb-4">
              <li>Engineering-led development and validation</li>
              <li>Redundancy and fault-tolerant design principles</li>
              <li>Designed for harsh and unpredictable operating conditions</li>
              <li>Secure handling of system data</li>
              <li>Long-term stability and maintainability</li>
            </ul>
          </div>

          <div >
            <h2 className="text-2xl font-semibold font-['Exo_2'] mb-4">
              Contact Us
            </h2>

            <p className="text-base font-['Exo_2'] mb-4">
              If you have questions regarding these Features & Capabilities, please contact:
            </p>
            <span className="font-medium font-['Exo_2']">
              Email: {" "}
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=sales@accurateic.in"
                  target="_blank"
                  className="text-zinc-900 hover:underline font-bold"
                >
                  sales@accurateic.in
                </a>
            </span>
          </div>
        </section>

        {/* Button */}
        <Link href="/AboutUs">
          <button className="group relative flex items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
            <span className="text-xl font-normal font-['Exo_2'] pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
              Learn More
            </span>
            <span className="text-xl font-normal font-['Exo_2'] absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
              ➜
            </span>
          </button>
        </Link>

      </div>
    </section>
  );
}