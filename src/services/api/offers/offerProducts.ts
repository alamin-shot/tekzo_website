import { rec } from "@/lib/json";
import { logFetchError } from "@/services/api/shared";
import { readPages } from "@/services/api/offers/flashSaleDeals";

/** Every product of an offer; none when the list can't be read. Same address and tags as /flash-sale, so they share the cached answer. */
export async function getOfferProducts(slug: string): Promise<unknown[]> {
  try {
    return await readPages(
      (page) => `/offer/${slug}/products?per_page=48&page=${page}`,
      ["offers", `offer-${slug}`],
      (answer) => rec(answer)?.products,
      (answer) => rec(answer)?.pagination,
    );
  } catch (err) {
    logFetchError(`Offer Products Fetch Error (${slug}):`, err);
    return [];
  }
}
