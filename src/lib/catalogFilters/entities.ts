import { isList, findList, rec, fieldsOf } from "@/lib/json";
import type { CatalogOptionItem } from "@/types/props/catalogFilter";

/** Display name for a slug in a raw { slug, name } list (falls back to the slug). */
export function nameForSlug(items: unknown, slug: string): string {
  if (!slug || !isList(items)) return slug;
  const hit = findList(items, (it) => rec(it)?.slug === slug);
  const name = rec(hit)?.name;
  return typeof name === "string" && name ? name : slug;
}

/** The { slug, name } entries of a raw list, skipping malformed rows and the "All Products" pseudo-entry. */
export function optionItems(items: unknown): CatalogOptionItem[] {
  if (!isList(items)) return [];
  const out: CatalogOptionItem[] = [];
  for (const it of items) {
    const r = rec(it);
    if (!r) continue;
    const { slug, name } = fieldsOf(r);
    if (typeof slug !== "string" || !slug || typeof name !== "string" || !name) continue;
    if (name === "All Products" || slug === "all") continue;
    out.push({ slug, name });
  }
  return out;
}

/** A listing's total: the pagination total when it has one, else the list length. */
export function totalOf(pagination: unknown, list: unknown): number {
  const t = Number(rec(pagination)?.total);
  if (Number.isFinite(t) && t >= 0 && rec(pagination)?.total !== undefined && rec(pagination)?.total !== null) return t;
  return isList(list) ? list.length : 0;
}
