import type { DealGroups, DealNavItem, DealSection, DealTiming, FlashDeal, TimedProduct } from "@/types/components/FlashSale/deals.types";
import { mapList, rec } from "@/lib/json";
import { mediaUrl } from "@/helpers/media";
import { parseBdTime } from "@/helpers/bangladeshTime";

export const productId = (product: unknown): string => String(rec(product)?.id);

/** An /offers entry and the ids of its products, as the page uses them. */
export function toDeal(offer: unknown, productIds: unknown[]): FlashDeal {
  const o = rec(offer);
  return {
    slug: String(o?.slug ?? ""),
    title: String(o?.title ?? "Flash sale"),
    banner: mediaUrl(o?.banner),
    startAt: parseBdTime(o?.start_at),
    endAt: parseBdTime(o?.end_at),
    productIds: productIds.map(String),
  };
}

export const isRunning = (deal: DealTiming, now: number): boolean =>
  (deal.startAt === null || deal.startAt <= now) && (deal.endAt === null || deal.endAt > now);

/** Soonest ending first (no end time last), then the one that started later. */
export function byEnd(a: DealTiming, b: DealTiming): number {
  const end = (a.endAt ?? Number.MAX_SAFE_INTEGER) - (b.endAt ?? Number.MAX_SAFE_INTEGER);
  return end || (b.startAt ?? 0) - (a.startAt ?? 0);
}

/** The running deal with the least time left. */
export const soonestDeal = <T extends DealTiming>(deals: T[], now: number): T | undefined =>
  deals.filter((deal) => deal.endAt !== null && isRunning(deal, now)).sort(byEnd)[0];

/** Splits the listed products over the running deals, keeping their order. */
export function groupByDeal(products: unknown[], deals: FlashDeal[], now: number): DealGroups {
  const running = deals.filter((deal) => isRunning(deal, now)).sort(byEnd);
  // Ended deals count here too: a cached list can still hold their products.
  const known = new Set(deals.flatMap((deal) => deal.productIds));
  const live = new Set(running.flatMap((deal) => deal.productIds));
  const inDeal = (deal: FlashDeal) => {
    const ids = new Set(deal.productIds);
    return products.filter((product) => ids.has(productId(product)));
  };
  return {
    sections: running.map((deal) => ({ ...deal, products: inDeal(deal) })).filter((deal) => deal.products.length > 0),
    rest: products.filter((product) => !known.has(productId(product))),
    visible: products.filter((product) => live.has(productId(product)) || !known.has(productId(product))),
  };
}

/** How far a deal is, 0 to 100; null without both dates. */
export function dealProgress({ startAt, endAt }: DealTiming, now: number): number | null {
  if (startAt === null || endAt === null || endAt <= startAt) return null;
  return Math.round(Math.min(1, Math.max(0, (now - startAt) / (endAt - startAt))) * 100);
}

/** Only what a countdown needs. */
export const toTiming = ({ slug, title, startAt, endAt }: FlashDeal): DealTiming => ({ slug, title, startAt, endAt });

/** Each product with its end time, in the shape `useLiveDeals` reads, so its card can disappear on time. */
export const timedProducts = (products: unknown[], running: FlashDeal[]): TimedProduct[] =>
  products.map((product) => {
    const id = productId(product);
    const ends = running.filter((deal) => deal.productIds.includes(id)).map((deal) => deal.endAt);
    const endAt = ends.length === 0 || ends.includes(null) ? null : Math.max(...ends.map(Number));
    return { slug: id, title: "", startAt: null, endAt, product };
  });

/** Only what the deal buttons need, with the products the filters left. */
export const toNavItem = ({ slug, title, banner, startAt, endAt, products }: DealSection): DealNavItem => ({
  slug, title, banner, startAt, endAt, productIds: products.map(productId),
});

/** Products in these deals, counting one that is in two deals once. */
export const countProducts = (idLists: string[][], restCount: number): number => new Set(idLists.flat()).size + restCount;

/** Biggest real discount in the list, for "up to X% off". */
export function maxDiscountPercent(products: unknown): number {
  return Math.max(
    0,
    ...mapList(products, (entry) => {
      const p = rec(entry);
      const regular = Number(p?.regular_price) || 0;
      const final = Number(p?.final_price) || 0;
      return regular > final && final > 0 ? Math.round(((regular - final) / regular) * 100) : 0;
    }),
  );
}
