"use client";

import { createContext, useContext } from "react";
import { useShallow } from "zustand/react/shallow";
import type { CounterContextValue } from "@/types/store";
import type { CounterProviderProps } from "@/types/props/context";
import { useCounterStore } from "@/stores/counter.store";
import { useCounterSync } from "@/hooks/context/useCounterSync";
export { fireCartAdded, fireCartRemoved, fireWishlistAdded, fireWishlistRemoved } from "@/helpers/context/counterEvents";

// Compatibility layer over src/stores/counter.store.ts (P3). The public API
// (CounterProvider, useCounter, fire* helpers) is unchanged; state now lives
// in the Zustand store and this provider only wires the side effects.

// Marks "inside CounterProvider" so useCounter keeps its old error outside it.
const CounterProviderMarker = createContext(false);

export function CounterProvider({ children }: CounterProviderProps) {
  // (initialCartCount / initialWishlistCount were never passed anywhere; the
  // store starts at 0/0, which is what they defaulted to.)
  useCounterSync();

  return <CounterProviderMarker.Provider value={true}>{children}</CounterProviderMarker.Provider>;
}

export function useCounter(): CounterContextValue {
  const inside = useContext(CounterProviderMarker);
  const value = useCounterStore(
    useShallow((s) => ({
      cartCount: s.cartCount,
      wishlistCount: s.wishlistCount,
      refreshCart: s.refreshCart,
      refreshWishlist: s.refreshWishlist,
      setCartCount: s.setCartCount,
      setWishlistCount: s.setWishlistCount,
    })),
  );
  if (!inside) throw new Error("useCounter must be used inside CounterProvider");
  return value;
}

