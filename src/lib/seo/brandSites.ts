import { rec } from "@/lib/json";
import { BRAND_OFFICIAL_SITES } from "@/data/SEO/brandSites.data";

export function brandOfficialSite(brand: unknown): string | null {
  const b = rec(brand);
  const keys = [b?.slug, b?.name].filter(Boolean).map((k) => String(k).toLowerCase().trim());
  for (const k of keys) if (BRAND_OFFICIAL_SITES[k]) return BRAND_OFFICIAL_SITES[k];
  return null;
}
