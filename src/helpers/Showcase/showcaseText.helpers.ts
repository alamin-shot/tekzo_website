import { formatNumber } from "@/lib/formatNumber";
import type { ShowcaseProduct, ShowcaseStatus } from "@/types/components/Showcase/showcase.types";

export const taka = (amount: number): string => `৳${formatNumber(amount)}`;

export const productHref = ({ slug }: Pick<ShowcaseProduct, "slug">): string => `/product/${slug}`;

const STATUS_TEXT: Record<ShowcaseStatus, string> = { ready: "In stock", soon: "Coming soon", out: "Out of stock" };

export const statusText = ({ status, bookable }: Pick<ShowcaseProduct, "status" | "bookable">): string =>
  bookable && status === "ready" ? "Available to pre-order" : STATUS_TEXT[status];

/** What comes with a product. TEKZO Care is a paid extra, so it is only "available". */
export function promisesOf({ officialWarranty, serviceWarranty, tekzoCare }: ShowcaseProduct): string[] {
  const warranty = officialWarranty ? "Official warranty" : serviceWarranty ? "Service warranty" : "";
  return [warranty, tekzoCare ? "TEKZO Care available" : ""].filter(Boolean);
}

/** "phones" when all of them are, else "products". */
export function nounOf(products: ShowcaseProduct[]): string {
  const phones = products.length > 0 && products.every(({ category }) => /phone/i.test(category) && !/headphone|earphone/i.test(category));
  const word = phones ? "phone" : "product";
  return products.length === 1 ? word : `${word}s`;
}

/** The name without its brand in front: "Zeno 300" for "itel Zeno 300". */
export function shortName({ name, brand }: Pick<ShowcaseProduct, "name" | "brand">): string {
  const rest = brand && name.toLowerCase().startsWith(`${brand.toLowerCase()} `) ? name.slice(brand.length + 1).trim() : name;
  return rest || name;
}

/** "The Zeno 300 is expected to cost ৳5,000 less than the City 300 5G."; "" when prices say nothing. */
export function compareSentence(products: ShowcaseProduct[]): string {
  const priced = products.filter(({ price }) => price > 0).sort((a, b) => a.price - b.price);
  const [low, high] = [priced[0], priced[priced.length - 1]];
  if (priced.length < 2 || priced.length < products.length) return "";
  if (low.price === high.price) return `They ${priced.length === 2 ? "both" : "all"} cost ${taka(low.price)}.`;
  const verb = low.status === "soon" || high.status === "soon" ? "is expected to cost" : "costs";
  return `The ${shortName(low)} ${verb} ${taka(high.price - low.price)} less than the ${shortName(high)}.`;
}
