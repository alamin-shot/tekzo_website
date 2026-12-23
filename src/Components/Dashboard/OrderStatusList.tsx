"use client";

import type { OrderStatusListProps } from "@/types/props/dashboard";
import { useOrderStatusList } from "@/Components/Dashboard/OrderStatusList/hooks/useOrderStatusList";
import TrackTable from "@/Components/Dashboard/OrderStatusList/TrackTable";

export default function OrderStatusList({ statusCode, title }: OrderStatusListProps) {
  const { filteredOrders, search, setSearch, error, loading } = useOrderStatusList({ statusCode });

  return (
    <div className="w-full space-y-6 animate-in fade-in-50 duration-300">
      <title>{title} - Tekzo Dashboard</title>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200/80 dark:border-white/10">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight capitalize">
            {title}
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Filtered overview of your gadget orders in {title.toLowerCase()} status
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.06] text-xs font-bold text-slate-600 dark:text-slate-300 w-fit">
          <span>{filteredOrders.length} Order{filteredOrders.length !== 1 ? "s" : ""}</span>
        </div>
      </div>

      <TrackTable
        search={search}
        setSearch={setSearch}
        error={error}
        loading={loading}
        filteredOrders={filteredOrders}
      />
    </div>
  );
}
