"use client";

import { nodeOf } from "@/lib/render";
import { useShoppingBag } from "@/Components/Dashboard/Bag/ShoppingBag/hooks/useShoppingBag";
import BagContent from "@/Components/Dashboard/Bag/ShoppingBag/BagContent";

// --- Main Component ---
export default function ShoppingBag() {
  const shoppingBag = useShoppingBag();
  const { loading, products, error } = shoppingBag;

  return (
    <div className="w-full space-y-6 animate-in fade-in-50 duration-300">
      <title>My Shopping Bag - Tekzo Dashboard</title>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200/80 dark:border-white/10">
        <div>
          <div className="flex items-baseline gap-2.5">
            <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Shopping Bag
            </h1>
            {!loading && (
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                ({products.length} item{products.length !== 1 ? "s" : ""})
              </span>
            )}
          </div>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Review selected gadgets and proceed to secure checkout
          </p>
        </div>
      </div>

      {nodeOf(error && (
        <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-2xl px-6 py-4 text-rose-600 dark:text-rose-400 text-sm font-medium">
          {nodeOf(error)}
        </div>
      ))}

      <BagContent shoppingBag={shoppingBag} />
    </div>
  );
}
