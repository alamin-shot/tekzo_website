import type { OverviewCourier, OverviewStatus, OverviewTimelineEntry, OverviewTracking, RoutePoint } from "@/types/dashboardView";

export type OrderSwitcherProps = {
  orders: OverviewTracking[];
  selectedId: number;
  onSelect: (id: number) => void;
};

export type OffFlowNoticeProps = {
  status: OverviewStatus;
};

export type CourierPanelProps = {
  courier: OverviewCourier | null;
  timeline: OverviewTimelineEntry[];
  updatedAt: string;
};

export type CourierTimelineProps = {
  entries: OverviewTimelineEntry[];
};

export type TrackingFooterProps = {
  due: number;
  total: number;
  currency: string;
  trackingUrl: string | null;
};

export type TrackingRouteProps = {
  /** Step labels from GET /order-statuses. */
  flow: string[];
  /** 0-based, < flow.length. */
  step: number;
  label: string;
  note: string | null;
};

export type RouteLabelsProps = {
  x: number;
  y: number;
  step: number;
  total: number;
  note: string | null;
};

export type StepDotsProps = {
  route: RoutePoint[];
  step: number;
};

export type StepPillsProps = {
  flow: string[];
  step: number;
};

export type TruckProps = {
  /** Gradient id prefix from <TruckDefs id>. */
  id: string;
  moving: boolean;
};

export type TruckDefsProps = {
  id: string;
};

export type WheelProps = {
  id: string;
  cx: number;
  spinning: boolean;
};

export type DashboardLogoProps = {
  /** company_logo from /settings; falls back to the bundled wordmark. */
  src?: string | null;
  /** Height utility for the wordmark, e.g. "h-5"; width follows the aspect ratio. */
  className?: string;
};
