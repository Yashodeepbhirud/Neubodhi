import { productCatalog } from "@/data/products/catalog";
import { createMetadata } from "@/lib/seo/create-metadata";

/**
 * Product page metadata with catalog OG image when available.
 */
export function createProductMetadata(slug, { title, description, keywords }) {
  const product = productCatalog.find((item) => item.slug === slug);

  return createMetadata({
    title,
    description,
    path: product?.href ?? `/products/${slug}`,
    image: product?.ogImage,
    keywords: keywords ?? (product?.name ? [product.name, product.tagline] : undefined),
  });
}

export function getProductBreadcrumbs(slug, productName) {
  return [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: productName, path: `/products/${slug}` },
  ];
}
