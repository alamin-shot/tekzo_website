import type { CategoryGroupData } from "@/types/components/Categories/categoryGroup.types";
import type { JsonRecord } from "@/types/json";
import { fieldsOf, mapList, rec, sliceOf } from "@/lib/json";

/** Products shown per category. */
const PER_CATEGORY = 2;

/** What the product card reads. The rest of the API's answer would only make the page heavier. */
const CARD_FIELDS = [
  "id", "slug", "name", "category", "product_image", "regular_price", "final_price", "discount_label", "booking_amount",
  "purchase_point", "official_warranty", "is_unofficial", "is_chinese", "is_refurbished", "is_care", "is_offer",
  "is_stock", "is_upcoming", "is_prebook",
];

/** Empty fields are left out: every card would repeat them. */
function cardProduct(value: unknown): JsonRecord {
  const product = fieldsOf(value);
  const card: JsonRecord = {};
  for (const key of CARD_FIELDS) if (product[key] !== null && product[key] !== undefined) card[key] = product[key];
  const brand = rec(product.brand);
  if (brand) card.brand = { name: brand.name, slug: brand.slug };
  if (product.coupon) card.coupon = { amount: rec(product.coupon)?.amount, discount_type: rec(product.coupon)?.discount_type };
  if (product.gift) card.gift = true;
  return card;
}

export const toCategoryGroups = (categories: unknown): CategoryGroupData[] =>
  mapList(categories, (entry) => {
    const category = fieldsOf(entry);
    return {
      id: String(category.id),
      name: category.name,
      slug: String(category.slug),
      logo: category.logo,
      banner: category.banner,
      products: mapList(sliceOf(category.products, 0, PER_CATEGORY), cardProduct),
    };
  });
