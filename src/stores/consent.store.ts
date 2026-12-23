import { create } from "zustand";
import { clearTagCookies, readConsent, saveConsent } from "@/tracking/consent";
import type { ConsentStore } from "@/types/consent";

// The visitor's answer to the cookie question. The server and the first client
// render know no answer and show no banner; hydrate() reads it after mount.
export const useConsentStore = create<ConsentStore>()((set) => ({
  choice: null,
  isOpen: false,
  isReopened: false,

  hydrate: () => {
    const choice = readConsent();
    // Again here, because a tag can write its cookies while the page is closing.
    if (choice === "declined") clearTagCookies();
    set({ choice, isOpen: choice === null });
  },

  choose: (choice) => {
    saveConsent(choice);
    if (choice === "declined") clearTagCookies();
    set({ choice, isOpen: false, isReopened: false });
  },

  reopen: () => set({ isOpen: true, isReopened: true }),
  close: () => set({ isOpen: false, isReopened: false }),
}));
