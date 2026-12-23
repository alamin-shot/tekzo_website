import { lengthOf } from "@/lib/json";

// `x?.length` for an API value (undefined for nullish values).
export const lengthOpt = (value: unknown): unknown => (value === null || value === undefined ? undefined : lengthOf(value));
