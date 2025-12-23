
export default function IsacaHeroSection() {
  return (
    <section className="w-full px-4 sm:px-6 pt-6">

      {/* HERO */}
      <div className="relative mx-auto max-w-7xl rounded-[72px] overflow-hidden h-[420px] sm:h-[520px] md:h-[720px]">
        
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/ISACA PROJECT DEMO VIDEO.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/25" />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col justify-between h-full p-6 sm:p-10">

          {/* Title */}
          <div className="w-full">
            <h1 className="text-white text-4xl sm:text-6xl md:text-9xl font-['Orbitron'] tracking-widest">
              AUTONOMOUS
            </h1>

            <p className="text-white text-lg sm:text-4xl mt-2 font-['Exo_2']">
              Vessel
            </p>
          </div>

          {/* Bottom Bar */}
          <div className="flex items-center justify-between text-white text-3xl font-['Orbitron']">
            <span>2025</span>
          </div>

        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute left-1/2 -bottom-16 transform -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-600">

        {/* Mouse */}
        <div className="w-6 h-10 border-2 border-slate-50 rounded-full flex justify-center">
          <span className="w-1 h-2 bg-slate-50 rounded-full mt-2 animate-scroll-dot" />
        </div>

        {/* Text */}
        <span className="text-sm h-4 text-slate-50 font-normal font-['Exo_2'] tracking-wide">
          Scroll Down
        </span>

      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto py-24">

        {/* Heading + Description */}
        <div className="max-w-xl mb-14">
          <h2 className="text-3xl sm:text-4xl font-normal font-['Orbitron'] text-zinc-900 mb-6">
            What is <span className="font-bold">ISACA</span>?
          </h2>

          <p className="text-neutral-600 leading-relaxed text-xl font-light font-['Exo_2']">
            The ISACA Autonomous Surface Vehicle (ASV) is a next-generation
            unmanned marine platform engineered to operate independently across
            a wide range of maritime missions.
          </p>
        </div>

        {/* Features + 3D */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Feature List */}
          <ul className="space-y-4">
            {[
              "GPS-Based Navigation",
              "Autopilot-Enabled",
              "Remote Manual Override",
              "Path Optimization Algorithms",
              "Fail-Safe Redundancy",
              "Dead-Reckoning",
            ].map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-4 bg-[#F3F3FF] rounded-xl px-5 py-4 shadow-sm"
              >
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-[#EEF0FF] text-[#1B1B1B] text-lg font-semibold">
                  +
                </span>

                <span className="text-zinc-800 font-medium">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* 3D Placeholder */}
          <div className="w-full h-[420px] sm:h-[470px] bg-white rounded-3xl border border-dashed border-neutral-300 flex items-center justify-center">
            <span className="text-neutral-400 text-sm font-['Exo_2']">
              3D Model
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
