import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useCounterStore } from "@/stores/counter.store";

/** Keeps the cart and wishlist badges up to date. Used once, by CounterProvider. */
export function useCounterSync(): void {
  const pathname = usePathname();
  const refreshCart = useCounterStore((s) => s.refreshCart);
  const refreshWishlist = useCounterStore((s) => s.refreshWishlist);
  const incrementCart = useCounterStore((s) => s.incrementCart);
  const decrementCart = useCounterStore((s) => s.decrementCart);
  const incrementWishlist = useCounterStore((s) => s.incrementWishlist);
  const decrementWishlist = useCounterStore((s) => s.decrementWishlist);

  // This provider lives in the root layout and never remounts, so a
  // mount-only fetch leaves stale counts after login/logout (client-side
  // redirects) or after a failed first request. Re-sync on every route
  // change and when the tab regains focus.
  useEffect(() => {
    refreshCart();
    refreshWishlist();
  }, [pathname, refreshCart, refreshWishlist]);

  useEffect(() => {
    const onFocus = () => {
      refreshCart();
      refreshWishlist();
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [refreshCart, refreshWishlist]);

  // Cart / wishlist events fired from anywhere in the app (bug #2 fixed):
  // apply the optimistic ±1 right away, then re-sync from the source of truth
  // (server for signed-in users, localStorage for guests) so the badge never
  // drifts. `storage` covers the guest cart changing in another tab.
  useEffect(() => {
    const onCartAdded = () => { incrementCart(); refreshCart(); };
    const onCartRemoved = () => { decrementCart(); refreshCart(); };
    const onWishlistAdded = () => { incrementWishlist(); refreshWishlist(); };
    const onWishlistRemoved = () => { decrementWishlist(); refreshWishlist(); };
    const onStorage = (e: StorageEvent) => { if (e.key === "cart") refreshCart(); };
    window.addEventListener("cart:added", onCartAdded);
    window.addEventListener("cart:removed", onCartRemoved);
    window.addEventListener("wishlist:added", onWishlistAdded);
    window.addEventListener("wishlist:removed", onWishlistRemoved);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("cart:added", onCartAdded);
      window.removeEventListener("cart:removed", onCartRemoved);
      window.removeEventListener("wishlist:added", onWishlistAdded);
      window.removeEventListener("wishlist:removed", onWishlistRemoved);
      window.removeEventListener("storage", onStorage);
    };
  }, [incrementCart, decrementCart, incrementWishlist, decrementWishlist, refreshCart, refreshWishlist]);
}
