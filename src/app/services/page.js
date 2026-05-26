import Link from "next/link";
import { services } from "@/data";

export default function ServicesPage() {
  return (
    <section className="bg-[#F7F8FB] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-20 py-16">
        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold font-['Orbitron'] text-zinc-900">
            Services
          </h1>

          <p className="mt-4 text-base sm:text-lg text-neutral-500 font-['Exo_2']">
            Comprehensive engineering services across AI, robotics, and
            mechanical systems.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group"
            >
              <div className="h-full rounded-3xl bg-white border border-zinc-200 p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <h2 className="text-2xl font-semibold text-zinc-900 font-['Exo_2'] mb-3">
                  {service.title}
                </h2>

                <p className="text-zinc-600 font-['Exo_2'] leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center text-zinc-900 font-medium">
                  Learn More
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
