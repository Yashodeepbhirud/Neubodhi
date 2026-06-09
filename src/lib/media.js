/** @param {string} src */
export function isSvgSrc(src) {
  if (!src || typeof src !== "string") return false;
  const path = src.split("?")[0].split("#")[0].toLowerCase();
  return path.endsWith(".svg");
}
