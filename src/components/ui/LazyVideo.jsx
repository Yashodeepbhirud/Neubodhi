"use client";

import { useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/assets";

export default function LazyVideo({
  src,
  className,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  preload = "none",
  rootMargin = "320px",
  /** Above-the-fold heroes — load immediately, skip Intersection Observer */
  priority = false,
  "aria-label": ariaLabel,
  ...props
}) {
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(priority);

  useEffect(() => {
    if (priority) {
      setShouldLoad(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority, rootMargin]);

  return (
    <video
      ref={containerRef}
      className={className}
      src={shouldLoad ? assetUrl(src) : undefined}
      autoPlay={autoPlay && shouldLoad}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      preload={shouldLoad ? (priority ? "auto" : preload) : "none"}
      aria-label={ariaLabel}
      {...props}
    />
  );
}
