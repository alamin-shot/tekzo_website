import { rec } from "@/lib/json";

// `cartItems?.length` as the JS read it (strings and arrays have a length).
export const lengthOf = (value: unknown): unknown => (typeof value === "string" ? value.length : rec(value)?.length);
