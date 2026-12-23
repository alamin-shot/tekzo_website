// Guest cart in localStorage["cart"] (AUDIT_NOTES bug #1).
//
// Every reader and writer of the guest cart goes through this module. It keeps
// the exact JSON each entry point wrote before unification: the same keys, key
// order, merge rule and error behaviour. The item shape is documented as
// `GuestCartItem` in src/types/cart.ts.
//
// Merge rules (unchanged, one per kind of entry point):
// - replaceGuestItem: product page (new devices) replaces the matching entry.
// - mergeGuestItem: CartModal spreads the new fields over the matching entry
//   and adds the quantities.
// - incrementOrAddGuestItem: used-device entry points add to the matching
//   entry's quantity or append the new item.
// Every rule caps quantities (F1, 28 Nov 2026): 10 per item, 1 for pre-owned.
import { isList } from "@/lib/json";
export { GUEST_CART_MAX_QUANTITY, capGuestQuantity, hasPreOwnedItem, replaceGuestItem, mergeGuestItem, incrementOrAddGuestItem, toStorageItem } from "@/lib/guestCart/items";

const STORAGE_KEY = "cart";

/** Number of entries in the guest cart (the badge count); 0 for a missing or unreadable cart. */
export function guestCartCount(): number {
  try {
    const cart = readGuestCart();
    return isList(cart) ? cart.length : 0;
  } catch {
    return 0;
  }
}

/** `JSON.parse(localStorage.getItem("cart") || "[]")` — whatever is stored. */
export function readGuestCart(): unknown {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

/**
 * The stored cart as a list. A non-array cart threw on the writer's first array
 * call (`cart.<op>`); the same TypeError is thrown here.
 */
export function readGuestCartList(op: string): unknown[] {
  const cart = readGuestCart();
  if (!isList(cart)) throw new TypeError(`cart.${op} is not a function`);
  return cart;
}

/** `localStorage.setItem("cart", JSON.stringify(list))`. */
export function writeGuestCart(list: unknown[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

/** `localStorage.removeItem("cart")` (after a guest order is placed). */
export function clearGuestCart(): void {
  localStorage.removeItem(STORAGE_KEY);
}

