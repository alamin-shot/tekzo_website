import Link from "next/link";
import type { useMyWishlist } from "@/Components/Dashboard/Wishlist/MyWishlist/hooks/useMyWishlist";

type WishlistHeaderProps = Pick<
  ReturnType<typeof useMyWishlist>,
  | "loading" | "products"
>;

export default function WishlistHeader({ loading, products }: WishlistHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            My Wishlist
          </h1>
          {!loading && (
            <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {products.length} {products.length === 1 ? "item" : "items"}
            </span>
          )}
        </div>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Saved gadgets and accessories you are keeping an eye on
        </p>
      </div>

      <Link
        href="/"
        className="self-start sm:self-auto text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
      >
        + Continue Browsing
      </Link>
    </div>
  );
}
