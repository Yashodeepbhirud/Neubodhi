import Link from "next/link";
import Image from "next/image";
import ConnectCtaButton from "@/components/ui/ConnectCtaButton";
import { assetUrl } from "@/lib/assets";

export default function ISACASection() {
  return (
    <section className="w-full py-0 sm:py-10 px-6 sm:px-10 md:px-20 bg-[#F7F8FB]">

      {/* Heading */}
      <div className="text-center max-w-5xl mx-auto mb-12">
        <p className="text-gray-400 text-xl sm:text-4xl font-semibold sm:font-medium font-body mb-6 sm:whitespace-nowrap">
          Intelligent Situational Awareness and Collision Avoidance
        </p>

        <h2 className="text-3xl sm:text-5xl font-semibold sm:font-bold font-display tracking-wide text-black">
          ISACA
        </h2>
      </div>

      {/* Video Card */}
      <div className="flex justify-center">
        <Link href="/products/isaca">
          <div className="group relative w-80 sm:w-[340px] md:w-[380px] aspect-3/4 rounded-[72px] sm:rounded-[40px] overflow-hidden bg-black cursor-pointer">

            {/* Video */}
            <video
              src={assetUrl("/images/isaca/videos/isaca-project-demo-video.mp4")}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="ISACA autonomous vessel demonstration video"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">

              <Image
              src="/icons/hover-button.svg"
              alt=""
              aria-hidden
              width={40}
              height={40}
              className="w-40 h-40"
              />

            </div>
          </div>
        </Link>
      </div>

      {/* Learn More Button */}
      <div className="mt-12 flex justify-center px-4">
        <ConnectCtaButton href="/products/isaca" label="ISACA Details" />
      </div>

    </section>
  );
}
