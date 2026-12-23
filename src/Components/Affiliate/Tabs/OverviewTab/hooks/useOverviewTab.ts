import { useAffiliate } from "@/context/AffiliateContext";
import { useState, type MouseEvent } from "react";

export function useOverviewTab() {
  const { profile, derivedStats, orders, coupons, tracking, copyToClipboard, navigateTo, theme } = useAffiliate();
  const isLight = theme === "light";

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string, label: string) => {
    const success = await copyToClipboard(text, label);
    if (success) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const recentOrders = orders.slice(0, 5);
  const activeCoupon = coupons.find((c) => c.status === "Active") || coupons[0];

  const handleNavClick = (e: MouseEvent<HTMLElement>, href: string) => {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      navigateTo(href);
    }
  };

  return {
    isLight, derivedStats, handleNavClick, profile, activeCoupon, handleCopy, copiedKey,
    recentOrders,
  };
}
