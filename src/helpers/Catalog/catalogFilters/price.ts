import type { PriceRange } from "@/types/props/catalogFilter";
import { rec, isList } from "@/lib/json";
import { formatNumber } from "@/lib/formatNumber";

/** Whole taka only: drops everything but digits and leading zeros ("" when nothing is left). */
export function cleanPrice(value: string): string {
  const digits = value.replace(/[^0-9]/g, "").replace(/^0+(?=\d)/, "");
  return digits.slice(0, 9);
}

/** min > max is treated as a typo: the two are swapped. */
export function normalizeRange(min: string, max: string): PriceRange {
  const lo = cleanPrice(min);
  const hi = cleanPrice(max);
  if (lo && hi && Number(lo) > Number(hi)) return { min: hi, max: lo };
  return { min: lo, max: hi };
}

export const rangeIsInverted = (min: string, max: string): boolean => {
  const lo = cleanPrice(min);
  const hi = cleanPrice(max);
  return Boolean(lo && hi && Number(lo) > Number(hi));
};

export const taka = (value: string): string => `৳${formatNumber(Number(value))}`;

export function priceLabel(min: string, max: string): string {
  if (min && max) return `${taka(min)} – ${taka(max)}`;
  if (min) return `From ${taka(min)}`;
  if (max) return `Up to ${taka(max)}`;
  return "Any price";
}

export const productPrice = (p: unknown): number => Number(rec(p)?.final_price || rec(p)?.regular_price || 0);

/** Prices of a loaded product list, for the sidebar's price histogram. */
export function pricesOf(list: unknown): number[] {
  if (!isList(list)) return [];
  return list.map(productPrice).filter((n) => Number.isFinite(n) && n > 0);
}
