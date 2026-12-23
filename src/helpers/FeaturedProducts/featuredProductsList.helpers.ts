import { requireString } from "@/lib/json";

// `(x || "").toLowerCase()` — a truthy non-string threw before; kept.
export const lower = (value: unknown): string => requireString(value || "").toLowerCase();
