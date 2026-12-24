import type { QuickAnswerSource, QuickAnswerQuote } from "@/types/seo";
import { brandOfficialSite } from "@/lib/seo/brandSites";
import { rec, orList } from "@/lib/json";
import type { JsonRecord } from "@/types/json";
import { formatNumber } from "@/lib/formatNumber";

export const taka = (n: unknown): string => `৳${formatNumber(Math.trunc(Number(n) || 0))}`;

export const isTrue = (v: unknown): boolean => v === true || v === 1 || v === "1" || v === "true";

// JS `(b.rating || 0) - (a.rating || 0)`: subtraction applies ToNumber.
export const num = (v: unknown): number => Number(v);

export function brandSources(brand: unknown): QuickAnswerSource[] {
  const url = brandOfficialSite(brand);
  const name = rec(brand)?.name;
  return url && name ? [{ label: `${name} official website`, url }] : [];
}

// ─── Product page ─────────────────────────────────────────────────────
// Brand tagline as an attributed quote — used when a product/brand has no
// written customer review. Real CMS data, attributed to the brand itself.
export function taglineQuote(brand: unknown, tagline: unknown): QuickAnswerQuote | null {
  const text = typeof tagline === "string" ? tagline.trim() : "";
  const name = rec(brand)?.name;
  return text && name ? { text, author: name, context: "brand motto" } : null;
}

// Best written review: comment + named customer, highest rating first.
export function bestReview(reviewsData: unknown, minLength: number): JsonRecord | undefined {
  const reviews = orList(rec(rec(reviewsData)?.reviews)?.data);
  return reviews
    .map(rec)
    .filter((r): r is JsonRecord => Boolean(r?.comment && rec(r?.customer)?.name && String(r?.comment).trim().length >= minLength))
    .sort((a, b) => num(b.rating || 0) - num(a.rating || 0))[0];
}
