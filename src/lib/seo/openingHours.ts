import { isList, rec } from "@/lib/json";
import type { JsonRecord } from "@/types/json";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const hhmm = (time: unknown): string | null => (typeof time === "string" ? (/^\d{2}:\d{2}/.exec(time)?.[0] ?? null) : null);

/** schema.org hours of the first outlet; nothing when the API gives none, rather than a guess. */
export function openingHours(outlets: unknown): JsonRecord {
  const outlet = rec(isList(outlets) ? outlets[0] : null);
  const opens = hhmm(outlet?.opens);
  const closes = hhmm(outlet?.closes);
  if (!opens || !closes) return {};
  const closed = String(outlet?.close_day ?? "").toLowerCase();
  return {
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: DAYS.filter((day) => day.toLowerCase() !== closed), opens, closes },
    ],
  };
}
