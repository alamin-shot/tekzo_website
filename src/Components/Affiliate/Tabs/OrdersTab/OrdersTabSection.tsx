import type { useOrdersTab } from "@/hooks/Affiliate/Tabs/OrdersTab/useOrdersTab";
import type { AffiliateOrder } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type OrdersTabSectionProps = Pick<ReturnType<typeof useOrdersTab>, "isLight"> & {
  selectedOrder: AffiliateOrder;
};

export default function OrdersTabSection({ isLight, selectedOrder }: OrdersTabSectionProps) {
  return (
    <div className="space-y-3 text-xs">
      <div className={`flex justify-between p-3 rounded-2xl border ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
        <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Customer & Location:</span>
        <span className={`font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {selectedOrder.customerName} ({selectedOrder.customerCity})
        </span>
      </div>

      <div className={`flex justify-between p-3 rounded-2xl border ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
        <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Attributed Product:</span>
        <span className={`font-semibold text-right max-w-[260px] truncate ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {selectedOrder.product}
        </span>
      </div>

      <div className={`flex justify-between p-3 rounded-2xl border ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
        <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Referral Method:</span>
        <span className={`font-semibold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
          {selectedOrder.referralSource}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className={`p-3 rounded-2xl border ${
                  isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
                }`}>
          <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Order Total:
          </span>
          <strong className={`text-sm font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            ৳{formatNumber(Number(selectedOrder.orderValue))}
          </strong>
        </div>

        <div className={`p-3 rounded-2xl border ${
                  isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
                }`}>
          <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Commission ({selectedOrder.commissionRate}):
          </span>
          <strong className={`text-sm font-black ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
            +৳{formatNumber(Number(selectedOrder.commission))}
          </strong>
        </div>
      </div>

      <div className={`p-3 rounded-2xl border flex items-center justify-between ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
        <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Clearance Status:</span>
        <span className={`font-bold ${
                  selectedOrder.commissionStatus === "Approved"
                    ? isLight ? "text-emerald-700" : "text-emerald-400"
                    : selectedOrder.commissionStatus === "Disbursed"
                      ? isLight ? "text-sky-700" : "text-sky-400"
                      : isLight ? "text-amber-700" : "text-amber-400"
                }`}>
          {selectedOrder.commissionStatus}
        </span>
      </div>
    </div>
  );
}
