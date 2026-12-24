import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { useOverviewTab } from "@/hooks/Affiliate/Tabs/OverviewTab/useOverviewTab";
import { formatNumber } from "@/lib/formatNumber";

type Right23TableProps = Pick<
  ReturnType<typeof useOverviewTab>,
  | "isLight" | "activeCoupon" | "handleNavClick" | "recentOrders"
>;

export default function Right23Table({ isLight, activeCoupon, handleNavClick, recentOrders }: Right23TableProps) {
  return (
    <div className={`rounded-3xl border p-6 transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        } ${activeCoupon ? "lg:col-span-2" : "lg:col-span-3"}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            Recent Attributed Orders
          </h2>
          <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Latest purchases linked to your account
          </p>
        </div>
        <Link
          href="/affiliate-program/orders"
          onClick={(e) => handleNavClick(e, "/affiliate-program/orders")}
          className={`text-xs font-bold flex items-center gap-1 cursor-pointer hover:underline ${
                isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400"
              }`}
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className={`border-b uppercase text-[10px] font-extrabold tracking-wider ${
                  isLight ? "border-slate-200 text-slate-500" : "border-dash-border text-dash-text-muted"
                }`}>
              <th className="pb-3 pl-2">Order ID</th>
              <th className="pb-3">Product</th>
              <th className="pb-3 text-right">Order Value</th>
              <th className="pb-3 text-right">Commission</th>
              <th className="pb-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border-subtle"}`}>
            {recentOrders.map((order) => (
              <tr key={order.id} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/50"}`}>
                <td className={`py-3 pl-2 font-mono font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {order.id}
                </td>
                <td className={`py-3 max-w-[180px] truncate ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                  {order.product}
                </td>
                <td className={`py-3 text-right font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  ৳{formatNumber(Number(order.orderValue))}
                </td>
                <td className={`py-3 text-right font-bold ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
                  +৳{formatNumber(Number(order.commission))}
                </td>
                <td className="py-3 text-center">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          order.commissionStatus === "Approved"
                            ? isLight
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            : order.commissionStatus === "Disbursed"
                              ? isLight
                                ? "bg-sky-50 text-sky-700 border border-sky-200"
                                : "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                              : isLight
                                ? "bg-amber-50 text-amber-700 border border-amber-200"
                                : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        }`}
                  >
                    {order.commissionStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
