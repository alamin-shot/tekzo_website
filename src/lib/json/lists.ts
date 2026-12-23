import { isList, rec } from "@/lib/json/guards";

/**
 * JS `value || []` followed by an array method: falsy → [], array → itself,
 * anything else throws the TypeError the original `.map/.filter/.flat`
 * call would have thrown (callers rely on try/catch fallbacks).
 */
export function orList(value: unknown): unknown[] {
  if (!value) return [];
  if (isList(value)) return value;
  throw new TypeError("value is not an array");
}

/**
 * JS `value[0]` for a value already known to be truthy: a string's first
 * character, an array's/object's "0" entry; other primitives give undefined.
 */
export function firstOf(value: unknown): unknown {
  if (typeof value === "string") return value[0];
  return rec(value)?.[0];
}

/**
 * JS `value?.map(fn)`: null/undefined → undefined, an array → mapped,
 * anything else throws (calling a missing .map did too).
 */
export function mapOpt<T>(value: unknown, fn: (item: unknown, index: number) => T): T[] | undefined {
  if (value === null || value === undefined) return undefined;
  if (!isList(value)) throw new TypeError("value.map is not a function");
  return value.map(fn);
}

/**
 * JS `value.map(fn)` (no optional chaining): an array is mapped; anything
 * else — including null/undefined — throws, as calling a missing .map did.
 */
export function mapList<T>(value: unknown, fn: (item: unknown, index: number) => T): T[] {
  if (!isList(value)) throw new TypeError("value.map is not a function");
  return value.map(fn);
}

/**
 * JS `value[index]` (no optional chaining): throws for null/undefined; a
 * string gives its character; arrays/objects their entry; other primitives undefined.
 */
export function itemAt(value: unknown, index: number): unknown {
  if (value === null || value === undefined) throw new TypeError(`Cannot read properties of ${value} (reading '${index}')`);
  if (typeof value === "string") return value[index];
  return rec(value)?.[index];
}

/** JS `value.filter(fn)` (no optional chaining): arrays filter; anything else throws, as before. */
export function filterList(value: unknown, fn: (item: unknown, index: number) => unknown): unknown[] {
  if (!isList(value)) throw new TypeError("value.filter is not a function");
  return value.filter(fn);
}

/** JS `value.find(fn)` (no optional chaining): arrays search; anything else throws, as before. */
export function findList(value: unknown, fn: (item: unknown, index: number) => unknown): unknown {
  if (!isList(value)) throw new TypeError("value.find is not a function");
  return value.find(fn);
}

/** JS `value.findIndex(fn)` (no optional chaining): arrays search; anything else throws, as before. */
export function findIndexList(value: unknown, fn: (item: unknown, index: number) => unknown): number {
  if (!isList(value)) throw new TypeError("value.findIndex is not a function");
  return value.findIndex(fn);
}

/** JS `[...value]`: arrays copy, strings split into characters; anything else throws (not iterable). */
export function spreadList(value: unknown): unknown[] {
  if (isList(value)) return [...value];
  if (typeof value === "string") return [...value];
  throw new TypeError("value is not iterable");
}

/** JS `value?.[index]`: undefined for null/undefined, else `itemAt`. */
export function itemOpt(value: unknown, index: number): unknown {
  return value === null || value === undefined ? undefined : itemAt(value, index);
}

/** JS `value.slice(start, end)`: arrays and strings slice; anything else throws, as before. */
export function sliceOf(value: unknown, start?: number, end?: number): unknown {
  if (isList(value) || typeof value === "string") return value.slice(start, end);
  throw new TypeError("value.slice is not a function");
}
