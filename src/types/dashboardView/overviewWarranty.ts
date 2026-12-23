import type { OverviewStatusBadge, OverviewSpend, OverviewElite, OverviewActivity, OverviewMonth, OverviewTracking, OverviewRecentOrder } from "@/types/dashboardView";

export type OverviewWarranty = "active" | "expired" | "none";

export type OverviewDevice = {
  serial: string;
  name: string;
  image: string | null;
  warranty: OverviewWarranty;
  daysLeft: number | null;
  claim: OverviewStatusBadge | null;
  canClaim: boolean;
};

export type OverviewDevices = {
  count: number;
  items: OverviewDevice[];
};

export type OverviewData = {
  firstName: string;
  /** Delivery-flow step labels from GET /order-statuses, in order. */
  flow: string[];
  spend: OverviewSpend;
  /** Sum of the 12 monthly_spending entries. */
  twelveMonthTotal: number;
  elite: OverviewElite;
  activity: OverviewActivity;
  months: OverviewMonth[];
  tracking: OverviewTracking[];
  recent: OverviewRecentOrder[];
  devices: OverviewDevices;
};

/** A delivery-flow entry from GET /order-statuses (API step, 1–6). */
export type FlowStep = {
  step: number;
  label: string;
};

/** An [x, y] point on the tracking road (SVG user units). */
export type RoutePoint = [number, number];

/** Why live-tracking polling stopped: a 401 stops all polling, a 404 stops that order. */
export type LiveTrackingStop = {
  all: boolean;
  ids: number[];
};

export type LiveTrackingResult = {
  orders: OverviewTracking[];
  selected: OverviewTracking | undefined;
};
