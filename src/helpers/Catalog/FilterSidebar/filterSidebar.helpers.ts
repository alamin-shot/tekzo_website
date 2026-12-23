import { isList, rec } from "@/lib/json";

/** Logo URL for a brand / category row, when the API sent one. */
export function logoOf(items: unknown, slug: string): string {
  if (!isList(items)) return "";
  for (const it of items) {
    const r = rec(it);
    if (r?.slug !== slug) continue;
    const logo = r.primary_logo || r.logo || r.secondary_logo;
    return typeof logo === "string" ? logo : "";
  }
  return "";
}
