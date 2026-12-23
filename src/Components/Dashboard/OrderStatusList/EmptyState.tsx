import { ShoppingBag } from "lucide-react";
import Link from "next/link";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-1">
        <ShoppingBag className="w-7 h-7" />
      </div>
      <p className="text-sm font-bold text-slate-900 dark:text-white">
        No Orders Found
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm text-center">
        There are no purchases matching this specific status category.
      </p>
      <Link
        href="/dashboard/all-orders"
        className="mt-2 text-xs font-bold text-dash-accent-strong hover:underline"
      >
        View All Orders →
      </Link>
    </div>
  );
}
