import { rec, requireString } from "@/lib/json";

/** `target` is the lower-cased category slug without dashes and underscores. */
export function matchesCategory(p: unknown, target: string): boolean {
  const item = rec(p);
  const category = item?.category;
  const slug = requireString(rec(category)?.slug || item?.category_slug || (typeof category === "string" ? category : ""))
    .toLowerCase()
    .replace(/[-_]/g, "");
  const name = requireString(rec(category)?.name || "")
    .toLowerCase()
    .replace(/[-_]/g, "");
  return slug === target || name === target || slug.includes(target);
}

/** Brand slug or name, else the product-line names buyers know the brand by. */
export function matchesBrand(p: unknown, target: string): boolean {
  const item = rec(p);
  const bSlug = requireString(rec(item?.brand)?.slug || item?.brand_slug || "").toLowerCase();
  const bName = requireString(rec(item?.brand)?.name || "").toLowerCase();
  const pName = requireString(item?.product_name || "").toLowerCase();

  if (bSlug && (bSlug === target || bName === target)) return true;

  if (target === "samsung" && (pName.includes("samsung") || pName.includes("galaxy"))) {
    return true;
  }
  if (target === "xiaomi" && (pName.includes("xiaomi") || pName.includes("redmi") || pName.includes("poco") || pName.includes("mi "))) {
    return true;
  }
  if (
    target === "apple" &&
    (pName.includes("apple") ||
      pName.includes("iphone") ||
      pName.includes("ipad") ||
      pName.includes("macbook") ||
      pName.includes("airpods") ||
      pName.includes("watch"))
  ) {
    return true;
  }
  if (target === "nothing" && (pName.includes("nothing") || pName.includes("cmf"))) {
    return true;
  }
  if (target === "oneplus" && (pName.includes("oneplus") || pName.includes("one plus") || pName.includes("nord"))) {
    return true;
  }
  if (target === "realme" && (pName.includes("realme") || pName.includes("narzo"))) {
    return true;
  }
  if (target === "google" && (pName.includes("google") || pName.includes("pixel"))) {
    return true;
  }
  if (target === "motorola" && (pName.includes("motorola") || pName.includes("moto"))) {
    return true;
  }

  return pName.includes(target);
}
