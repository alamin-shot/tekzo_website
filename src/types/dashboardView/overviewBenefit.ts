import type { StatusTone } from "@/types/dashboardView";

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
