"use client";

import { createContext, useContext } from "react";
import { useAffiliateState } from "@/hooks/context/affiliate/useAffiliateState";
import type { AffiliateContextValue } from "@/types/props/affiliate";
import type { ChildrenProps } from "@/types/props/dashboard";

/**
 * Affiliate Programme state. Runs on demo data from src/data/Affiliate/mockData.ts;
 * every action below is the place a backend request goes once the affiliate API exists.
 * Theme and sidebar state come from the shared dashboard UI store, so the portal
 * follows the customer dashboard's light/dark choice.
 */
const AffiliateContext = createContext<AffiliateContextValue | null>(null);

export function AffiliateProvider({ children }: ChildrenProps) {
  const value = useAffiliateState();

  return <AffiliateContext.Provider value={value}>{children}</AffiliateContext.Provider>;
}

export function useAffiliate(): AffiliateContextValue {
  const context = useContext(AffiliateContext);
  if (!context) throw new Error("useAffiliate must be used within an AffiliateProvider");
  return context;
}
