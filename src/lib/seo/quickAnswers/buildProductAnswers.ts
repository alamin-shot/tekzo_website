import type { QuickAnswers, QuickAnswerItem } from "@/types/seo";
import { rec, orList } from "@/lib/json";
import type { JsonRecord } from "@/types/json";
import {
  taka,
  isTrue,
  bestReview,
  taglineQuote,
  brandSources,
} from "@/lib/seo/quickAnswers/quickAnswers.helpers";

// brandTagline: the product's brand tagline from getBrands() (optional).
export function buildProductAnswers(product: unknown, reviewsData: unknown, brandTagline?: unknown): QuickAnswers | null {
  const p = rec(product);
  if (!p?.product_name) return null;
  const name = p.product_name;
  const variants = orList(p.variants)
    .map(rec)
    .filter((v): v is JsonRecord => Number(v?.final_price) > 0);
  const items: QuickAnswerItem[] = [];

  // Price
  if (variants.length) {
    const prices = variants.map((v) => Math.trunc(Number(v.final_price)));
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    // Named only when it is true for every variant.
    const regular = Number(variants[0]?.regular_price);
    const isShared = variants.every((v) => Number(v.regular_price) === regular && regular > Number(v.final_price));
    let a =
      min === max
        ? `The ${name} price in Bangladesh is ${taka(min)} at TEKZO.`
        : `The ${name} price in Bangladesh starts at ${taka(min)} and goes up to ${taka(max)} at TEKZO, depending on the variant.`;
    if (isShared) a += ` That includes a discount from the regular price of ${taka(regular)}.`;
    if (Number(p.purchase_point) > 0) a += ` Buying it earns you ${p.purchase_point} TEKZO points.`;
    items.push({ q: `What is the price of ${name} in Bangladesh?`, a });
  }

  // Availability
  if (variants.length) {
    const inStock = variants.some((v) => isTrue(v.stock));
    const prebook = variants.some((v) => isTrue(v.is_prebook));
    const booking = Number(p.booking_amount) > 0 ? ` with a booking amount of ${taka(p.booking_amount)}` : "";
    const a = inStock
      ? `Yes. The ${name} is in stock at TEKZO and can be ordered online with home delivery or bought at a TEKZO outlet.`
      : prebook
        ? `The ${name} is available for pre-order at TEKZO${booking}.`
        : `The ${name} is currently out of stock at TEKZO. Contact TEKZO support to be notified when it is back.`;
    items.push({ q: `Is ${name} in stock at TEKZO?`, a });
  }

  // Warranty
  const term = p.warranty_day ? String(p.warranty_day).trim() : "";
  if (term) {
    const kind = isTrue(p.official_warranty)
      ? "official brand warranty"
      : p.service_warranty
        ? "service warranty"
        : isTrue(p.is_unofficial)
          ? "unofficial (TEKZO-provided) warranty"
          : "warranty";
    items.push({
      q: `Does ${name} come with a warranty?`,
      a: `Yes. The ${name} comes with ${term} ${kind} when you buy it from TEKZO.`,
    });
  }

  // Brand / category
  const brandName = rec(p.brand)?.name;
  const categoryName = rec(p.category)?.name;
  if (brandName && categoryName) {
    items.push({
      q: `Who makes ${name}?`,
      a: `The ${name} is made by ${brandName} and is listed under ${categoryName} at TEKZO.`,
    });
  }

  // Real customer review as the attributed quote
  const best = bestReview(reviewsData, 20);
  const quote = best
    ? {
        text: String(best.comment).replace(/\s+/g, " ").trim().slice(0, 280),
        author: rec(best.customer)?.name,
        context: `${best.rating}/5 customer review on TEKZO`,
      }
    : taglineQuote(p.brand, brandTagline);

  return {
    title: `${name}: quick answers`,
    items,
    quote,
    sources: brandSources(p.brand),
    path: `/product/${p.slug}`,
  };
}
