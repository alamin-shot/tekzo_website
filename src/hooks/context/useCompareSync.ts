import { useEffect } from "react";
import { persistCompareProducts, useCompareStore } from "@/stores/compare.store";

/** Keeps the compare list and localStorage the same. Used once, by CompareProvider. */
export function useCompareSync(): void {
  const hydrate = useCompareStore((s) => s.hydrate);
  const compareProducts = useCompareStore((s) => s.compareProducts);
  const isHydrated = useCompareStore((s) => s.isHydrated);

  // Load from localStorage on mount
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Save to localStorage whenever compareProducts changes (after hydration),
  // in an effect after commit — the same timing as before.
  useEffect(() => {
    if (isHydrated) persistCompareProducts(compareProducts);
  }, [compareProducts, isHydrated]);
}
