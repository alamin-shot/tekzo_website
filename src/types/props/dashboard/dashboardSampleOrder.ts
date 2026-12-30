import type { ReactNode } from "react";

/** Components/Dashboard/DashboardTable (no importers; its sample list is empty). */
export type DashboardSampleOrder = {
  id: number;
  placedOn: string;
  qty: number;
  total: number;
  status: string;
};

export type DashboardTableProps = {
  title?: ReactNode;
};

export type DashboardStatusBadgeProps = {
  status: string;
};

export type DashboardOrderRowProps = {
  order: DashboardSampleOrder;
};

/** Coupons page claim banner. */
export type CouponClaimMessage = {
  type: string;
  text: string;
};

/** Review history / to-review rows (API rating passed through). */
export type RatingProps = {
  rating: unknown;
};

export type ReviewRowProps = {
  review: unknown;
  isLast: boolean;
};

export type SkeletonRowProps = {
  isLast: boolean;
};

/** The points a customer has, and what the next tier asks. */
export type EliteGoal = {
  points: number;
  required: number;
  left: number;
  percent: number;
};

/** app/dashboard/elite-status/EliteContent (user from getAuthUser, tiers from /elite). */
export type EliteContentProps = {
  user?: unknown;
  tiers?: unknown;
  goal: EliteGoal;
};

/** my-sell-requests status pill (keyed by the API status code). */
export type SellRequestStatusStyle = {
  label: string;
  dot: string;
  pill: string;
};

export type StatusBadgeProps = {
  status: unknown;
};

export type DeleteConfirmModalProps = {
  request: unknown;
  onCancel: () => void;
  onConfirm: () => void;
  deleting: boolean;
};

export type SellRequestRowProps = {
  request: unknown;
  isLast: boolean;
  onDeleteClick: (request: unknown) => void;
  deleting: boolean;
};
