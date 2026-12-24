import { isRecord, rec } from "@/lib/json/guards";
import { firstOf } from "@/lib/json/lists";
import { formatNumber } from "@/lib/formatNumber";

/** A string, or the TypeError a string method call on a non-string would throw. */
export function requireString(value: unknown): string {
  if (typeof value === "string") return value;
  throw new TypeError("value is not a string");
}

/**
 * What JS `new Date(value)` receives for an arbitrary value: strings,
 * numbers and Dates pass through; booleans/bigints are ToNumber'd; plain API
 * objects/arrays fall back to their string form (ToPrimitive → toString), so
 * `new Date(toDateInput(v))` equals `new Date(v)` for JSON values.
 */
export function toDateInput(value: unknown): string | number | Date {
  // `new Date(null)` is the epoch (ToNumber(null) = 0), not an Invalid Date.
  if (value === null) return 0;
  if (typeof value === "string" || typeof value === "number" || value instanceof Date) return value;
  if (typeof value === "boolean" || typeof value === "bigint") return Number(value);
  return String(value);
}

/**
 * JS `value?.toLowerCase()`: null/undefined → undefined, a string → lower
 * case, anything else throws (as calling a missing method did).
 */
export function lowerOpt(value: unknown): string | undefined {
  if (value === null || value === undefined) return undefined;
  return requireString(value).toLowerCase();
}

/**
 * JS `Object.values(value)` for a non-nullish value: objects/arrays give their
 * values, a string its characters, other primitives nothing. Throws for
 * null/undefined, as Object.values does.
 */
export function valuesOf(value: unknown): unknown[] {
  if (value === null || value === undefined) throw new TypeError("Cannot convert undefined or null to object");
  if (typeof value === "string") return [...value];
  return isRecord(value) ? Object.values(value) : [];
}

/**
 * JS `Object.values(value ?? {})?.[0]?.[0]` — the first entry of an API
 * `errors` object, then its first element (a string's first character).
 * `Object.values` wraps primitives: a string gives its characters, other
 * primitives give no values.
 */
export function firstErrorOf(value: unknown): unknown {
  const first = valuesOf(value ?? {})[0];
  return first === null || first === undefined ? undefined : firstOf(first);
}

/** JS `value.length` for a value known to be non-nullish (strings and arrays have one; objects may). */
export function lengthOf(value: unknown): unknown {
  return typeof value === "string" ? value.length : rec(value)?.length;
}

/**
 * JS `value?.toLocaleString()` for JSON values: numbers get
 * thousands separators (formatNumber); strings, booleans and objects return their string
 * form (what String/Object#toLocaleString give); null/undefined → undefined.
 */
export function localeOpt(value: unknown): string | undefined {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "number") return formatNumber(value);
  return String(value);
}

/** JS `value.length` (no optional chaining): throws for null/undefined, as reading it did. */
export function lengthStrict(value: unknown): unknown {
  if (value === null || value === undefined) throw new TypeError(`Cannot read properties of ${value} (reading 'length')`);
  return lengthOf(value);
}

/** JS `value?.length` (undefined for null/undefined). */
export function lengthOpt(value: unknown): unknown {
  return value === null || value === undefined ? undefined : lengthOf(value);
}
