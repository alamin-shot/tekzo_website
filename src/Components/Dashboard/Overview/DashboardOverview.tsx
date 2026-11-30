import type { DashboardOverviewProps } from "@/types/props/dashboard";
import ActivityCard from "./cards/ActivityCard";
import EliteCard from "./cards/EliteCard";
import RecentOrdersCard from "./cards/RecentOrdersCard";
import SpendingOverviewCard from "./cards/SpendingOverviewCard";
import TotalSpentCard from "./cards/TotalSpentCard";
import DevicesCard from "./devices/DevicesCard";
import LiveTrackingCard from "./tracking/LiveTrackingCard";

/**
 * Dashboard overview for /dashboard/dashboard (GET /customer/dashboard).
 * Server component; only the tracking card and the device tiles are client leaves.
 */
export default function DashboardOverview({ data }: DashboardOverviewProps) {
  return (
    <div className="w-full space-y-6 text-dash-text-primary">
      {/* header styled like the other dashboard pages (order-status/[id]/page.tsx:414-419) */}
      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Hi, {data.firstName}</h1>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-0.5">Your spending, rewards, deliveries and devices at a glance</p>
      </div>

      <div className="grid grid-cols-1 items-start gap-3 2xl:grid-cols-[minmax(0,3fr)_minmax(340px,1.25fr)]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <TotalSpentCard spend={data.spend} />
          <EliteCard elite={data.elite} />
          <ActivityCard activity={data.activity} />
          <div className="md:col-span-3">
            <SpendingOverviewCard months={data.months} spend={data.spend} twelveMonthTotal={data.twelveMonthTotal} />
          </div>
          <div className="md:col-span-3">
            <RecentOrdersCard orders={data.recent} />
          </div>
        </div>

        <aside className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 2xl:grid-cols-1">
          <LiveTrackingCard initial={data.tracking} flow={data.flow} />
          <DevicesCard devices={data.devices} />
        </aside>
      </div>
    </div>
  );
}
