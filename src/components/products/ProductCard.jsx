import Link from "next/link";
import OptimizedImage from "@/components/ui/OptimizedImage";
import LazyVideo from "@/components/ui/LazyVideo";

export default function ProductCard({ product, priority = false }) {
  const { href, name, tagline, description, media } = product;
  const bodyCopy = description ?? tagline;
  const objectFit = media.fit === "contain" ? "object-contain" : "object-cover";
  const mediaFrameClass =
    media.fit === "contain"
      ? "bg-gradient-to-b from-[#f8f8ff] via-[#eef2ff] to-[#e8ebf5]"
      : "bg-[#f8f8ff] sm:bg-black";

  return (
    <Link href={href} prefetch={false} className="group block w-full">
      <div
        className={`relative aspect-3/4 w-full overflow-hidden rounded-[40px] sm:rounded-[72px] ${mediaFrameClass}`}
      >
        {media.type === "video" ? (
          <LazyVideo
            src={media.src}
            priority={priority}
            preload={priority ? "auto" : "metadata"}
            rootMargin="320px"
            aria-label={`${name} product preview video`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <OptimizedImage
            src={media.src}
            alt={name}
            fill
            priority={priority}
            quality={90}
            sizes="(max-width: 640px) 95vw, (max-width: 1024px) 50vw, 500px"
            className={`${objectFit} transition-transform duration-500 group-hover:scale-105${media.fit === "contain" ? " p-4 sm:p-6" : ""}`}
          />
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <OptimizedImage
            src="/icons/hover-button.svg"
            alt=""
            aria-hidden
            width={40}
            height={40}
            className="h-40 w-40"
          />
        </div>
      </div>

      <div className="mt-5 text-left sm:mt-6">
        <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#1B1B1B] sm:text-xl md:text-2xl">
          {name}
        </h3>
        {bodyCopy ? (
          <p className="mt-2 font-body text-sm font-normal leading-relaxed text-[#969696] sm:text-sm md:text-base">
            {bodyCopy}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
