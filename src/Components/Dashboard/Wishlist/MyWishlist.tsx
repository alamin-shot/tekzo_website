"use client";

import { FiHeart } from "react-icons/fi";
import Link from "next/link";
import { idKey, nodeOf } from "@/lib/render";
import { WishlistCard } from "@/Components/Dashboard/Wishlist/MyWishlist/WishlistCard";
import { SkeletonCard } from "@/Components/Dashboard/Wishlist/MyWishlist/SkeletonCard";
import { useMyWishlist } from "@/Components/Dashboard/Wishlist/MyWishlist/hooks/useMyWishlist";
import WishlistHeader from "@/Components/Dashboard/Wishlist/MyWishlist/WishlistHeader";

// --- Main Page ---
export default function MyWishlistPage() {
  const { loading, products, error, handleRemove, handleAddToCart } = useMyWishlist();

  return (
    <div className="w-full space-y-6">
      <title>My Wishlist - Tekzo Dashboard</title>

      <WishlistHeader loading={loading} products={products} />

      {/* Error State */}
      {nodeOf(error && (
        <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-2xl px-6 py-4 text-rose-600 dark:text-rose-400 text-sm font-medium">
          {nodeOf(error)}
        </div>
      ))}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 p-12 sm:p-16 text-center shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto mb-4 shadow-sm">
            <FiHeart size={28} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Your Wishlist is Empty
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-sm mx-auto mb-6">
            Explore our featured gadgets and save the ones you love for fast tracking and checkout.
          </p>
          <Link
            href="/"
            className="dash-btn dash-btn-primary inline-flex items-center gap-2 text-xs px-7 py-3.5"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <WishlistCard
              key={idKey(product)}
              product={product}
              onRemove={handleRemove}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
