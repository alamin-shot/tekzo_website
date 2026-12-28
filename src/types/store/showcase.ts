import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

export type ShowcaseDialog = { kind: "quick" | "grab"; product: ShowcaseProduct } | { kind: "compare" };

/** A short message at the bottom of the page, read out by screen readers. */
export type ShowcaseNotice = {
  id: number;
  text: string;
  tone: "ok" | "error";
  /** The one thing to do next, as a button or link beside the text. */
  next?: "compare" | "checkout";
};

export type ShowcaseStore = {
  dialog: ShowcaseDialog | null;
  notice: ShowcaseNotice | null;
  /** Slugs saved to the wishlist, and slugs with an alert, during this visit. */
  saved: string[];
  alerts: string[];
  openQuickView: (product: ShowcaseProduct) => void;
  /** The result of the claw machine; the machine draws this dialog itself. */
  openGrab: (product: ShowcaseProduct) => void;
  openCompare: () => void;
  closeDialog: () => void;
  say: (text: string, options?: Partial<Pick<ShowcaseNotice, "tone" | "next">>) => void;
  clearNotice: () => void;
  markSaved: (slug: string) => void;
  setAlerts: (slugs: string[]) => void;
};

export type CompareTrayStore = {
  items: ShowcaseProduct[];
  /** False when the tray is full. */
  add: (product: ShowcaseProduct) => boolean;
  remove: (slug: string) => void;
};
