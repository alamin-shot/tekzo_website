import { MAX_BRAND_LOOKUPS } from "@/data/FeaturedProducts/featuredPage.data";
import { clawProducts, featuredQuery, matchesSearch, scaleSet, sortFeatured, toFeaturedProducts } from "@/helpers/FeaturedProducts/featuredPage.helpers";
import { photoOf } from "@/helpers/Showcase/showcaseProduct.helpers";
import { isList, rec } from "@/lib/json";
import { getCategories } from "@/services/api/catalog/categories";
import { getProduct, readFeaturedProducts } from "@/services/api/product";
import { getProductLooks } from "@/services/media/productLook.service";
import type { FeaturedPage } from "@/types/components/FeaturedProducts/featuredPage.types";
import type { SearchParamsRecord } from "@/types/route";

// Server only (reads photos with sharp): import it from here, not from services/api/index.ts.

/** "" when it can't be read: a search then goes by name and category. */
const brandOf = async (raw: unknown): Promise<string> => {
  try {
    return String(rec(rec(await getProduct(rec(raw)?.slug))?.brand)?.name ?? "");
  } catch {
    return "";
  }
};

async function searchFeatured(list: unknown[], search: string): Promise<unknown[]> {
  if (!search) return list;
  // The same cached answers as the product pages; asked for only when somebody searches
  const brands = await Promise.all(list.slice(0, MAX_BRAND_LOOKUPS).map((raw) => (matchesSearch(raw, search) ? "" : brandOf(raw))));
  return list.filter((raw, index) => matchesSearch(raw, search, brands[index]));
}

async function parentsOfCategories(): Promise<Map<number, number>> {
  const categories = await getCategories();
  return new Map((isList(categories) ? categories : []).map((item) => [Number(rec(item)?.id), Number(rec(item)?.parent_id)]));
}

export async function getFeaturedPage(params: SearchParamsRecord | undefined): Promise<FeaturedPage> {
  const query = featuredQuery(params);
  const { products: list, failed } = await readFeaturedProducts();
  const raw = await searchFeatured(list, query.search);
  const isFront = !query.search && !query.sort;
  const [looks, parents] = await Promise.all([getProductLooks(raw.map(photoOf)), isFront ? parentsOfCategories() : new Map<number, number>()]);
  const products = sortFeatured(toFeaturedProducts(raw, looks), query.sort);
  return { failed, query, raw, products, scenes: isFront ? { claw: clawProducts(products), scale: scaleSet(products, raw, parents) } : null };
}
