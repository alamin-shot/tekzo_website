// The tracking object (backend doc §2) on dashboard active orders and on the
// polling response GET /customer/orders/{id}/tracking (§3).
import type { OverviewCourier, OverviewTimelineEntry, OverviewTracking, OverviewTrackingFields } from "@/types/dashboardView";
import { isList, rec } from "@/lib/json";
import { str } from "@/lib/render";
import { shortInvoice, toNumber } from "@/helpers/Dashboard/format";
import { mapStatus } from "@/helpers/Dashboard/mapStatus";

/** Courier steps arrive oldest first: group same label + time (Steadfast duplicates), newest first. */
function toTimeline(steps: unknown): OverviewTimelineEntry[] {
  const out: OverviewTimelineEntry[] = [];
  if (!isList(steps)) return out;
  for (const raw of steps) {
    const s = rec(raw);
    const label = str(s?.label);
    const at = str(s?.at);
    if (!label || !at) continue;
    const message = str(s?.message);
    const prev = out[out.length - 1];
    if (prev && prev.label === label && prev.at === at) {
      if (message) prev.messages.push(message);
    } else {
      out.push({ label, at, messages: message ? [message] : [] });
    }
  }
  return out.reverse();
}

function toCourier(raw: unknown): OverviewCourier | null {
  const c = rec(raw);
  const name = str(c?.name);
  if (!c || !name) return null;
  return {
    name,
    provider: str(c.provider) ?? "",
    statusLabel: str(c.status_label) ?? null,
    ref: str(c.consignment_id) ?? str(c.tracking_code) ?? null,
  };
}

/** `fallbackUpdatedAt` is used when last_updated_at is missing. */
export function mapTrackingFields(raw: unknown, fallbackUpdatedAt: string): OverviewTrackingFields {
  const t = rec(raw);
  return {
    courier: toCourier(t?.courier),
    trackingUrl: str(t?.tracking_url) ?? null,
    timeline: toTimeline(t?.steps),
    note: str(t?.delivery_note) ?? null,
    updatedAt: str(t?.last_updated_at) ?? fallbackUpdatedAt,
  };
}

/** One `active_orders` entry, or null when it has no usable id. */
export function mapActiveOrder(raw: unknown): OverviewTracking | null {
  const o = rec(raw);
  if (typeof o?.id !== "number") return null;
  const orderedAt = str(o.ordered_at) ?? "";
  return {
    id: o.id,
    shortInvoice: shortInvoice(str(o.invoice_number) ?? String(o.id)),
    status: mapStatus(o.status),
    currency: str(o.currency) ?? "BDT",
    total: toNumber(o.grand_total),
    due: toNumber(o.due_amount),
    orderedAt,
    ...mapTrackingFields(o.tracking, orderedAt),
  };
}

/** Merge a polling response (`data` of the 200 body) into the order we already have. */
export function applyTrackingUpdate(prev: OverviewTracking, raw: unknown): OverviewTracking {
  const u = rec(raw);
  if (!u) return prev;
  return {
    ...prev,
    status: u.status === undefined ? prev.status : mapStatus(u.status),
    ...mapTrackingFields(u, prev.updatedAt),
  };
}
