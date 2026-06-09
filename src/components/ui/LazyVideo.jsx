"use client";

import { useEffect, useRef, useState } from "react";

export default function LazyVideo({
  src,
  className,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  preload = "none",
  rootMargin = "80px",
  "aria-label": ariaLabel,
  ...props
}) {
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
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
  }, [rootMargin]);

  return (
    <video
      ref={containerRef}
      className={className}
      src={shouldLoad ? src : undefined}
      autoPlay={autoPlay && shouldLoad}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      preload={shouldLoad ? preload : "none"}
      aria-label={ariaLabel}
      {...props}
    />
  );
}
