"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SPLINE_SRC =
  "https://my.spline.design/nexbotrobotcharacterconcept-IP7BPCreV9vG8CUbN1XkQch0/";

const LG_BREAKPOINT = 1024;

/** Spline "Built with Spline" badge — sized generously to fully cover */
const SPLINE_WATERMARK = {
  width: 172,
  height: 48,
  insetRight: 4,
  insetBottom: 4,
};

/** Left column + padding — robot uses everything to the right */
const TEXT_RESERVE_PX = 580;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function HeroSpline() {
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const iframeRef = useRef(null);
  const watermarkRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);

  const updateLayout = useCallback(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const iframe = iframeRef.current;
    const watermark = watermarkRef.current;
    if (!stage || !frame || window.innerWidth < LG_BREAKPOINT) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const robotHeight = clamp(vh - 120, 440, vh - 72);
    const availableWidth = vw - TEXT_RESERVE_PX;
    const robotWidth = Math.max(availableWidth, robotHeight * 0.92, vw * 0.46);

    frame.style.width = `${robotWidth}px`;
    frame.style.height = `${robotHeight}px`;
    frame.style.right = "0px";
    frame.style.bottom = "0px";

    /* Track iframe corner — badge stays on the scaled iframe, not the frame box */
    if (iframe && watermark && iframeReady) {
      const stageRect = stage.getBoundingClientRect();
      const iframeRect = iframe.getBoundingClientRect();

      watermark.style.left = `${iframeRect.right - stageRect.left - SPLINE_WATERMARK.width - SPLINE_WATERMARK.insetRight}px`;
      watermark.style.top = `${iframeRect.bottom - stageRect.top - SPLINE_WATERMARK.height - SPLINE_WATERMARK.insetBottom}px`;
      watermark.style.right = "auto";
      watermark.style.bottom = "auto";
    }
  }, [iframeReady]);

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

  useEffect(() => {
    if (!shouldLoad) return;

    updateLayout();

    const stage = stageRef.current;
    const ro = new ResizeObserver(updateLayout);
    if (stage) ro.observe(stage);

    window.addEventListener("resize", updateLayout);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateLayout);
    };
  }, [shouldLoad, updateLayout]);

  useEffect(() => {
    if (!iframeReady) return;
    updateLayout();
  }, [iframeReady, updateLayout]);

  const handleIframeLoad = () => {
    setIframeReady(true);
    requestAnimationFrame(() => {
      updateLayout();
      requestAnimationFrame(updateLayout);
    });
  };

  return (
    <div
      ref={stageRef}
      className="hero-spline-stage pointer-events-none absolute inset-0 z-0 hidden lg:block"
      aria-hidden
    >
      <div ref={frameRef} className="hero-spline-frame">
        {shouldLoad ? (
          <iframe
            ref={iframeRef}
            src={SPLINE_SRC}
            frameBorder="0"
            allow="autoplay; fullscreen"
            loading="lazy"
            title="NeuBodhi robotics hero — interactive 3D robot"
            onLoad={handleIframeLoad}
            className={`hero-spline-iframe${iframeReady ? " hero-spline-iframe--ready" : ""}`}
          />
        ) : null}
      </div>

      {iframeReady ? (
        <div
          ref={watermarkRef}
          className="hero-spline-watermark"
          style={{
            width: SPLINE_WATERMARK.width,
            height: SPLINE_WATERMARK.height,
          }}
        />
      ) : null}
    </div>
  );
}
