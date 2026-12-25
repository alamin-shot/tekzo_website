import { create } from "zustand";
import { clearTagCookies, readConsent, readTucked, saveConsent, saveTucked } from "@/tracking/consent";
import type { ConsentStore } from "@/types/consent";

// The visitor's answer to the cookie question. The server and the first client
// render know no answer and show no banner; hydrate() reads it after mount.
export const useConsentStore = create<ConsentStore>()((set, get) => ({
  choice: null,
  isRead: false,
  view: "none",
  isSaved: false,
  isReopened: false,

  hydrate: () => {
    const choice = readConsent();
    // Again here, because a tag can write its cookies while the page is closing.
    if (choice === "declined") clearTagCookies();
    set({ choice, isRead: true });
    // Ignored earlier in this visit: keep to the small button.
    if (choice === null && get().view === "none" && readTucked()) set({ view: "tucked" });
  },

  ask: () => {
    if (get().choice === null && get().view === "none") set({ view: "open" });
  },

  tuck: () => {
    saveTucked();
    set({ view: "tucked", isReopened: false });
  },

  choose: (choice) => {
    saveConsent(choice);
    if (choice === "declined") clearTagCookies();
    set({ choice, isSaved: true, isReopened: false });
  },

  reopen: () => set({ view: "open", isSaved: false, isReopened: true }),
  close: () => set({ view: "closed", isReopened: false }),
}));
