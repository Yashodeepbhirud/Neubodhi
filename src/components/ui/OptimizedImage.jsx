import Image from "next/image";
import { assetUrl } from "@/lib/assets";
import { isRemoteSrc, isSvgSrc } from "@/lib/media";

/**
 * SVGs and CDN URLs skip next/image (optimizer blocks or needlessly re-fetches remote blobs).
 * Local raster images use next/image with lazy loading unless priority is set.
 */
export default function OptimizedImage({
  src,
  alt = "",
  priority = false,
  loading,
  quality,
  className,
  fill,
  width,
  height,
  sizes,
  style,
  ...rest
}) {
  const resolvedSrc = assetUrl(src);
  const lazyLoading = priority ? "eager" : (loading ?? "lazy");

  if (isSvgSrc(resolvedSrc) || isRemoteSrc(resolvedSrc)) {
    const imgClassName = fill
      ? `absolute inset-0 h-full w-full ${className ?? ""}`.trim()
      : className;

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolvedSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        loading={lazyLoading}
        decoding="async"
        className={imgClassName}
        style={style}
        {...rest}
      />
    );
  }

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      priority={priority}
      loading={priority ? undefined : lazyLoading}
      quality={quality}
      fill={fill}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
      style={style}
      {...rest}
    />
  );
}
