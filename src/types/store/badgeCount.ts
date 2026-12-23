/**
 * A badge count. `undefined` is kept on purpose: the legacy provider stored
 * `cartItems.length` as-is, so a malformed payload produced an empty badge.
 */
export type BadgeCount = number | undefined;

/** React-style setter argument (value or updater), as `useState` setters accepted. */
export type CountUpdate = BadgeCount | ((prev: BadgeCount) => BadgeCount);

export type CounterState = {
  cartCount: BadgeCount;
  wishlistCount: BadgeCount;
};

export type CounterActions = {
  setCartCount: (update: CountUpdate) => void;
  setWishlistCount: (update: CountUpdate) => void;
  /** `cart:added` → +1 (KNOWN BUG #2: optimistic, re-synced only on route change / focus). */
  incrementCart: () => void;
  /** `cart:removed` → −1, floored at 0. */
  decrementCart: () => void;
  incrementWishlist: () => void;
  decrementWishlist: () => void;
  /** GET /customer/carts (only when the has_auth cookie is present; else 0). */
  refreshCart: () => Promise<void>;
  /** GET /customer/wishlists (only when the has_auth cookie is present; else 0). */
  refreshWishlist: () => Promise<void>;
};

export type CounterStore = CounterState & CounterActions;

/** What useCounter() returns (unchanged from the context version). */
export type CounterContextValue = Pick<CounterStore, "cartCount" | "wishlistCount" | "refreshCart" | "refreshWishlist" | "setCartCount" | "setWishlistCount">;

// ─── Compare (two product slots) ────────────────────────────────────────

/**
 * Compare slots as stored in localStorage["compareProducts"]: normally
 * `[product | null, product | null]`, but whatever array was stored is used
 * as-is (products are raw API objects, unvalidated).
 */
export type CompareSlots = unknown[];

export type CompareState = {
  compareProducts: CompareSlots;
  /** True once localStorage has been read on the client (never on the server). */
  isHydrated: boolean;
};
