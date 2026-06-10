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

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Match left column width + horizontal padding so the robot does not cover copy */
function getTextReservePx(viewportWidth) {
  if (viewportWidth < 1100) return 500;
  if (viewportWidth < 1280) return 540;
  if (viewportWidth < 1536) return 580;
  return 620;
}

function getRobotScale(viewportWidth, viewportHeight) {
  let scale = 1.04;
  if (viewportHeight < 760) scale = 1.36;
  else if (viewportHeight < 860) scale = 0.95;
  if (viewportWidth < 1100) scale *= 0.94;
  else if (viewportWidth < 1280) scale *= 0.98;
  return scale;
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

    const textReserve = getTextReservePx(vw);
    const robotScale = getRobotScale(vw, vh);
    const robotHeight = clamp((vh - 104) * robotScale, 400, vh - 60);
    const availableWidth = Math.max(vw - textReserve, 280);
    const robotWidth = Math.min(
      Math.max(availableWidth * 1.02, robotHeight * 0.94, vw * 0.44),
      vw - textReserve + 40,
    );

    frame.style.width = `${robotWidth}px`;
    frame.style.height = `${robotHeight}px`;
    frame.style.right = "0px";
    frame.style.bottom = "0px";

    if (iframe) {
      iframe.style.transform = `translateX(-50%) scale(${robotScale})`;
    }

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
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const desktopQuery = window.matchMedia(
      `(min-width: ${LG_BREAKPOINT}px)`,
    );

    const enableLoad = () => {
      if (desktopQuery.matches) setShouldLoad(true);
    };

    enableLoad();
    desktopQuery.addEventListener("change", enableLoad);
    return () => desktopQuery.removeEventListener("change", enableLoad);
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
      className="hero-spline-stage absolute inset-0 z-0 hidden lg:block"
      aria-hidden
    >
      <div ref={frameRef} className="hero-spline-frame">
        {shouldLoad ? (
          <iframe
            ref={iframeRef}
            src={SPLINE_SRC}
            frameBorder="0"
            allow="autoplay; fullscreen; xr-spatial-tracking"
            loading="eager"
            title="NeuBodhi robotics hero — interactive 3D robot"
            onLoad={handleIframeLoad}
            tabIndex={-1}
            className="hero-spline-iframe"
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
