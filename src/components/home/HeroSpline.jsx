"use client";

import { useEffect, useRef, useState } from "react";

const SPLINE_SRC =
  "https://my.spline.design/nexbotrobotcharacterconcept-IP7BPCreV9vG8CUbN1XkQch0/";

export default function HeroSpline() {
  const stageRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" },
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={stageRef}
      className="hero-spline-stage pointer-events-none absolute inset-0 z-0 hidden overflow-visible lg:block"
      aria-hidden
    >
      {shouldLoad ? (
        <iframe
          src={SPLINE_SRC}
          frameBorder="0"
          allow="autoplay; fullscreen"
          loading="lazy"
          title="NeuBodhi robotics hero — interactive 3D robot"
          className="spline-bg hero-spline"
        />
      ) : null}
      <div className="hero-spline-watermark pointer-events-none absolute z-[999] h-10 w-[160px] rounded-[10px] bg-[#F8F8FF]" />
    </div>
  );
}
