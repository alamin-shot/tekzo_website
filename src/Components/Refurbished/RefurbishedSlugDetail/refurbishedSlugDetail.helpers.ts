import { fieldsOf, requireString } from "@/lib/json";

// `(p.final_price || p.regular_price || 0)` in price filters / sorting (`>=` / `-` convert as Number() does)
export const priceOf = (p: unknown): number => Number(fieldsOf(p).final_price || fieldsOf(p).regular_price || 0);

// `(value || "").toLowerCase()` (a non-string value threw, as before)
export const lowerOr = (value: unknown): string => requireString(value || "").toLowerCase();
