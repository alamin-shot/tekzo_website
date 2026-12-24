import { Tag, Eye } from "lucide-react";
import type { AffiliateOrder } from "@/types/affiliate";
import type { useOrdersTab } from "@/hooks/Affiliate/Tabs/OrdersTab/useOrdersTab";
import { formatNumber } from "@/lib/formatNumber";

type OrdersTabRowProps = Pick<
  ReturnType<typeof useOrdersTab>,
  | "isLight" | "setSelectedOrder"
> & {
  order: AffiliateOrder;
  isApproved: boolean;
  isDisbursed: boolean;
};

export default function OrdersTabRow({ order, isLight, isApproved, isDisbursed, setSelectedOrder }: OrdersTabRowProps) {
  return (
    <tr className={`transition group ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/60"}`}>
      <td className="py-4 pl-6">
        <span className={`font-mono font-bold block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {order.id}
        </span>
        <span className={`text-[11px] block mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          {order.formattedDate}
        </span>
      </td>

      <td className="py-4 px-4 max-w-[240px]">
        <span className={`font-medium block truncate ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {order.product}
        </span>
        <span className={`text-[10px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          {order.customerName} ({order.customerCity})
        </span>
      </td>

      <td className="py-4 px-4">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold ${
                          isLight
                            ? "bg-slate-100 border-slate-200 text-slate-700"
                            : "bg-dash-surface border-dash-border text-dash-text-secondary"
                        }`}>
          <Tag className={`w-3 h-3 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          <span>{order.referralSource}</span>
        </span>
      </td>

      <td className={`py-4 px-4 text-right font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
        ৳{formatNumber(Number(order.orderValue))}
      </td>

      <td className="py-4 px-4 text-right">
        <span className={`font-bold block ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
          +৳{formatNumber(Number(order.commission))}
        </span>
        <span className={`text-[10px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          ({order.commissionRate})
        </span>
      </td>

      <td className="py-4 px-4 text-center">
        <span
          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            isApproved
                              ? isLight
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : isDisbursed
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

      <td className="py-4 pr-6 text-center">
        <button
          type="button"
          onClick={() => setSelectedOrder(order)}
          className={`p-1.5 rounded-xl border transition cursor-pointer ${
                            isLight
                              ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900"
                              : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-muted hover:text-dash-text-primary"
                          }`}
          title="View order breakdown"
        >
          <Eye className="w-4 h-4" />
        </button>
      </td>
    </tr>
  );
}
