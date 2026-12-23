"use client";

import Link from "next/link";
import {
  FiChevronLeft
} from "react-icons/fi";
import { nodeOf } from "@/lib/render";
import { useOrderStatus } from "@/Components/Dashboard/OrderDetail/OrderStatus/hooks/useOrderStatus";
import OrderDetailBody from "@/Components/Dashboard/OrderDetail/OrderStatus/OrderDetailBody";

// --- Main Page ---
export default function OrderStatus() {
  const { loading, error, order } = useOrderStatus();

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-2 border-[#02a98e] border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-semibold text-slate-400">Loading order timeline...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="w-full p-12 text-center bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08]">
        <p className="text-rose-500 text-sm font-semibold">{nodeOf(error ?? "Order not found.")}</p>
        <Link
          href="/dashboard/all-orders"
          className="inline-block mt-4 text-xs font-bold uppercase tracking-wider text-dash-accent-strong hover:underline"
        >
          ← Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 animate-in fade-in-50 duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/all-orders"
            className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-colors text-slate-500 dark:text-slate-400 cursor-pointer"
          >
            <FiChevronLeft size={22} />
          </Link>
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Order Details
            </h1>
            <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Live tracking and status updates for this package
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-left sm:text-right">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{nodeOf(order.date)}</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">{nodeOf(order.time)}</p>
          </div>
        </div>
      </div>

      <OrderDetailBody order={order} />
    </div>
  );
}
