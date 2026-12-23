import type { OverviewActivity, OverviewData, OverviewDevice, OverviewDevices, OverviewElite, OverviewMonth, OverviewRecentOrder, OverviewSpend, OverviewTracking } from "@/types/dashboardView";

export type GrowthBadgeProps = {
  percent: number | null;
};

export type CardActionsProps = {
  href: string;
  label: string;
};

export type DashboardOverviewProps = {
  data: OverviewData;
};

export type OverviewSpendCardProps = {
  spend: OverviewSpend;
};

export type SpendingOverviewCardProps = {
  spend: OverviewSpend;
  months: OverviewMonth[];
  twelveMonthTotal: number;
};

export type EliteCardProps = {
  elite: OverviewElite;
};

export type ActivityCardProps = {
  activity: OverviewActivity;
};

export type RecentOrdersCardProps = {
  orders: OverviewRecentOrder[];
};

export type SpendingBarsProps = {
  months: OverviewMonth[];
  symbol: string;
};

export type TrendBarProps = {
  bar: OverviewMonth;
  max: number;
  symbol: string;
};

export type DevicesCardProps = {
  devices: OverviewDevices;
};

export type DeviceTileProps = {
  device: OverviewDevice;
};

export type DeviceImageProps = {
  src: string | null;
  name: string;
};

export type ClaimWarrantyModalProps = {
  serial: string;
  name: string;
  onClose: () => void;
  onSubmitted: () => void;
};

export type LiveTrackingCardProps = {
  initial: OverviewTracking[];
  flow: string[];
};
