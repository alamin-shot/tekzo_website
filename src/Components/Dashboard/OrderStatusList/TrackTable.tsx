import { Search } from "lucide-react";
import { nodeOf, idKey } from "@/lib/render";
import { columns } from "@/Components/Dashboard/OrderStatusList/orderStatusList.data";
import { SkeletonRow } from "@/Components/Dashboard/OrderStatusList/SkeletonRow";
import { fieldsOf } from "@/lib/json";
import { orderStatusBadge } from "@/lib/dashboard/orderStatus";
import TrackRow from "@/Components/Dashboard/OrderStatusList/TrackRow";
import { EmptyState } from "@/Components/Dashboard/OrderStatusList/EmptyState";
import type { useOrderStatusList } from "@/Components/Dashboard/OrderStatusList/hooks/useOrderStatusList";

type TrackTableProps = Pick<
  ReturnType<typeof useOrderStatusList>,
  | "search" | "setSearch" | "loading" | "filteredOrders"
> & {
  error: unknown;
};

export default function TrackTable({ search, setSearch, error, loading, filteredOrders }: TrackTableProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs p-5 sm:p-6 lg:p-8 space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search by invoice number or payment method..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-slate-50/80 dark:bg-white/[0.03] rounded-2xl pl-11 pr-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200/80 dark:border-white/[0.06] focus:outline-none focus:ring-2 focus:ring-[#02a98e]/20 focus:border-[#02a98e] transition-all"
        />
      </div>

      {nodeOf(error && (
        <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold rounded-2xl px-4 py-3">
          {nodeOf(error)}
        </div>
      ))}

      <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-white/[0.06]">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/80 dark:bg-white/[0.02] border-b border-slate-100 dark:border-white/[0.06] text-slate-400 dark:text-slate-500 text-[11px] font-bold uppercase tracking-wider">
              {columns.map((col) => (
                <th key={col} className="px-6 py-3.5 whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/[0.04]">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
            ) : filteredOrders.length > 0 ? (
              filteredOrders.map((order) => {
                const o = fieldsOf(order);
                const badge = orderStatusBadge(o.status);
                const StatusIcon = badge.icon;
                return (
                  <TrackRow
                    key={idKey(order)}
                    o={o}
                    badge={badge}
                    StatusIcon={StatusIcon}
                  />
                );
              })
            ) : (
              <tr>
                <td colSpan={6}>
                  <EmptyState />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
