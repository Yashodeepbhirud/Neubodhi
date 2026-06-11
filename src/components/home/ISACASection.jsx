import Link from "next/link";
import Image from "next/image";
import ConnectCtaButton from "@/components/ui/ConnectCtaButton";
import LazySectionVideo from "@/components/ui/LazySectionVideo";
import { assetUrl } from "@/lib/assets";

export default function ISACASection() {
  const videoSrc = assetUrl("/images/isaca/videos/isaca-project-demo-video.mp4");
  const posterSrc = assetUrl("/images/isaca/isaca.png");

  return (
    <section className="w-full bg-[#F7F8FB] px-6 py-0 sm:px-10 sm:py-10 md:px-20">
      {/* Heading */}
      <div className="mx-auto mb-12 max-w-5xl text-center">
        <p className="mb-6 font-body text-xl font-semibold text-gray-400 sm:text-4xl sm:font-medium sm:whitespace-nowrap">
          Intelligent Situational Awareness and Collision Avoidance
        </p>

        <h2 className="font-display text-3xl font-semibold tracking-wide text-black sm:text-5xl sm:font-bold">
          ISACA
        </h2>
      </div>

      {/* Video Card */}
      <div className="flex justify-center">
        <Link href="/products/isaca" prefetch={false}>
          <div className="group relative aspect-3/4 w-80 cursor-pointer overflow-hidden rounded-[72px] bg-black sm:w-[340px] sm:rounded-[40px] md:w-[380px]">
            <LazySectionVideo
              src={videoSrc}
              poster={posterSrc}
              aria-label="ISACA autonomous vessel demonstration video"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Image
                src="/icons/hover-button.svg"
                alt=""
                aria-hidden
                width={40}
                height={40}
                className="size-40"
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
