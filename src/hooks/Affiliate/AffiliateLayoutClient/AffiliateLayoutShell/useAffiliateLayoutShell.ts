import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useMemo } from "react";
import { useAffiliateShowBalance } from "@/hooks/useAffiliateShowBalance";

export function useAffiliateLayoutShell() {
  const { isAuthenticated, profile, derivedStats, activeRoute, isSidebarCollapsed, theme, toggleTheme } = useAffiliate();
  const isLight = theme === "light";

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [showBalance, toggleBalance] = useAffiliateShowBalance();

  const cleanPath = useMemo(() => {
    const raw = activeRoute?.split("?")[0]?.replace(/\/$/, "");
    return raw || "/affiliate-program";
  }, [activeRoute]);

  const isLoginPage = cleanPath === "/affiliate-program/login" || !isAuthenticated;

  return {
    isLoginPage, theme, isLight, isSidebarCollapsed, setMobileDrawerOpen, profile,
    toggleBalance, showBalance, derivedStats, toggleTheme, mobileDrawerOpen,
  };
}
