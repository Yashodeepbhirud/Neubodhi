import { productCatalog } from "@/data/products/catalog";
import { createMetadata } from "@/lib/seo/create-metadata";
import { siteConfig } from "@/lib/seo/site";

/**
 * Product page metadata with catalog SEO defaults and OG image when available.
 */
export function createProductMetadata(slug, overrides = {}) {
  const product = productCatalog.find((item) => item.slug === slug);

  return createMetadata({
    title:
      overrides.title ??
      product?.seo?.title ??
      `${product?.name ?? "Product"} | NeuBodhi`,
    description:
      overrides.description ??
      product?.seo?.description ??
      product?.description ??
      siteConfig.defaultDescription,
    path: product?.href ?? `/products/${slug}`,
    image: overrides.image ?? product?.ogImage,
    keywords:
      overrides.keywords ??
      (product?.name ? [product.name, product.tagline] : undefined),
  });
}

export function getProductBreadcrumbs(slug, productName) {
  return [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: productName, path: `/products/${slug}` },
  ];
}
