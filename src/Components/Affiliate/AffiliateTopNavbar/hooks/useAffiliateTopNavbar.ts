import { useAffiliate } from "@/context/AffiliateContext";
import { useAffiliateShowBalance } from "@/hooks/useAffiliateShowBalance";
import { useState, useEffect, type MouseEvent, type KeyboardEvent } from "react";
import { TAB_TITLES } from "@/Components/Affiliate/AffiliateTopNavbar/affiliateTopNavbar.data";

export function useAffiliateTopNavbar() {
  const { activeTab, derivedStats, theme, toggleTheme } = useAffiliate();
  const isLight = theme === "light";

  // Hidden by default; shared with the mobile header and drawer.
  const [showBalance, toggleBalance] = useAffiliateShowBalance();
  const [searchOpen, setSearchOpen] = useState(false);

  // ⌘K / Ctrl+K opens the portal search from anywhere.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleToggleBalance = (e: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => {
    e?.stopPropagation?.();
    toggleBalance();
  };

  const currentSection = TAB_TITLES[activeTab as keyof typeof TAB_TITLES] || {
    title: "Affiliate Dashboard",
  };

  return {
    isLight, currentSection, setSearchOpen, handleToggleBalance, showBalance, derivedStats,
    toggleTheme, searchOpen,
  };
}
