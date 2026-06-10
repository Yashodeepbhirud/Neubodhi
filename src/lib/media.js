/** @param {string} src */
export function isSvgSrc(src) {
  if (!src || typeof src !== "string") return false;
  const path = src.split("?")[0].split("#")[0].toLowerCase();
  return path.endsWith(".svg");
}

/** Absolute URLs (CDN) should not pass through next/image — serve directly. */
export function isRemoteSrc(src) {
  return typeof src === "string" && /^https?:\/\//i.test(src);
}
