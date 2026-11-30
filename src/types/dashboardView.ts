// View models for the dashboard overview on /dashboard/dashboard.
// Produced from the raw GET /customer/dashboard, GET /order-statuses and
// GET /customer/orders/{id}/tracking payloads by src/lib/dashboard/map*.ts;
// components never read the snake_case API fields directly.

/** Badge colour family; maps the API `color` (info | success | warning | danger | dark | secondary). */
export type StatusTone = "info" | "success" | "warning" | "danger" | "neutral";

/** An order status from GET /order-statuses or an order's `status` object. */
export type OverviewStatus = {
  key: string;
  label: string;
  tone: StatusTone;
  group: string;
  isFinal: boolean;
  /** 0-based index into the delivery flow; null = outside the flow (on hold, cancelled, unknown…). */
  step: number | null;
};

/** One courier update; entries with the same label and time are grouped. */
export type OverviewTimelineEntry = {
  label: string;
  messages: string[];
  at: string;
};

export type OverviewCourier = {
  name: string;
  provider: string;
  statusLabel: string | null;
  ref: string | null;
};

/** The tracking-object fields shared by an active order and a polling response. */
export type OverviewTrackingFields = {
  courier: OverviewCourier | null;
  trackingUrl: string | null;
  /** Newest first. */
  timeline: OverviewTimelineEntry[];
  note: string | null;
  updatedAt: string;
};

export type OverviewTracking = OverviewTrackingFields & {
  id: number;
  shortInvoice: string;
  status: OverviewStatus;
  currency: string;
  total: number;
  due: number;
  orderedAt: string;
};

export type OverviewSpend = {
  currency: string;
  total: number;
  online: number;
  inStore: number;
  due: number;
  /** 0–1 */
  onlineShare: number;
  thisMonth: number;
  lastMonth: number;
  /** null = nothing spent last month ("New"). */
  changePercent: number | null;
};

export type OverviewBenefit = {
  title: string;
  available: boolean;
};

export type OverviewElite = {
  tier: string | null;
  tierPoint: number;
  points: number;
  nextTier: string | null;
  nextPoint: number | null;
  toNext: number;
  percent: number;
  benefits: OverviewBenefit[];
};

export type OverviewShipTo = {
  label: string;
  line: string;
};

export type OverviewActivity = {
  orders: number;
  cart: number;
  wishlist: number;
  shipTo: OverviewShipTo | null;
};

export type OverviewMonth = {
  /** "2026-03" */
  key: string;
  /** "Mar" */
  label: string;
  online: number;
  /** Clamped to ≥ 0 (returns can make it negative). */
  inStore: number;
  total: number;
  isPeak: boolean;
  isCurrent: boolean;
};

export type OverviewStatusBadge = {
  label: string;
  tone: StatusTone;
};

export type OverviewRecentOrder = {
  id: number;
  shortInvoice: string;
  date: string;
  total: number;
  due: number;
  payment: string;
  status: OverviewStatusBadge;
};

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
