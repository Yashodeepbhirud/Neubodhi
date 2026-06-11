import { assetUrl } from "@/lib/assets";

/** Same static image source as `ProductCard` on /products (not video frames). */
export function getProductListingImageSrc(product) {
  const media = product.media;
  if (media?.type === "image" && media.src) {
    return assetUrl(media.src);
  }
  if (product.ogImage) {
    return assetUrl(product.ogImage);
  }
  return null;
}

export function getProductListingImageFit(product) {
  return product.media?.fit === "contain" ? "contain" : "cover";
}
