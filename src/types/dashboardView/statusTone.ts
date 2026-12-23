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
