import cdnAssetManifest from "./cdn-asset-manifest.json";

const CDN_BASE = process.env.NEXT_PUBLIC_CDN_URL?.trim().replace(/\/$/, '') ?? '';
const CDN_PATHS = new Set(cdnAssetManifest);

/** CDN origin for resource hints (preconnect / dns-prefetch). */
export function getCdnOrigin() {
  return CDN_BASE || null;
}

/** Resolve a site-relative asset path; large CDN-hosted files use NEXT_PUBLIC_CDN_URL. */
export function assetUrl(path) {
  if (!path || typeof path !== "string") return path;
  if (/^https?:\/\//i.test(path)) return path;

  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (CDN_BASE && CDN_PATHS.has(normalized)) {
    return `${CDN_BASE}${normalized}`;
  }

  return normalized;
}
