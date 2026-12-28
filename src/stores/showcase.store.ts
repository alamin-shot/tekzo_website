import { create } from "zustand";
import type { ShowcaseStore } from "@/types/store/showcase";

// What the cards, scenes and dialogs of a showcase page share. The buttons are
// small islands in server-rendered cards, so they meet here and not in a parent.

let notices = 0;

export const useShowcaseStore = create<ShowcaseStore>()((set) => ({
  dialog: null,
  notice: null,
  saved: [],
  alerts: [],
  openQuickView: (product) => set({ dialog: { kind: "quick", product }, notice: null }),
  openGrab: (product) => set({ dialog: { kind: "grab", product }, notice: null }),
  openCompare: () => set({ dialog: { kind: "compare" }, notice: null }),
  closeDialog: () => set({ dialog: null }),
  say: (text, { tone = "ok", next } = {}) => set({ notice: { id: ++notices, text, tone, next } }),
  clearNotice: () => set({ notice: null }),
  markSaved: (slug) => set((s) => ({ saved: [...s.saved, slug] })),
  setAlerts: (alerts) => set({ alerts }),
}));
