"use client";

import { SPLINE_SCENE_URL } from "@/lib/spline";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const LG_BREAKPOINT = 1024;
/** Keep robot head below the hero top edge on short/tight layouts */
const HEAD_TOP_CLEARANCE = 48;
/** How much taller/wider the robot renders vs the safe height budget */
const ROBOT_VISUAL_SCALE = 1.14;
const ROBOT_VISUAL_SCALE_SHORT = 1.08;
const IFRAME_WIDTH_PERCENT = 145;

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
  if (viewportHeight < 700) scale = 0.8;
  else if (viewportHeight < 780) scale = 0.86;
  else if (viewportHeight < 860) scale = 0.92;
  else if (viewportHeight < 940) scale = 0.98;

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
    const stageHeight = stage.getBoundingClientRect().height;
    const shortHero = window.matchMedia(
      "(min-width: 1024px) and (max-height: 860px)",
    ).matches;
    const headClearance = shortHero ? 64 : HEAD_TOP_CLEARANCE;
    const visualScale = shortHero ? ROBOT_VISUAL_SCALE_SHORT : ROBOT_VISUAL_SCALE;

    const textReserve = getTextReservePx(vw);
    const robotScale = getRobotScale(vw, window.innerHeight);
    const heightBudget = Math.max(stageHeight - headClearance, 320);
    const targetVisualHeight = heightBudget * visualScale;
    const robotHeight = targetVisualHeight / robotScale;
    const availableWidth = Math.max(vw - textReserve, 280);
    const robotWidth = Math.min(
      Math.max(availableWidth * 1.1, robotHeight * 1.02, vw * 0.5),
      vw - textReserve + 64,
    );

    frame.style.width = `${robotWidth}px`;
    frame.style.height = `${robotHeight}px`;
    frame.style.right = "0px";
    frame.style.bottom = "0px";

    if (iframe) {
      iframe.style.width = `${IFRAME_WIDTH_PERCENT}%`;
      iframe.style.transform = `translateX(-50%) scale(${robotScale})`;
      iframe.style.transformOrigin = "50% 92%";
    }

    if (iframe && watermark && iframeReady) {
      const stageRect = stage.getBoundingClientRect();
      const iframeRect = iframe.getBoundingClientRect();

      watermark.style.left = `${iframeRect.right - stageRect.left - SPLINE_WATERMARK.width - SPLINE_WATERMARK.insetRight}px`;
      watermark.style.top = `${iframeRect.bottom - stageRect.top - SPLINE_WATERMARK.height - SPLINE_WATERMARK.insetBottom}px`;
      watermark.style.right = "auto";
      watermark.style.bottom = "auto";
    }
  }, [iframeReady]);

  useLayoutEffect(() => {
    const desktopQuery = window.matchMedia(`(min-width: ${LG_BREAKPOINT}px)`);
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const syncLoad = () => {
      setShouldLoad(
        desktopQuery.matches && !reducedMotionQuery.matches,
      );
    };

    syncLoad();
    desktopQuery.addEventListener("change", syncLoad);
    reducedMotionQuery.addEventListener("change", syncLoad);
    return () => {
      desktopQuery.removeEventListener("change", syncLoad);
      reducedMotionQuery.removeEventListener("change", syncLoad);
    };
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
        {shouldLoad && !iframeReady ? (
          <div className="hero-spline-placeholder" aria-hidden />
        ) : null}
        {shouldLoad ? (
          <iframe
            ref={iframeRef}
            src={SPLINE_SCENE_URL}
            frameBorder="0"
            allow="autoplay; fullscreen; xr-spatial-tracking"
            loading="eager"
            fetchPriority="high"
            title="NeuBodhi robotics hero — interactive 3D robot"
            onLoad={handleIframeLoad}
            tabIndex={-1}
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
