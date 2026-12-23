import { useAffiliate } from "@/context/AffiliateContext";
import { useAffiliateShowBalance } from "@/hooks/useAffiliateShowBalance";
import React from "react";

export function useAffiliateMobileDrawer() {
  const { activeRoute, navigateTo, profile, derivedStats, coupons, promotedProducts, logout, isAuthenticated, unlockDangerZone, theme, toggleTheme } = useAffiliate();

  const isLight = theme === "light";
  const [showBalance, toggleBalance] = useAffiliateShowBalance();
  const [showDangerModal, setShowDangerModal] = React.useState(false);

  return {
    activeRoute, setShowDangerModal, navigateTo, derivedStats, coupons, promotedProducts,
    isLight, profile, toggleTheme, theme, toggleBalance, showBalance, isAuthenticated,
    logout, showDangerModal, unlockDangerZone,
  };
}
