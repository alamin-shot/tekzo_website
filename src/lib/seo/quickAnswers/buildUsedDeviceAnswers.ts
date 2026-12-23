import type { QuickAnswers, QuickAnswerItem } from "@/types/seo";
import { rec, orList } from "@/lib/json";
import type { JsonRecord } from "@/types/json";
import {
  taka,
  isTrue,
  taglineQuote,
  brandSources,
} from "@/lib/seo/quickAnswers/quickAnswers.helpers";

// ─── Used-device (pre-owned) product page ─────────────────────────────
// `variants` here is the listing's attribute list: [{ name: "Condition", value: "Good" }, …]
export function buildUsedDeviceAnswers(device: unknown, brandTagline: unknown, path: unknown): QuickAnswers | null {
  const d = rec(device);
  if (!d?.product_name) return null;
  const name = d.product_name;
  const attr: Record<string, string> = Object.fromEntries(
    orList(d.variants)
      .map(rec)
      .filter((v): v is JsonRecord => Boolean(v?.name && v?.value))
      .map((v) => [String(v.name).toLowerCase(), String(v.value)]),
  );
  const specs = [attr.storage, attr.color].filter(Boolean).join(", ");
  const label = `used ${name}${specs ? ` (${specs})` : ""}`;
  const items: QuickAnswerItem[] = [];

  const price = Math.trunc(Number(d.final_price) || 0);
  if (price > 0) {
    let a = `This ${label} costs ${taka(price)} at TEKZO.`;
    if (Number(d.regular_price) > price) a += ` That is down from ${taka(d.regular_price)}.`;
    items.push({ q: `What is the price of this used ${name}?`, a });
  }

  const battery = Number(d.battery_health);
  if (attr.condition || battery > 0) {
    const parts: string[] = [];
    if (attr.condition) parts.push(`is in ${attr.condition} condition`);
    if (battery > 0) parts.push(`has ${battery}% battery health`);
    let a = `This ${name} ${parts.join(" and ")}.`;
    if (attr.region) a += ` It is a ${attr.region} region unit.`;
    items.push({ q: `What condition is this used ${name} in?`, a });
  }

  items.push({
    q: `Is this used ${name} available?`,
    a: isTrue(d.is_stock)
      ? `Yes. This ${name} is available at TEKZO and can be ordered online with home delivery.`
      : `No. This ${name} listing has been sold. Browse other certified used devices at TEKZO.`,
  });

  if (d.is_box !== undefined && d.is_box !== null) {
    items.push({
      q: `Does this used ${name} come with the original box?`,
      a: isTrue(d.is_box) ? `Yes. This ${name} comes with its original box.` : `No. This ${name} is sold without its original box.`,
    });
  }

  const warranty = [d.official_service_warranty, d.warranty_text].find((w) => typeof w === "string" && w.trim());
  if (warranty) items.push({ q: `Does this used ${name} have a warranty?`, a: `Yes. ${String(warranty).trim()}` });

  return {
    title: `Used ${name}: quick answers`,
    items,
    quote: taglineQuote(d.brand, brandTagline),
    sources: brandSources(d.brand),
    path,
  };
}
