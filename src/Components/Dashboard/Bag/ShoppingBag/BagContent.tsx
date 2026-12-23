import { SkeletonCard } from "@/Components/Dashboard/Bag/ShoppingBag/SkeletonCard";
import { FiShoppingBag } from "react-icons/fi";
import Link from "next/link";
import { ProductCard } from "@/Components/Dashboard/Bag/ShoppingBag/ProductCard";
import { idKey } from "@/lib/render";
import { OrderSummary } from "@/Components/Dashboard/Bag/ShoppingBag/OrderSummary";
import type { useShoppingBag } from "@/Components/Dashboard/Bag/ShoppingBag/hooks/useShoppingBag";

interface BagContentProps {
  shoppingBag: ReturnType<typeof useShoppingBag>;
}

export default function BagContent({ shoppingBag }: BagContentProps) {
  const {
    loading, products, handleRemove, handleQuantityChange, handleSelect,
  } = shoppingBag;

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start">
      {/* Product Cards */}
      <div className="flex-1 w-full">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] p-12 sm:p-16 text-center shadow-xs">
            <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-4">
              <FiShoppingBag size={28} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Your Bag is Empty
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto mb-6 leading-relaxed">
              Explore the store for authentic smartphones, smartwatches, and accessories.
            </p>
            <Link
              href="/"
              className="dash-btn dash-btn-primary inline-flex items-center gap-2 text-xs px-6 py-3"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.map((product) => (
              <ProductCard
                key={idKey(product)}
                product={product}
                onRemove={handleRemove}
                onQuantityChange={handleQuantityChange}
                onSelect={handleSelect}
              />
            ))}
          </div>
        )}
      </div>

      {/* Order Summary */}
      {products.length > 0 && (
        <div className="w-full lg:w-[380px] shrink-0 sticky top-20">
          <OrderSummary products={products} />
        </div>
      )}
    </div>
  );
}
