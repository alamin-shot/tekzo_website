export const SECRET = process.env.REVALIDATION_SECRET;

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const INTERNAL_API_TOKEN = process.env.INTERNAL_API_TOKEN;

// Catalog data is denormalized: every product payload embeds its brand
// (logo, banners) and category, and every listing embeds product images and
// prices. So a change to a brand, category or product is visible on pages
// cached under other tags. These are all the fetch tags that hold catalog
// data; brand / category / product changes clear all of them, so no page
// keeps an old image or price (pages refetch on their next visit).
export const CATALOG_TAGS = [
  "products", // every product detail page (getProduct)
  "brands",
  "categories",
  "shops",
  "featured-products",
  "new-arrival-products",
  "offers",
  "refurbisheds",
  "refurbished-brands",
  "used-devices",
];
