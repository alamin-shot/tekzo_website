"use client";
import type { AffiliateBottomNavProps } from "@/types/props/affiliate";

import { useAffiliateBottomNav } from "@/Components/Affiliate/AffiliateBottomNav/hooks/useAffiliateBottomNav";
import OverviewOrdersMenu from "@/Components/Affiliate/AffiliateBottomNav/OverviewOrdersMenu";

export default function AffiliateBottomNav({ onOpenMenu }: AffiliateBottomNavProps) {
  const affiliateBottomNav = useAffiliateBottomNav();
  const { isLight } = affiliateBottomNav;

  return (
    <nav
      aria-label="Mobile Dashboard Navigation"
      className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-2xl transition-colors duration-200 ${
        isLight
          ? "bg-white/95 backdrop-blur-md border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
          : "bg-dash-surface border-dash-border shadow-2xl"
      }`}
    >
      <OverviewOrdersMenu
        affiliateBottomNav={affiliateBottomNav}
        onOpenMenu={onOpenMenu}
      />
    </nav>
  );
}
