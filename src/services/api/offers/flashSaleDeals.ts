import type { FlashDeal } from "@/types/components/FlashSale/deals.types";
import { isList, orList, rec } from "@/lib/json";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "@/services/api/shared";
import { productId, toDeal } from "@/helpers/FlashSale/deals.helpers";

/** The most the API gives per page. */
const PRODUCTS_PER_PAGE = 48;
/** Stops a wrong `last_page` from sending endless requests. */
const MAX_PAGES = 20;

/** Reads page 1, then the pages it says exist. */
export async function readPages(endpoint: (page: number) => string, tags: string[], listOf: (answer: unknown) => unknown, paginationOf: (answer: unknown) => unknown): Promise<unknown[]> {
  const read = (page: number) => fetchPublicAPI(endpoint(page), { tags, revalidate: false });
  const first = await read(1);
  const last = Math.min(MAX_PAGES, Number(rec(paginationOf(first))?.last_page) || 1);
  const others = await Promise.all(Array.from({ length: last - 1 }, (_, i) => read(i + 2)));
  return [first, ...others].flatMap((answer) => orList(listOf(answer) || []));
}

const getOfferList = (): Promise<unknown[]> =>
  readPages((page) => `/offers?page=${page}`, ["offers"], (answer) => rec(dataOf(answer))?.offers, (answer) => rec(dataOf(answer))?.pagination);

/** Ids of one offer's products; none when the list can't be read. */
async function getOfferProductIds(slug: string): Promise<string[]> {
  try {
    const products = await readPages(
      (page) => `/offer/${slug}/products?per_page=${PRODUCTS_PER_PAGE}&page=${page}`,
      ["offers", `offer-${slug}`],
      (answer) => rec(answer)?.products,
      (answer) => rec(answer)?.pagination,
    );
    return products.map(productId);
  } catch (err) {
    logFetchError(`Offer Products Fetch Error (${slug}):`, err);
    return [];
  }
}

/**
 * The offers these flash-sale products belong to. /flash-sales mixes the
 * products of every running offer and names only one of them, and /offers also
 * lists campaigns, so an offer counts when it holds at least one of `products`.
 * Ended offers can be included while the lists are cached: check `isRunning`.
 */
export async function getFlashSaleDeals(products: unknown): Promise<FlashDeal[]> {
  if (!isList(products) || products.length === 0) return [];
  const listed = new Set(products.map(productId));
  try {
    const offers = (await getOfferList()).filter((offer) => rec(offer)?.slug);
    const deals = await Promise.all(offers.map(async (offer) => toDeal(offer, await getOfferProductIds(String(rec(offer)?.slug)))));
    return deals.filter((deal) => deal.productIds.some((id) => listed.has(id)));
  } catch (err) {
    logFetchError("Flash Sale Deals Fetch Error:", err);
    return [];
  }
}
