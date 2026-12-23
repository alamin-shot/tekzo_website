// monthly_spending, devices and recent_orders (backend doc §1, §5).
import type { OverviewDevice, OverviewMonth, OverviewRecentOrder } from "@/types/dashboardView";
import { isList, rec } from "@/lib/json";
import { str } from "@/lib/render";
import { currentMonthKey, monthLabel, shortDate, shortInvoice, toNumber, toNumberOrNull } from "@/helpers/Dashboard/format";
import { legacyStatus, toTone } from "@/helpers/Dashboard/mapStatus";
import { isOrderPayable } from "@/helpers/Dashboard/orderStatus";

/** Always 12 entries, oldest first (doc §1). A negative in-store month is drawn as 0. */
export function mapMonths(raw: unknown): OverviewMonth[] {
  if (!isList(raw)) return [];
  const now = currentMonthKey();
  const bars = raw.map((entry) => {
    const r = rec(entry);
    const key = str(r?.month) ?? "";
    const online = Math.max(0, toNumber(r?.online));
    const inStore = Math.max(0, toNumber(r?.in_store));
    return { key, label: monthLabel(key), online, inStore, total: online + inStore };
  });
  const peak = Math.max(0, ...bars.map((b) => b.total));
  const hasNow = bars.some((b) => b.key === now);
  return bars.map((b, i) => ({
    ...b,
    isPeak: peak > 0 && b.total === peak,
    isCurrent: b.key === now || (!hasNow && i === bars.length - 1),
  }));
}

/** One device; null when it has no serial number. */
export function mapDevice(raw: unknown): OverviewDevice | null {
  const d = rec(raw);
  const serial = str(d?.serial_number);
  if (!d || !serial) return null;
  const under = d.is_under_warranty;
  const warranty = under === true ? "active" : under === false ? "expired" : "none";
  const claim = rec(d.warranty_claim);
  const claimStatus = rec(claim?.status);
  return {
    serial,
    name: str(d.product_name) ?? "Device",
    image: str(d.product_image) || null,
    warranty,
    daysLeft: toNumberOrNull(d.warranty_days_left),
    claim: claim ? { label: str(claimStatus?.label) ?? "Submitted", tone: toTone(claimStatus?.color) } : null,
    // Only one claim per device (doc §1).
    canClaim: under === true && d.warranty_claim === null,
  };
}

/** Legacy shape: money as strings, `{ name, color }` status, `payment_status`. */
export function mapRecentOrder(raw: unknown, statuses: unknown[]): OverviewRecentOrder | null {
  const o = rec(raw);
  if (typeof o?.id !== "number") return null;
  const pay = rec(o.payment_status);
  const payment = [str(pay?.method), str(pay?.status)].filter(Boolean).join(" · ");
  return {
    id: o.id,
    shortInvoice: shortInvoice(str(o.invoice_number) ?? String(o.id)),
    date: shortDate(str(o.created_at) ?? ""),
    total: toNumber(o.grand_total),
    // A rejected or returned order owes nothing, whatever its stored balance.
    due: isOrderPayable(o) ? toNumber(o.due_amount) : 0,
    payment: payment || "—",
    status: legacyStatus(o.status, statuses),
  };
}
