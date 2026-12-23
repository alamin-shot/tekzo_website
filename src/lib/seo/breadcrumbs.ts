import { isList, rec } from "@/lib/json";
import { SITE_URL } from "@/lib/seo/jsonLd";

export type Crumb = { name: unknown; path: string };

/** The trail above a product: its categories, then the product itself. */
export function productCrumbs(product: unknown, path: string): Crumb[] {
  const data = rec(product);
  const categories = isList(data?.breadcrumbs) ? data.breadcrumbs : [];
  return [
    ...categories.filter((category) => rec(category)?.slug).map((category) => ({ name: rec(category)?.name, path: `/categories/${String(rec(category)?.slug)}` })),
    { name: data?.product_name, path },
  ];
}

/** schema.org BreadcrumbList, starting at Home. Null when a level has no name: Google rejects the whole trail then. */
export function breadcrumbList(items: Crumb[]) {
  if (!items.length || items.some(({ name }) => typeof name !== "string" || !name.trim())) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}
