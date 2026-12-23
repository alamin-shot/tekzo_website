import { rec } from "@/lib/json";

/** A real GTIN: 8, 12, 13 or 14 digits with a correct check digit. Google drops the product for a wrong one. */
export function validGtin(value: unknown): string | undefined {
  const code = String(value ?? "").replace(/[\s-]/g, "");
  if (!/^(\d{8}|\d{12,14})$/.test(code) || /^0+$/.test(code)) return undefined;
  const sum = [...code].reverse().reduce((total, digit, index) => total + Number(digit) * (index % 2 ? 3 : 1), 0);
  return sum % 10 === 0 ? code : undefined;
}

/** Barcode and maker's part number for structured data: the variant's own, else the product's. */
export function productCodes(product: unknown, variant: unknown): { gtin?: string; mpn?: string } {
  const [p, v] = [rec(product), rec(variant)];
  const gtin = validGtin(v?.gtin) ?? validGtin(p?.gtin);
  const mpn = String(v?.mpn || p?.mpn || "").trim();
  return { ...(gtin ? { gtin } : {}), ...(mpn ? { mpn } : {}) };
}
