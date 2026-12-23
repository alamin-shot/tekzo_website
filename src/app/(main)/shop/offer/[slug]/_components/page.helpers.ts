import { requireString } from "@/lib/json";

// `description?.replace(/<[^>]*>/g, "").slice(0, 160)` — a non-string threw; kept.
export const plainDescription = (value: unknown): string | undefined =>
  value === null || value === undefined ? undefined : requireString(value).replace(/<[^>]*>/g, "").slice(0, 160);
