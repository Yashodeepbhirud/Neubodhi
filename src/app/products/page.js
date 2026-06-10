import { productCatalog } from "@/data/products/catalog";
import ProductCard from "@/components/products/ProductCard";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";
import { createMetadata } from "@/lib/seo/create-metadata";

export const metadata = createMetadata({
  title: "Products | NeuBodhi",
  description:
    "Explore NeuBodhi intelligent products across autonomy, surveillance, digital twin, and industrial systems.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <main>
      <PageSeoExtras
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]}
      />

      <div className="relative flex w-full flex-col items-center gap-6 sm:gap-10 bg-[url('/images/shared/grids.png')] bg-top bg-no-repeat bg-[length:100%_auto] sm:bg-cover sm:bg-center pb-4 sm:pb-14 pt-6 sm:pt-9">
        <span
          className="pointer-events-none absolute inset-0 -z-10 hidden select-none text-center font-display text-[100px] font-semibold leading-[0.25] tracking-[12px] text-[#F8F8FF] opacity-80 sm:block sm:text-[220px] sm:tracking-[24px] lg:text-[350px] lg:tracking-[48.5px] translate-y-108 lg:translate-y-90"
          aria-hidden
        >
          PRODUCTS
        </span>

        <div className="z-10 w-full max-w-[95vw] sm:max-w-[543px] px-4 text-center sm:px-0">
          <h1 className="heading-page mb-4">Our Products</h1>
          <p className="text-lead mx-auto max-w-[620px]">
            We build intelligent systems across robotics, AI, and digital
            platforms.
          </p>
        </div>

        <ul className="z-10 grid w-full max-w-8xl grid-cols-1 justify-items-center gap-y-6 px-4 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 sm:px-6 md:px-20 lg:gap-x-10 lg:gap-y-14">
          {productCatalog.map((product, index) => (
            <li
              key={product.slug}
              className="w-full max-w-[95vw] sm:max-w-[500px] sm:[&:nth-child(odd):last-child]:col-span-2 sm:[&:nth-child(odd):last-child]:justify-self-center lg:[&:nth-child(odd):last-child]:col-span-2"
            >
              <ProductCard product={product} priority={index < 2} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
