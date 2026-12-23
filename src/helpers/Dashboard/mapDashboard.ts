// GET /customer/dashboard `data` → the overview view model (backend doc §1).
// Returns null when the response lacks the new keys, so the page shows its
// "not available" state (same as a failed request).
import type { OverviewBenefit, OverviewData, OverviewDevice, OverviewRecentOrder, OverviewTracking } from "@/types/dashboardView";
import { isList, rec } from "@/lib/json";
import { str } from "@/lib/render";
import { toNumber, toNumberOrNull } from "@/helpers/Dashboard/format";
import { mapDevice, mapMonths, mapRecentOrder } from "@/helpers/Dashboard/mapLists";
import { flowSteps } from "@/helpers/Dashboard/mapStatus";
import { mapActiveOrder } from "@/helpers/Dashboard/mapTracking";

const isPresent = <T,>(value: T | null): value is T => value !== null;

function benefitsOf(raw: unknown): OverviewBenefit[] {
  if (!isList(raw)) return [];
  const out: OverviewBenefit[] = [];
  for (const entry of raw) {
    const b = rec(entry);
    const title = str(b?.title);
    if (title) out.push({ title, available: b?.available === true });
  }
  return out;
}

export function mapDashboard(raw: unknown, statuses: unknown[]): OverviewData | null {
  const api = rec(raw);
  const spending = rec(api?.spending);
  const growth = rec(api?.spending_growth);
  const elite = rec(api?.elite_progress);
  if (!api || !spending || !growth || !elite || !isList(api.monthly_spending)) return null;

  const profile = rec(api.profile);
  // statistics keeps its camelCase keys for now (doc "Data formats"); the
  // snake_case names are accepted too, as the existing page does.
  const stats = rec(api.statistics);
  const ship = rec(rec(api.default_addresses)?.shippingAddress);
  const devices = rec(api.devices);
  const current = rec(elite.current);
  const next = rec(elite.next);
  const name = str(profile?.name) ?? "";
  const months = mapMonths(api.monthly_spending);

  const total = toNumber(spending.total);
  const online = toNumber(spending.online);
  const shipStreet = str(ship?.street);
  const shipDistrict = str(rec(ship?.district)?.name);

  const tracking: OverviewTracking[] = isList(api.active_orders) ? api.active_orders.map(mapActiveOrder).filter(isPresent) : [];
  const recent: OverviewRecentOrder[] = isList(api.recent_orders)
    ? api.recent_orders.map((o) => mapRecentOrder(o, statuses)).filter(isPresent)
    : [];
  const deviceItems: OverviewDevice[] = isList(devices?.items) ? devices.items.map(mapDevice).filter(isPresent) : [];

  return {
    firstName: name.split(/\s+/)[0] || "there",
    flow: flowSteps(statuses),
    spend: {
      currency: str(spending.currency) ?? "BDT",
      total,
      online,
      inStore: toNumber(spending.in_store),
      due: toNumber(spending.amount_due),
      onlineShare: total > 0 ? Math.min(1, Math.max(0, online / total)) : 0,
      thisMonth: toNumber(growth.this_month),
      lastMonth: toNumber(growth.last_month),
      changePercent: toNumberOrNull(growth.change_percent),
    },
    twelveMonthTotal: months.reduce((sum, m) => sum + m.total, 0),
    elite: {
      tier: str(current?.status_name) ?? null,
      tierPoint: toNumber(current?.point),
      points: toNumber(elite.points),
      nextTier: str(next?.status_name) ?? null,
      nextPoint: toNumberOrNull(next?.point),
      toNext: toNumber(elite.points_to_next),
      percent: Math.min(100, Math.max(0, toNumber(elite.progress_percent))),
      benefits: benefitsOf(rec(profile?.elite)?.benefits),
    },
    activity: {
      orders: toNumber(stats?.totalOrder ?? stats?.total_orders),
      cart: toNumber(stats?.totalCart ?? stats?.total_cart),
      wishlist: toNumber(stats?.totalWishlist ?? stats?.total_wishlist),
      shipTo: shipStreet || shipDistrict
        ? { label: str(ship?.label) ?? "", line: [shipStreet, shipDistrict].filter(Boolean).join(", ") }
        : null,
    },
    months,
    tracking,
    recent,
    devices: { count: toNumber(devices?.count), items: deviceItems },
  };
}
