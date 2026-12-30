import { isList, rec } from "@/lib/json";

export const PHRASE = "Price in Bangladesh";
const HAS_PHRASE = /\bprices?\s+in\s+(bangladesh|bd)\b/i;
/** "Buy Gadgets in Bangladesh" can't take the phrase, so the plain name is used. */
const STARTS_WITH_VERB = /^(buy|shop|explore|discover|get|browse)\b/i;
/** Longer titles are cut off in Google's results ("| TEKZO" is added later). */
const MAX_LENGTH = 70;

/** Whether at least one item (a variant or a listed product) shows a price. */
export const hasPrice = (items: unknown): boolean => isList(items) && items.some((item) => Number(rec(item)?.final_price) > 0);

/**
 * The page title with "Price in Bangladesh" in it, exactly once: it is how
 * people here search for a product. The shop's own wording stays where the phrase
 * fits; a slogan ("Apple Bangladesh - Think Different") makes room for it.
 */
export function priceTitle(title: string | undefined, name: string): string {
  const own = title?.trim() || name;
  if (HAS_PHRASE.test(own)) return own;
  if (STARTS_WITH_VERB.test(own)) return `${name} ${PHRASE}`;
  if (/\sin\s+bangladesh\b/i.test(own)) return own.replace(/(\s+(collection|online))?\s+in\s+bangladesh\b/i, ` ${PHRASE}`);
  if (/\sbangladesh\b/i.test(own)) return `${name} ${PHRASE}`;
  const whole = `${own} ${PHRASE}`;
  return whole.length <= MAX_LENGTH ? whole : `${own.split(/\s+[–—|-]\s+/)[0]} ${PHRASE}`;
}
