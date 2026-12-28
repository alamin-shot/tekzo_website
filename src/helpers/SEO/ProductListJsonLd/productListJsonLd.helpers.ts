import { rec } from "@/lib/json";
import type { JsonRecord } from "@/types/json";
import { isUpcomingFlag } from "@/helpers/stock";
import { SITE_URL, absoluteUrl } from "@/lib/seo/jsonLd";

// Listing APIs don't agree on field names; read the common variants.
export const pick = (p: unknown, ...keys: string[]): unknown => keys.map((k) => rec(p)?.[k]).find((v) => v !== undefined && v !== null && v !== "");

/**
 * schema.org availability of a listed product. One that can be booked is a pre-order;
 * one that hasn't launched is not "out of stock", so nothing is claimed.
 */
function availabilityOf(p: unknown): string | null {
  if (isUpcomingFlag(pick(p, "is_prebook"))) return "PreOrder";
  if (isUpcomingFlag(pick(p, "is_upcoming"))) return null;
  const stock = pick(p, "is_stock", "in_stock", "stock");
  if (stock === undefined) return null;
  return stock && stock !== "0" ? "InStock" : "OutOfStock";
}

export function toProductNode(p: unknown, productPath: string): JsonRecord | null {
  const slug = pick(p, "slug", "product_slug");
  const name = pick(p, "product_name", "name", "title");
  if (!slug || !name) return null;

  const url = `${SITE_URL}${productPath}/${slug}`;
  const price = Math.trunc(Number(pick(p, "final_price", "price", "current_price", "sale_price")) || 0);
  // An unpriced product has no offer, and Google reports such nodes as invalid.
  if (price <= 0) return null;
  const image = absoluteUrl(pick(p, "product_image", "image", "thumbnail"));
  const availability = availabilityOf(p);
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
      ...(availability ? { availability: `https://schema.org/${availability}` } : {}),
      seller: { "@id": `${SITE_URL}/#organization` },
    },
  };
}

export const isNode = (n: JsonRecord | null): n is JsonRecord => Boolean(n);
