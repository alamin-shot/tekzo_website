import type { CountdownParts } from "@/types/props/offer";

// The POS sends offer dates without a time zone ("2026-12-31 01:47:00"). They
// are Bangladesh time. `new Date()` reads them in the visitor's own time zone,
// so a deal ended hours early or late for anyone abroad.
const ZONE = "+06:00";
const NO_ZONE = /^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?))?$/;

const PARTS = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** A POS date as a timestamp in milliseconds, or null when it can't be read. */
export function parseBdTime(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const match = NO_ZONE.exec(value.trim());
  const time = Date.parse(match ? `${match[1]}T${match[2] ?? "00:00"}${ZONE}` : value);
  return Number.isNaN(time) ? null : time;
}

const partsOf = (time: number): Record<string, string> =>
  Object.fromEntries(PARTS.formatToParts(time).map(({ type, value }) => [type, value]));

/** "31 Dec" */
export function formatDealDay(time: number): string {
  const { day, month } = partsOf(time);
  return `${day} ${month}`;
}

/** "Thu 31 Dec, 1:47 AM" */
export function formatDealEnd(time: number): string {
  const { weekday, day, month, hour, minute, dayPeriod } = partsOf(time);
  return `${weekday} ${day} ${month}, ${hour}:${minute} ${dayPeriod}`;
}

/** Whole seconds from `nowSeconds` until a POS date; 0 once it has passed or can't be read. */
export function secondsUntil(value: unknown, nowSeconds: number): number {
  const end = typeof value === "number" ? value : parseBdTime(value);
  return end === null ? 0 : Math.max(0, Math.floor(end / 1000) - nowSeconds);
}

export function splitTime(seconds: number): CountdownParts {
  const total = Math.max(0, Math.floor(seconds));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    mins: Math.floor((total % 3600) / 60),
    secs: total % 60,
  };
}

/** "6d 7h left": the two largest units. */
export function shortTimeLeft(seconds: number): string {
  const { days, hours, mins, secs } = splitTime(seconds);
  if (days) return `${days}d ${hours}h left`;
  return hours ? `${hours}h ${mins}m left` : `${mins}m ${secs}s left`;
}
