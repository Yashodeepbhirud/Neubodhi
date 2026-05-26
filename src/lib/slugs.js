/**
 * Centralized slug registry and utilities
 * Single source of truth for all available slugs across the application
 */

import { projects, products, services, legal } from "@/data";

/**
 * Get all available slugs for a given category
 * @param {string} category - 'projects', 'products', 'services', or 'legal'
 * @returns {string[]} Array of available slugs
 */
export const getSlugsForCategory = (category) => {
  switch (category) {
    case "projects":
      return projects.map((p) => p.slug);
    case "products":
      return products.map((p) => p.slug);
    case "services":
      return services.map((s) => s.slug);
    case "legal":
      return legal.map((l) => l.slug);
    default:
      return [];
  }
};

/**
 * Unified slug lookup function with case-insensitive matching
 * @param {string} slug - The slug to look up
 * @param {string} category - 'projects', 'products', 'services', or 'legal'
 * @returns {object|null} The matching item or null if not found
 */
export const getItemBySlug = (slug, category) => {
  if (!slug) return null;

  const normalizedSlug = slug.toLowerCase();

  switch (category) {
    case "projects":
      return (
        projects.find((p) => p.slug.toLowerCase() === normalizedSlug) || null
      );

    case "products":
      return (
        products.find((p) => p.slug.toLowerCase() === normalizedSlug) || null
      );

    case "services":
      return (
        services.find((s) => s.slug.toLowerCase() === normalizedSlug) || null
      );

    case "legal":
      return legal.find((l) => l.slug.toLowerCase() === normalizedSlug) || null;

    default:
      return null;
  }
};

/**
 * Get all available items for a category
 * @param {string} category - 'projects', 'products', 'services', or 'legal'
 * @returns {array} Array of all items in the category
 */
export const getAllItems = (category) => {
  switch (category) {
    case "projects":
      return projects;
    case "products":
      return products;
    case "services":
      return services;
    case "legal":
      return legal;
    default:
      return [];
  }
};

/**
 * Generate static params for Next.js dynamic routes
 * @param {string} category - 'projects', 'products', 'services', or 'legal'
 * @returns {array} Array of {slug} objects for generateStaticParams
 */
export const generateStaticParamsForCategory = (category) => {
  return getSlugsForCategory(category).map((slug) => ({ slug }));
};
