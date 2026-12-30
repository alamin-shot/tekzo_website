import type {
  ListedBrandSignals,
  ListingAnswersInput,
  QuickAnswers,
  QuickAnswerItem,
} from "@/types/seo";
import type { JsonRecord } from "@/types/json";
import { rec, isList } from "@/lib/json";
import {
  brandSources,
  taglineQuote,
  taka,
  isTrue,
} from "@/lib/seo/quickAnswers/quickAnswers.helpers";

// Brands present in a product list, most common first (listing APIs embed
// the brand object, including its CMS tagline).
export function listedBrandSignals(list: unknown[]): ListedBrandSignals {
  const counts = new Map<unknown, { brand: JsonRecord; n: number }>();
  for (const item of list) {
    const b = rec(rec(item)?.brand);
    if (!b?.name) continue;
    const key = b.slug || b.name;
    const entry = counts.get(key) || { brand: b, n: 0 };
    entry.n += 1;
    counts.set(key, entry);
  }
  const ranked = [...counts.values()].sort((a, b) => b.n - a.n).map((e) => e.brand);
  const sources = ranked.flatMap(brandSources).slice(0, 4);
  const top = ranked.find((b) => typeof b.tagline === "string" && b.tagline.trim());
  return { quote: top ? taglineQuote(top, top.tagline) : null, sources };
}

// ─── Brand / category listing page ────────────────────────────────────
// `kind` is "brand" or "category"; `entity` is { name, slug } for that page.
export function buildListingAnswers({ kind, entity, products, total, brand, tagline, path }: ListingAnswersInput): QuickAnswers | null {
  const label = rec(entity)?.name;
  const list = (isList(products) ? products : []).filter((item) => rec(item)?.product_name);
  if (!label || !list.length) return null;

  const n = list.length;
  const count = Number(total) > 0 ? Number(total) : n;
  const items: QuickAnswerItem[] = [];

  const prices = list.map((item) => Math.trunc(Number(rec(item)?.final_price) || 0)).filter((x) => x > 0);
  if (prices.length) {
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const scope = count > n ? `the ${n} ${label} products shown on this page` : `${label} products at TEKZO`;
    items.push({
      q: `What is the ${label}${kind === "brand" ? " product" : ""} price in Bangladesh?`,
      a: min === max ? `Prices for ${scope} are ${taka(min)}.` : `Prices for ${scope} range from ${taka(min)} to ${taka(max)}.`,
    });
  }

  items.push({
    q: `How many ${label} products does TEKZO sell?`,
    a: `TEKZO currently lists ${count} ${label} product${count === 1 ? "" : "s"}${kind === "brand" ? "" : " across all brands"}.`,
  });

  const inStock = list.filter((item) => isTrue(rec(item)?.is_stock)).length;
  items.push({
    q: `Are ${label} products in stock?`,
    a:
      inStock === 0
        ? `None of the ${label} products shown here are in stock right now. Contact TEKZO support to be notified when they are back.`
        : `Yes. ${inStock === n ? `All ${n}` : `${inStock} of the ${n}`} ${label} products shown here ${inStock === 1 ? "is" : "are"} in stock and can be ordered online for home delivery.`,
  });

  const official = list.filter((item) => isTrue(rec(item)?.official_warranty)).length;
  if (official > 0) {
    items.push({
      q: `Do ${label} products at TEKZO have an official warranty?`,
      a:
        official === n
          ? `Yes. ${n === 1 ? "The" : `All ${n}`} ${label} product${n === 1 ? "" : "s"} shown here come${n === 1 ? "s" : ""} with an official brand warranty.`
          : `Yes. ${official} of the ${n} ${label} products shown here come with an official brand warranty.`,
    });
  }

  return {
    title: `${label} at TEKZO: quick answers`,
    items,
    // Brand page: that brand. Category page: derived from the brands actually
    // listed — official sites of each (max 4), motto of the most common one.
    ...(brand ? { quote: taglineQuote(brand, tagline), sources: brandSources(brand) } : listedBrandSignals(list)),
    path,
  };
}
