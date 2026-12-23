import { rec } from "@/lib/json";
import type { JsonRecord } from "@/types/json";
import { SITE_URL, absoluteUrl } from "@/lib/seo/jsonLd";

// Listing APIs don't agree on field names; read the common variants.
export const pick = (p: unknown, ...keys: string[]): unknown => keys.map((k) => rec(p)?.[k]).find((v) => v !== undefined && v !== null && v !== "");

export function toProductNode(p: unknown, productPath: string): JsonRecord | null {
  const slug = pick(p, "slug", "product_slug");
  const name = pick(p, "product_name", "name", "title");
  if (!slug || !name) return null;

  const url = `${SITE_URL}${productPath}/${slug}`;
  const price = Math.trunc(Number(pick(p, "final_price", "price", "current_price", "sale_price")) || 0);
  // An unpriced product has no offer, and Google reports such nodes as invalid.
  if (price <= 0) return null;
  const image = absoluteUrl(pick(p, "product_image", "image", "thumbnail"));
  const stock = pick(p, "is_stock", "in_stock", "stock");
  const category = rec(rec(p)?.category)?.name;
  const brand = rec(rec(p)?.brand)?.name;

  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name,
    url,
    ...(image ? { image } : {}),
    ...(category ? { category } : {}),
    ...(brand ? { brand: { "@type": "Brand", name: brand } } : {}),
    offers: {
      "@type": "Offer",
      url,
      price,
      priceCurrency: "BDT",
      ...(stock !== undefined
        ? { availability: stock && stock !== "0" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" }
        : {}),
      seller: { "@id": `${SITE_URL}/#organization` },
    },
  };
}

export const isNode = (n: JsonRecord | null): n is JsonRecord => Boolean(n);
