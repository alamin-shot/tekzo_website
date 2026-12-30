import { isList, rec } from "@/lib/json";
import type { SimilarModel, UsedModelStock } from "@/types/components/PreownedDevice/usedModel.types";

const MAX_SIMILAR = 6;

/** Answers cached before the API sent these counts have none: then nothing is claimed. */
export function modelStock(data: unknown): UsedModelStock {
  const d = rec(data);
  const availableCount = typeof d?.available_count === "number" ? d.available_count : null;
  return {
    availableCount,
    lowestPrice: Number(d?.lowest_price) > 0 ? Number(d?.lowest_price) : null,
    isSoldOut: availableCount === 0,
    recentlySold: isList(d?.recently_sold) ? d.recently_sold : [],
  };
}

/** Models in stock, the closest names first: iphone-15 is nearer to iphone-15-pro than to pixel-8a. */
export function similarModels(groups: unknown, slug: string): SimilarModel[] {
  const words = new Set(slug.toLowerCase().split("-"));
  const closeness = (model: SimilarModel) => model.slug.toLowerCase().split("-").filter((word) => words.has(word)).length;
  return (isList(groups) ? groups : [])
    .map((group) => {
      const product = rec(rec(group)?.product);
      return { slug: String(product?.slug ?? ""), name: String(product?.name ?? ""), available: Number(rec(group)?.total_available) || 0 };
    })
    .filter((model) => model.slug && model.name && model.available > 0 && model.slug !== slug)
    .sort((a, b) => closeness(b) - closeness(a))
    .slice(0, MAX_SIMILAR);
}
