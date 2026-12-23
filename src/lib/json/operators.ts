import { isRecord } from "@/lib/json/guards";

/**
 * JS `a + b` for API values: after ToPrimitive (objects/arrays become their
 * string form), a string on either side concatenates; otherwise both sides
 * are added as numbers. So a price sent as "1000" plus 0 gives "10000", as
 * the original code did.
 */
export function addJs(a: unknown, b: unknown): string | number {
  const x = isRecord(a) ? String(a) : a;
  const y = isRecord(b) ? String(b) : b;
  if (typeof x === "string" || typeof y === "string") return String(x) + String(y);
  return Number(x) + Number(y);
}

/**
 * JS `a > b` for two API values: after ToPrimitive (objects/arrays become
 * their string form), two strings compare as text; otherwise both sides are
 * compared as numbers.
 */
export function greaterJs(a: unknown, b: unknown): boolean {
  const x = isRecord(a) ? String(a) : a;
  const y = isRecord(b) ? String(b) : b;
  if (typeof x === "string" && typeof y === "string") return x > y;
  return Number(x) > Number(y);
}
