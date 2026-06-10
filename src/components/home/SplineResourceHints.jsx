import {
  SPLINE_ASSETS_ORIGIN,
  SPLINE_ORIGIN,
  SPLINE_SCENE_URL,
} from "@/lib/spline";

/** Home-only hints so the hero robot scene starts fetching before hydration. */
export default function SplineResourceHints() {
  return (
    <>
      <link rel="dns-prefetch" href={SPLINE_ASSETS_ORIGIN} />
      <link rel="preconnect" href={SPLINE_ASSETS_ORIGIN} crossOrigin="anonymous" />
      <link rel="prefetch" href={SPLINE_SCENE_URL} as="document" />
      <link rel="dns-prefetch" href={SPLINE_ORIGIN} />
      <link rel="preconnect" href={SPLINE_ORIGIN} crossOrigin="anonymous" />
    </>
  );
}
