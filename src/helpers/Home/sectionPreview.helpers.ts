import type { SectionPreviewItem } from "@/types/components/Home/sectionPreview.types";
import { batteryLabel } from "@/helpers/batteryLabel";
import { formatNumber } from "@/lib/formatNumber";
import { isList, rec } from "@/lib/json";

const priceText = (value: unknown): string => (Number(value) > 0 ? `৳${formatNumber(Math.trunc(Number(value)))}` : "");

/** The used phones of the home slider: name, battery health, price. */
export function usedPhonePreview(products: unknown): SectionPreviewItem[] {
  if (!isList(products)) return [];
  return products.map(rec).filter((p) => p?.slug && p?.product_name).map((p) => {
    const battery = batteryLabel(p?.battery_health);
    return {
      href: `/used-device/product/${String(p?.slug)}?preOwnedId=${String(p?.id)}`,
      name: `Used ${String(p?.product_name)}`,
      details: [battery && `Battery health ${battery}`, priceText(p?.final_price ?? p?.regular_price)].filter(Boolean).join(" · "),
    };
  });
}

/** "Anker Products in Action" while every video shows one brand; the videos are chosen in the POS. */
export function reelsTitle(reels: unknown): string {
  const brands = new Set(isList(reels) ? reels.map((reel) => rec(rec(rec(reel)?.product)?.brand)?.name) : []);
  const [brand] = brands;
  return brands.size === 1 && brand ? `${String(brand)} Products in Action` : "Our Products in Action";
}

/** The products shown in the home videos. */
export function reelPreview(reels: unknown): SectionPreviewItem[] {
  if (!isList(reels)) return [];
  return reels.map((reel) => rec(rec(reel)?.product)).filter((p) => p?.slug && p?.product_name).map((p) => ({
    href: `/product/${String(p?.slug)}`,
    name: String(p?.product_name),
    details: priceText(p?.final_price),
  }));
}
