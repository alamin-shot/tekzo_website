"use client";

import { createContext, useContext } from "react";
import type { ReactNode } from "react";

type CheckoutPreload = {
  /** Checkout banner image from the "checkout" SEO page, or null. */
  banner: unknown;
  /** Raw /settings payload, or null. */
  companySetting: unknown;
};

const CheckoutPreloadContext = createContext<CheckoutPreload>({ banner: null, companySetting: null });

/**
 * Hands the data checkout/layout fetches on the server to the client checkout page.
 * Replaces the inline `<script>window.__…__=…</script>` tags, which React never runs on
 * client-side navigation, so the page lost the banner and settings when reached by a link.
 */
export function CheckoutPreloadProvider({ banner, companySetting, children }: CheckoutPreload & { children: ReactNode }) {
  return <CheckoutPreloadContext.Provider value={{ banner, companySetting }}>{children}</CheckoutPreloadContext.Provider>;
}

export function useCheckoutPreload(): CheckoutPreload {
  return useContext(CheckoutPreloadContext);
}
