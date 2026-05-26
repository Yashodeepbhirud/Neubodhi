import Image from "next/image";
import Link from "next/link";

export default function DigitalPage() {
  return (
    <main className="w-full bg-[#F7F7FB] overflow-hidden">
      {/* Robotics System*/}
      <section className="w-full px-4 lg:px-20 pt-12">
        <div className="relative mx-auto max-w-[1580px]
          h-96 sm:h-80 rounded-[72px]
          px-6 lg:px-16 py-18 lg:py-20
           bg-[url('/images/Bg4.png')] bg-cover bg-center bg-no-repeat"
        >
          <div className="flex flex-col justify-center text-center items-center">
            <h1 className="text-slate-50 text-3xl sm:text-4xl lg:text-5xl font-normal font-['Orbitron'] mb-4">
              Digital & AI Systems
            </h1>
            
            <p className=" text-slate-50 text-base font-light font-['Exo_2'] leading-5 mb-8">
              Building intelligence that enables systems to sense, decide, and adapt
            </p>
            
            <Link href="/contact">
            <button className="group relative flex w-fit items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
              <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
                Connect Us
              </span>
              <span className="text-xl absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                ➜
              </span>
            </button>
            </Link>

          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mt-12 sm:mt-20">
          {/*Left Side */}
          <div className="text-center ">
            <h3 className="text-zinc-900 text-sm font-normal font-['Exo_2'] mb-4">
              What We Do?
            </h3>
            <p className=" text-zinc-900 text-sm font-light font-['Exo_2'] leading-5 max-w-xl mx-auto lg:mx-0">
              We develop digital systems that bring intelligence to engineering platforms. 
              From AI models to control software and telemetry dashboards, 
              our digital work focuses on real-time decision-making and long-term system insight.
            </p>
          </div>


          {/* Right Side */}
          <div className="text-center">
            <h3 className="text-zinc-900 text-sm font-normal font-['Exo_2'] mb-4">
              How We Approach?
            </h3>
            <p className=" text-zinc-900 text-sm font-light font-['Exo_2'] leading-5 max-w-xl mx-auto lg:mx-0">
              Our digital systems are built for reliability, interpretability, 
              and integration with physical hardware—not isolated cloud-only solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="w-full px-4 lg:px-20 py-12 sm:py-20">
        <div className="relative mx-auto max-w-[1580px] lg:h-[539px] bg-zinc-900 px-6 lg:px-16 py-8 sm:py-12 rounded-[72px]">
          
          {/* Heading */}
          <div className="flex justify-center text-center mb-8 sm:mb-12">
            <h1 className="text-slate-50 text-3xl sm:text-5xl lg:text-6xl font-normal font-['Orbitron'] leading-[102.40px]">
              Key Capabilities
            </h1>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="rounded-3xl border border-slate-50 px-6 py-6 text-center">
              <p className="text-slate-50 text-lg sm:text-xl font-normal font-['Exo_2'] leading-8">
                AI & machine learning model development
              </p>
            </div>

            <div className="rounded-3xl border border-slate-50 px-6 py-6 text-center">
              <p className="text-slate-50 text-lg sm:text-xl font-normal font-['Exo_2'] leading-8">
                Web application design & development
              </p>
            </div>

            <div className="rounded-3xl border border-slate-50 px-6 py-6 text-center">
              <p className="text-slate-50 text-lg sm:text-xl font-normal font-['Exo_2'] leading-8">
                System monitoring and reporting tools
              </p>
            </div>

            <div className="rounded-3xl border border-slate-50 px-6 py-6 text-center">
              <p className="text-slate-50 text-lg sm:text-xl font-normal font-['Exo_2'] leading-8">
                Mobile-responsive website development
              </p>
            </div>

            <div className="rounded-3xl border border-slate-50 px-6 py-6 text-center">
              <p className="text-slate-50 text-lg sm:text-xl font-normal font-['Exo_2'] leading-8">
                API integration and backend services
              </p>
            </div>

            <div className="rounded-3xl border border-slate-50 px-6 py-6 text-center">
              <p className="text-slate-50 text-lg sm:text-xl font-normal font-['Exo_2'] leading-8">
                Visualization dashboards and monitoring tools
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="w-full px-4 lg:px-20">
        <div className="max-w-[1580px] mx-auto text-center">
          
          {/* Heading */}
          <h1 className="text-zinc-900 text-4xl sm:text-5xl lg:text-6xl font-normal font-['Orbitron'] leading-[102.40px]">
            Applications
          </h1>
          
          {/* Top row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 lg:mb-16 mt-4 sm:mt-[50px] lg:mt-[60px]">
            
            {/* Cards */}
            <div className="flex flex-col items-center">
              <div className="relative w-full h-[260px] rounded-[48px] overflow-hidden mb-4 sm:mb-6">
                <Image
                  src="/images/digital-1.png"
                  alt="Autonomous and unmanned platforms"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-zinc-900 text-xl font-normal font-['Exo_2'] leading-8">
                Web platforms and portals
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-full h-[260px] rounded-[48px] overflow-hidden mb-4 sm:mb-6">
                <Image
                  src="/images/digital-2.png"
                  alt="Autonomous and unmanned platforms"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-zinc-900 text-xl font-normal font-['Exo_2'] leading-8">
                Internal tools and admin panels
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-full h-[260px] rounded-[48px] overflow-hidden mb-4 sm:mb-6">
                <Image
                  src="/images/digital-3.png"
                  alt="Autonomous and unmanned platforms"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-zinc-900 text-xl font-normal font-['Exo_2'] leading-8">
                Monitoring and reporting dashboards
              </p>
            </div>
          </div>

          <div className="flex justify-center flex-col lg:flex-row gap-8">
            <div className="flex flex-col items-center w-full lg:w-[450px]">
              <div className="w-full h-60 rounded-[40px] overflow-hidden mb-4 sm:mb-6">
                <img
                  src="/images/digital-4.png"
                  alt="Marine and defense robotics"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-zinc-900 text-xl font-normal font-['Exo_2'] leading-8">
                Data visualization interfaces
              </p>
            </div>

            <div className="flex flex-col items-center w-full lg:w-[450px]">
              <div className="w-full h-60 rounded-[40px] overflow-hidden mb-4 sm:mb-6">
                <img
                  src="/images/digital-5.png"
                  alt="Marine and defense robotics"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-zinc-900 text-xl font-normal font-['Exo_2'] leading-8">
                Product websites and digital ecosystems
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Connect Us */}
      <section className="w-full px-4 lg:px-20 py-20">
        <div className="relative mx-auto max-w-[1580px]
          h-96 sm:h-80 rounded-[72px]
          px-6 lg:px-16 py-24 lg:py-20
           bg-[url('/images/Bg4.png')] bg-cover bg-center bg-no-repeat"
        >
          <div className="flex flex-col justify-center text-center items-center">
            <h1 className="text-slate-50 text-3xl sm:text-4xl lg:text-5xl font-normal font-['Orbitron'] mb-4">
              Connect With Us!
            </h1>
            
            <p className=" text-slate-50 text-base font-light font-['Exo_2'] leading-5 mb-8">
              Discuss a Robotics Requirement
            </p>
            
            <Link href="/contact">
            <button className="group relative flex w-fit items-center justify-center p-4 gap-2 rounded-xl border-2 border-[#D9D9D9] bg-[#1B1B1B] text-zinc-300 shadow-[4px_4px_10px_rgba(72,74,184,0.25)] hover:bg-gray-900 transition-all duration-300">
              <span className="text-xl pr-6 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-3">
                Connect Us
              </span>
              <span className="text-xl absolute top-1/2 -translate-y-1/2 right-4 transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
                ➜
              </span>
            </button>
            </Link>

          </div>
        </div>
      </section>
    </main>
  );
}