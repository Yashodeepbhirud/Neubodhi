import { blogPosts } from "@/data/blog/posts";
import { productCatalog } from "@/data/products/catalog";
import { services } from "@/data";
import jobs from "@/data/careers";
import { legal } from "@/data";

/** Static routes for sitemap — paths only, no invented URLs. */
export const staticRoutes = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/careers", changeFrequency: "weekly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/legal", changeFrequency: "yearly", priority: 0.3 },
];

export function getBlogRoutes() {
  return blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
}

export function getProductRoutes() {
  return productCatalog.map((product) => ({
    path: product.href,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
}

export function getServiceRoutes() {
  return services.map((service) => ({
    path: `/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
}

export function getCareerRoutes() {
  return jobs.map((job) => ({
    path: `/careers/${job.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));
}

export function getLegalRoutes() {
  return legal.map((item) => ({
    path: `/legal/${item.slug}`,
    changeFrequency: "yearly",
    priority: 0.2,
  }));
}

export function getAllSitemapRoutes() {
  return [
    ...staticRoutes,
    ...getProductRoutes(),
    ...getServiceRoutes(),
    ...getCareerRoutes(),
    ...getBlogRoutes(),
    ...getLegalRoutes(),
  ];
}
