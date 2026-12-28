import { create } from "zustand";
import { MAX_COMPARE } from "@/data/Showcase/showcase.data";
import type { CompareTrayStore } from "@/types/store/showcase";

// The compare list of the showcase pages. The /compare page has its own store
// (compare.store.ts), which holds full products and only two of them.

export const useCompareTray = create<CompareTrayStore>()((set, get) => ({
  items: [],
  add: (product) => {
    const { items } = get();
    if (items.some(({ slug }) => slug === product.slug)) return true;
    if (items.length >= MAX_COMPARE) return false;
    set({ items: [...items, product] });
    return true;
  },
  remove: (slug) => set((s) => ({ items: s.items.filter((item) => item.slug !== slug) })),
}));
