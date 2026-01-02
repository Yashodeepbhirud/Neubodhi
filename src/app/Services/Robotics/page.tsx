import Image from "next/image";

export default function RoboticsPage() {
  return (
    <div className="w-full text-black">

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="relative h-[240px] sm:h-[280px] md:h-[320px] rounded-[48px] overflow-hidden bg-black flex items-center">
          <Image
            src="/images/Robotics/mainback.png"
            alt="Robotics Background"
            fill
            sizes="(max-width: 768px) 100vw, 1280px"
            className="object-cover"
            priority
          />

          <div className="relative z-10 text-white text-center w-full">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-['Orbitron'] mb-3">
              Robotics Systems Engineering
            </h1>

            <p className="text-sm opacity-80 max-w-2xl mx-auto mb-6">
              Designing intelligent, reliable robotic systems built for
              real-world deployment
            </p>

            <button className="border px-6 py-2 rounded-full">
              Connect Us →
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mt-16 text-sm text-gray-600">
          <div>
            <span className="inline-block mb-3 px-4 py-1 rounded-full bg-gray-100 text-black">
              What We Do?
            </span>
            <p>
              At NeuBodhi, we engineer robotic systems that integrate hardware,
              software, and intelligence into a single, reliable platform.
            </p>
          </div>

          <div>
            <span className="inline-block mb-3 px-4 py-1 rounded-full bg-gray-100 text-black">
              How We Approach?
            </span>
            <p>
              We treat robotics as a system-level challenge—not isolated
              components.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CAPABILITIES ================= */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-black text-white rounded-[48px] py-12 sm:py-16 md:py-20 px-6 sm:px-8 md:px-10">
          <h2 className="text-center text-4xl sm:text-5xl md:text-7xl mb-16 font-['Orbitron']">
            Key Capabilities
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Capability text="Robotic system architecture & integration" />
            <Capability text="Embedded controllers and real-time firmware" />
            <Capability text="Sensor integration (vision, IMU, encoders, etc.)" />
            <Capability text="Actuation control and motion control" />
            <Capability text="Autonomous and semi-autonomous behavior" />
            <Capability text="Diagnostics and system health monitoring" />
          </div>
        </div>
      </section>

      {/* ================= APPLICATIONS ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-center text-4xl sm:text-5xl md:text-7xl font-light mb-16 font-['Orbitron']">
          Applications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AppCard
            img="/images/Robotics/app1.png"
            title="Autonomous and unmanned platforms"
          />
          <AppCard
            img="/images/Robotics/app2.png"
            title="Industrial automation systems"
          />
          <AppCard
            img="/images/Robotics/app3.png"
            title="Research and prototype platforms"
          />
        </div>

        <div className="mt-20 flex justify-center">
          <div className="w-full md:w-2/3 lg:w-1/2">
            <AppCard
              img="/images/Robotics/app4.png"
              title="Marine and defense robotics"
            />
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="relative h-[220px] sm:h-[250px] md:h-[280px] rounded-[48px] overflow-hidden bg-black flex items-center justify-center">
          <Image
            src="/images/Robotics/mainback.png"
            alt="CTA Background"
            fill
            sizes="(max-width: 768px) 100vw, 1280px"
            className="object-cover opacity-80"
          />

          <div className="relative text-center text-white">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 font-['Orbitron']">
              Connect With Us!
            </h2>
            <p className="text-sm opacity-80 mb-6">
              Discuss a Robotics Requirement
            </p>
            <button className="border border-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition">
              Connect Us →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function AppCard({ img, title }) {
  return (
    <div className="text-center">
      <Image
        src={img}
        alt={title}
        width={600}
        height={220}
        sizes="(max-width: 768px) 100vw, 600px"
        className="w-full h-[180px] sm:h-[200px] md:h-[220px] object-cover rounded-[32px]"
      />
      <p className="mt-4">{title}</p>
    </div>
  );
}

function Capability({ text }) {
  return (
    <div className="border border-white/30 rounded-2xl px-6 py-6 text-center text-sm">
      {text}
    </div>
  );
}
