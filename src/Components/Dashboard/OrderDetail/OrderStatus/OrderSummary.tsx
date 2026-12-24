import type { OrderSummaryProps } from "@/types/props/dashboard";
import { formatNumber } from "@/lib/formatNumber";

// --- Your Order Summary ---
export function OrderSummary({ subtotal, shipping }: OrderSummaryProps) {
  // N23 fixed: amounts may arrive as strings; add them as numbers
  const total = Number(subtotal || 0) + Number(shipping || 0);
  return (
    <div className="mt-6 p-6 bg-slate-50/70 dark:bg-white/[0.02] rounded-2xl border border-slate-100 dark:border-white/[0.04]">
      <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
        Price Breakdown
      </h2>
      <div className="flex flex-col gap-2.5">
        <div className="flex justify-between text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <span>Items Subtotal</span>
          <span className="font-bold text-slate-800 dark:text-slate-200">
            ৳{formatNumber(Number(subtotal || 0))}
          </span>
        </div>
        <div className="flex justify-between text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <span>Standard Delivery Fee</span>
          <span className="font-bold text-slate-800 dark:text-slate-200">
            ৳{formatNumber(Number(shipping || 0))}
          </span>
        </div>
        <div className="h-px bg-slate-200/80 dark:border-white/10 my-1" />
        <div className="flex justify-between text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
          <span>Grand Total</span>
          <span className="font-black text-dash-accent-strong">
            ৳{formatNumber(Number(total || 0))}
          </span>
        </div>
      </div>
    </div>
  );
}
