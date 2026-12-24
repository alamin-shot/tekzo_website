import { formatNumber } from "@/lib/formatNumber";

// Formatting for the dashboard overview. Dates and months are shown in the
// shop's timezone (backend doc: "Convert them to local time for display").

const TZ = "Asia/Dhaka";

/** A finite number from an API value (numbers, or legacy money strings like "1500.00"); 0 otherwise. */
export function toNumber(value: unknown): number {
  const n = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(n) ? n : 0;
}

/** A finite number, or null when the API sent null / nothing usable. */
export function toNumberOrNull(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(n) ? n : null;
}

export const currencySymbol = (currency: string): string => (currency === "BDT" ? "৳" : `${currency} `);

export const money = (n: number, currency = "BDT"): string =>
  `${currencySymbol(currency)}${formatNumber(Math.round(n))}`;

export const compact = (n: number): string =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export const points = (n: number): string => formatNumber(n);

/** "2026-11" → "Nov" */
export const monthLabel = (ym: string): string => {
  const d = new Date(`${ym}-01T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? ym : d.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
};

export const shortDate = (iso: string): string => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: TZ });
};

export const dateTime = (iso: string): string => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, timeZone: TZ });
};

/** This month in the shop's timezone, e.g. "2026-11". */
export const currentMonthKey = (): string => new Date().toLocaleDateString("en-CA", { timeZone: TZ }).slice(0, 7);

/** "just now" / "5 min ago" / "3 h ago" / a short date. `nowMs` comes from the client clock only. */
export function timeAgo(iso: string, nowMs: number): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "—";
  const s = Math.max(0, Math.round((nowMs - then) / 1000));
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return shortDate(iso);
}

/** "ORD-20261128-001931" → "#001931" */
export const shortInvoice = (invoice: string): string => `#${invoice.split("-").pop() || invoice}`;
