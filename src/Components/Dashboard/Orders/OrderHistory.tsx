"use client";

import { nodeOf } from "@/lib/render";
import { PayNowModal } from "@/Components/Dashboard/Orders/OrderHistory/PayNowModal";
import { useOrderHistory } from "@/Components/Dashboard/Orders/OrderHistory/hooks/useOrderHistory";
import OrderHistoryTable from "@/Components/Dashboard/Orders/OrderHistory/OrderHistoryTable";

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function OrderHistory() {
  const orderHistory = useOrderHistory();
  const { payingOrder, setPayingOrder, total, error } = orderHistory;

  return (
    <div className="w-full space-y-6 animate-in fade-in-50 duration-300">
      {nodeOf(payingOrder && (
        <PayNowModal order={payingOrder} onClose={() => setPayingOrder(null)} />
      ))}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200/80 dark:border-white/10">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Order History
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Review past purchases, download official invoices, and complete pending payments
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.06] text-xs font-bold text-slate-600 dark:text-slate-300 w-fit">
          <span>{nodeOf(total)} Total Orders</span>
        </div>
      </div>

      <OrderHistoryTable orderHistory={orderHistory} error={error} />
    </div>
  );
}
