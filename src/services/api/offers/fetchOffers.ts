import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { apiStatus } from "@/lib/http/apiErrorMessage";
import { OFFERS_REFRESH_SECONDS } from "@/data/FlashSale/offersRefresh.data";

/** Search and filter addresses are endless, so only the newest answers are kept. */
const MAX_KEPT = 60;
const lastGood = new Map<string, unknown>();

function keep(endpoint: string, answer: unknown): void {
  lastGood.delete(endpoint);
  lastGood.set(endpoint, answer);
  if (lastGood.size > MAX_KEPT) lastGood.delete([...lastGood.keys()][0]);
}

/**
 * Reads offer data that refreshes by itself. The homepage is rebuilt with it every
 * few minutes, so when the API fails for a moment the last good answer is used:
 * otherwise the flash sale would vanish from the homepage until the next refresh.
 */
export async function fetchOffers(endpoint: string, tags: string[]): Promise<unknown> {
  try {
    const answer = await fetchPublicAPI(endpoint, { tags, revalidate: OFFERS_REFRESH_SECONDS });
    keep(endpoint, answer);
    return answer;
  } catch (err) {
    // 404: the offer is really gone
    if (apiStatus(err) !== 404 && lastGood.has(endpoint)) return lastGood.get(endpoint);
    throw err;
  }
}
