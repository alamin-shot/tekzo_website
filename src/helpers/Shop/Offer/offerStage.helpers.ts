import type { StageProduct } from "@/types/components/Shop/Offer/offerStage.types";
import { isList, mapList, rec } from "@/lib/json";
import { formatNumber } from "@/lib/formatNumber";
import { splitTime } from "@/helpers/bangladeshTime";
import { mediaSrc } from "@/helpers/media";
import { STAGE_PRODUCTS } from "@/data/Shop/Offer/offerStage.data";

export const taka = (amount: number): string => `৳ ${formatNumber(amount)}`;

export const productsLabel = (count: number): string => `${count} ${count === 1 ? "product" : "products"}`;

/** The link to an offer's own page. */
export function offerLinkLabel(count: number): string {
  if (count === 0) return "See this offer";
  return count === 1 ? "See the product" : `See all ${productsLabel(count)}`;
}

/** An offer's products as the turntable needs them, biggest discount first. */
export function stageProducts(products: unknown): Omit<StageProduct, "shape">[] {
  return mapList(isList(products) ? products : [], (entry) => {
    const p = rec(entry);
    const regular = Number(p?.regular_price) || 0;
    const is = Number(p?.final_price) || regular;
    const was = Math.max(regular, is);
    return {
      id: String(p?.id),
      href: p?.slug ? `/product/${String(p.slug)}` : "",
      name: String(p?.product_name ?? ""),
      photo: mediaSrc(p?.product_image),
      was,
      is,
      percent: was > is ? Math.round(((was - is) / was) * 100) : 0,
    };
  })
    .filter((p) => p.href && p.is > 0)
    .sort((a, b) => b.percent - a.percent)
    .slice(0, STAGE_PRODUCTS);
}

/** The numbers to show while a price drops; `progress` goes from 0 to 1. */
export function priceAt({ was, is, percent }: Pick<StageProduct, "was" | "is" | "percent">, progress: number): { price: string; percent: string } {
  if (progress >= 1) return { price: taka(is), percent: `${percent}%` };
  // From 10%, not 0%: a number that gains a digit pushes everything beside it.
  const from = percent < 10 ? 0 : 10;
  return { price: taka(Math.round(was + (is - was) * progress)), percent: `${Math.round(from + (percent - from) * progress)}%` };
}

/** "5 days 14:48:34", or "14:48:34" on the last day. */
export function clockText(seconds: number): string {
  const { days, hours, mins, secs } = splitTime(seconds);
  const time = [hours, mins, secs].map((part) => String(part).padStart(2, "0")).join(":");
  return days ? `${days} ${days === 1 ? "day" : "days"} ${time}` : time;
}
