import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const { href, name, tagline, media } = product;

  return (
    <Link href={href} className="group block">
      <div className="relative aspect-3/4 w-80 overflow-hidden rounded-hero bg-black sm:w-[340px] md:w-[380px] cursor-pointer">
        {media.type === "video" ? (
          <video
            src={media.src}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Image
            src={media.src}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 320px, 380px"
          />
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Image
            src="/icons/hover-button.svg"
            alt=""
            width={40}
            height={40}
            className="h-40 w-40"
          />
        </div>

        <div className="absolute bottom-4 left-4 font-body text-white">
          <h3 className="text-lg font-bold tracking-wide">{name}</h3>
          {tagline ? (
            <p className="mt-1 text-sm font-light opacity-90">{tagline}</p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
