import { X } from "lucide-react";
import OrdersTabSection from "@/Components/Affiliate/Tabs/OrdersTab/OrdersTabSection";
import type { useOrdersTab } from "@/Components/Affiliate/Tabs/OrdersTab/hooks/useOrdersTab";
import type { AffiliateOrder } from "@/types/affiliate";

type OrdersTabPanelProps = Pick<
  ReturnType<typeof useOrdersTab>,
  | "setSelectedOrder" | "isLight"
> & {
  selectedOrder: AffiliateOrder;
};

export default function OrdersTabPanel({ setSelectedOrder, isLight, selectedOrder }: OrdersTabPanelProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setSelectedOrder(null)}
      />

      <div className={`relative w-full max-w-lg rounded-3xl border p-6 shadow-2xl z-10 space-y-4 ${
            isLight ? "bg-white border-slate-200 text-slate-900" : "bg-dash-card border-dash-border text-white"
          }`}>
        <div className={`flex items-center justify-between border-b pb-3 ${
              isLight ? "border-slate-100" : "border-dash-border"
            }`}>
          <div>
            <span className={`text-[10px] font-extrabold uppercase tracking-wider ${
                  isLight ? "text-slate-500" : "text-dash-text-muted"
                }`}>
              Order Breakdown
            </span>
            <h3 className={`text-base font-bold font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              {selectedOrder.id}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setSelectedOrder(null)}
            className={`p-1.5 rounded-xl border transition ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900"
                    : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <OrdersTabSection isLight={isLight} selectedOrder={selectedOrder} />

        <button
          type="button"
          onClick={() => setSelectedOrder(null)}
          className={`w-full py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"
                  : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-primary"
              }`}
        >
          Close Breakdown
        </button>
      </div>
    </div>
  );
}
