import { mediaSrc } from "@/helpers/media";
import { isInStockFlag, isUpcomingFlag } from "@/helpers/stock";
import { pickTints } from "@/helpers/Showcase/tint.helpers";
import { fieldsOf, rec } from "@/lib/json";
import type { JsonRecord } from "@/types/json";
import type { ProductLook, ShowcaseProduct, ShowcaseStatus } from "@/types/components/Showcase/showcase.types";

const textOf = (value: unknown): string => (typeof value === "string" || typeof value === "number" ? String(value).trim() : "");
const amountOf = (value: unknown): number => Math.max(0, Math.trunc(Number(value) || 0));
const nameOf = (value: unknown): string => textOf(rec(value)?.name);
const isOn = (value: unknown): boolean => value === true || value === 1 || value === "1" || value === "true";

/** A coming product is never "out of stock", though the API marks it so. */
export function statusOf(raw: JsonRecord): ShowcaseStatus {
  if (isUpcomingFlag(raw.is_upcoming)) return "soon";
  return isInStockFlag(raw.is_stock) || isOn(raw.is_prebook) ? "ready" : "out";
}

export const photoOf = (raw: unknown): string => mediaSrc(rec(raw)?.product_image);

/** Listed products ready to draw. One without a link or a name can't be shown. */
export function toShowcaseProducts(list: unknown[], looks: ProductLook[]): ShowcaseProduct[] {
  const tints = pickTints(looks.map((look) => look.colour), list.map((raw) => textOf(rec(raw)?.id)));
  return list.flatMap((item, index) => {
    const raw = fieldsOf(item);
    const [slug, name] = [textOf(raw.slug), textOf(raw.product_name)];
    if (!slug || !name) return [];
    const status = statusOf(raw);
    const price = amountOf(raw.final_price) || amountOf(raw.regular_price);
    const regular = amountOf(raw.regular_price);
    return [{
      id: textOf(raw.id) || slug,
      slug,
      name,
      photo: photoOf(raw),
      shape: looks[index].shape,
      tint: tints[index],
      brand: nameOf(raw.brand),
      category: nameOf(raw.category),
      status,
      bookable: isOn(raw.is_prebook),
      price,
      oldPrice: status !== "soon" && regular > price ? regular : 0,
      points: amountOf(raw.purchase_point),
      booking: 0,
      officialWarranty: isOn(raw.official_warranty),
      serviceWarranty: false,
      tekzoCare: isOn(raw.is_care),
    }];
  });
}
