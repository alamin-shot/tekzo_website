// Helper to fire events from anywhere (no import of context needed)
export function fireCartAdded(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("cart:added"));
}

export function fireCartRemoved(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("cart:removed"));
}

export function fireWishlistAdded(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("wishlist:added"));
}

export function fireWishlistRemoved(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("wishlist:removed"));
}
