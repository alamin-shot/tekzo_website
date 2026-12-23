import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useRef } from "react";

export function useAffiliateSidebarState() {
  const { profile, derivedStats, coupons, promotedProducts, isAuthenticated, setIsAuthenticated, logout, activeRoute, navigateTo, isSidebarCollapsed, toggleSidebar, theme, unlockDangerZone } =
    useAffiliate();

  const isLight = theme === "light";
  const [showDangerModal, setShowDangerModal] = useState(false);

  const cleanPath = activeRoute?.split("?")[0]?.replace(/\/$/, "") || "/affiliate-program";

  // Sliding highlight behind the active item (style only, same as the Customer Hub
  // sidebar): measure the active link and clip the pill to it; CSS animates clip-path.
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  return {
    navRef, pillRef, cleanPath, isSidebarCollapsed, derivedStats, coupons,
    promotedProducts, setShowDangerModal, navigateTo, isAuthenticated, logout,
    setIsAuthenticated, isLight, toggleSidebar, profile, showDangerModal, unlockDangerZone,
  };
}
