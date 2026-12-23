import type { JsonRecord } from "@/types/json";

// Checked helpers for reading untyped backend JSON with the exact semantics
// of the JavaScript they replace (`a?.b`, `x || []`, `err.message`). They
// exist so converted code needs no `as` assertions; see
// docs/context/AUDIT_NOTES.md "Boundary assertions".

/** True for any non-null object (arrays included, like `typeof v === "object"`). */
export function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null;
}

/**
 * `Array.isArray` that narrows to `unknown[]` instead of `any[]`, so array
 * contents from the API stay unknown until checked. Use this in converted
 * code instead of `Array.isArray`.
 */
export function isList(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

/** `value` as a readable record, or undefined — `rec(a)?.b` behaves like JS `a?.b` for objects. */
export function rec(value: unknown): JsonRecord | undefined {
  return isRecord(value) ? value : undefined;
}

/**
 * Source for JS object destructuring (`const { a, b } = value`): throws the
 * same TypeError for null/undefined, and yields no fields for primitives.
 */
export function fieldsOf(value: unknown): JsonRecord {
  if (value === null || value === undefined) throw new TypeError("Cannot destructure a null or undefined value");
  return rec(value) ?? {};
}
