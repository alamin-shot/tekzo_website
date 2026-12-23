import { isList, rec } from "@/lib/json";

/**
 * The Open Graph product tags Meta reads, as [property, content] pairs.
 * Same sources as ProductJsonLd, so the two never contradict. Price and stock
 * live on seoData and the variants; the API has no top-level price or stock.
 */
export function productMetaTags(product: unknown): [string, string][] {
  const data = rec(product);
  const seo = rec(data?.seoData);
  const variants = isList(data?.variants) ? data.variants : [];
  const price = Number(seo?.price || rec(variants[0])?.final_price) || 0;
  const inStock = seo?.availability ? seo.availability === "InStock" : variants.some((variant) => Boolean(rec(variant)?.stock));
  const brand = rec(seo?.brand)?.name || rec(data?.brand)?.name;
  const used = Boolean(seo?.isUsed || data?.is_refurbished);

  return [
    ["og:type", "product"],
    // The id our dataLayer sends as item_id, so Meta can match page, pixel and catalogue.
    ...(data?.id ? ([["product:retailer_item_id", String(data.id)]] as [string, string][]) : []),
    ...(price > 0
      ? ([
          ["product:price:amount", String(price)],
          ["product:price:currency", "BDT"],
        ] as [string, string][])
      : []),
    ["product:availability", inStock ? "in stock" : "out of stock"],
    ["product:condition", used ? "used" : "new"],
    ...(brand ? ([["product:brand", String(brand)]] as [string, string][]) : []),
  ];
}
