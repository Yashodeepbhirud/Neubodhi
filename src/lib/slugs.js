/**
 * Slug registry for dynamic content routes (services, legal, careers).
 * Product pages use dedicated routes under /products/* — not data-driven slugs.
 */

import { services, legal, careers } from "@/data";

export const getSlugsForCategory = (category) => {
  switch (category) {
    case "services":
      return services.map((s) => s.slug);
    case "legal":
      return legal.map((l) => l.slug);
    case "careers":
      return careers.map((job) => job.slug);
    default:
      return [];
  }
};

export const getItemBySlug = (slug, category) => {
  if (!slug) return null;

  const normalizedSlug = slug.toLowerCase();

  switch (category) {
    case "services":
      return (
        services.find((s) => s.slug.toLowerCase() === normalizedSlug) || null
      );
    case "legal":
      return legal.find((l) => l.slug.toLowerCase() === normalizedSlug) || null;
    case "careers":
      return (
        careers.find((job) => job.slug.toLowerCase() === normalizedSlug) || null
      );
    default:
      return null;
  }
};

export const getAllItems = (category) => {
  switch (category) {
    case "services":
      return services;
    case "legal":
      return legal;
    case "careers":
      return careers;
    default:
      return [];
  }
};

export const generateStaticParamsForCategory = (category) => {
  return getSlugsForCategory(category).map((slug) => ({ slug }));
};
