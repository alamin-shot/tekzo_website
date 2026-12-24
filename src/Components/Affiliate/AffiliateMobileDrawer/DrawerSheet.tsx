import TopHandleCloseSection from "@/Components/Affiliate/AffiliateMobileDrawer/TopHandleCloseSection";
import { FaSackDollar } from "react-icons/fa6";
import { Eye, EyeOff, type LucideProps } from "lucide-react";
import DrawerNavigation from "@/Components/Affiliate/AffiliateMobileDrawer/DrawerNavigation";
import type { useAffiliateMobileDrawer } from "@/hooks/Affiliate/AffiliateMobileDrawer/useAffiliateMobileDrawer";
import React from "react";
import { formatNumber } from "@/lib/formatNumber";

interface DrawerSheetProps {
  affiliateMobileDrawer: ReturnType<typeof useAffiliateMobileDrawer>;
  onClose: () => void;
  navSections: { group: string; items: ({ name: string; href: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; gradient: string; shadow: string; badge?: undefined; } | { name: string; href: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; badge: number; gradient: string; shadow: string; })[]; }[];
  cleanPath: string;
  handleNav: (href: string) => void;
}

export default function DrawerSheet({
  affiliateMobileDrawer,
  onClose,
  navSections,
  cleanPath,
  handleNav,
}: DrawerSheetProps) {
  const {
    isLight, profile, toggleTheme, theme, toggleBalance, showBalance, derivedStats,
    isAuthenticated, logout, navigateTo,
  } = affiliateMobileDrawer;

  return (
    <div className={`relative w-full max-h-[92vh] mt-auto rounded-t-3xl border-t flex flex-col shadow-2xl z-10 overflow-hidden ${
        isLight ? "bg-white border-slate-200" : "bg-dash-surface border-dash-border"
      }`}>
      {/* Top Handle & Close Header */}
      <TopHandleCloseSection
        isLight={isLight}
        profile={profile}
        toggleTheme={toggleTheme}
        theme={theme}
        onClose={onClose}
      />

      {/* Quick Balance Banner with Dollar Bag Icon & Toggle */}
      <div className={`px-4 py-3 border-b flex items-center justify-between ${
          isLight ? "bg-slate-50/90 border-slate-100" : "bg-dash-card-hover/40 border-dash-border/50"
        }`}>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-[7px] bg-gradient-to-tr from-[#34C759] to-[#30D158] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
            <FaSackDollar className="w-3 h-3 text-white" />
          </div>
          <span className={`text-xs font-medium ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
            Available Balance:
          </span>
        </div>
        <button
          type="button"
          onClick={toggleBalance}
          className={`flex items-center gap-2 p-1 rounded-lg transition-colors cursor-pointer ${
              isLight ? "hover:bg-slate-200/60" : "hover:bg-dash-surface/80"
            }`}
          title={showBalance ? "Hide balance" : "Show balance"}
          aria-label={showBalance ? "Hide balance" : "Show balance"}
        >
          <span className={`text-sm font-black font-mono ${
              isLight ? "text-emerald-600" : "text-emerald-400"
            }`}>
            {showBalance ? `৳${formatNumber(derivedStats?.availableBalance || 0)}` : "৳ ••••••"}
          </span>
          {showBalance ? (
            <Eye className={`w-3.5 h-3.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`} />
          ) : (
            <EyeOff className={`w-3.5 h-3.5 ${isLight ? "text-slate-400" : "text-dash-text-muted/60"}`} />
          )}
        </button>
      </div>

      {/* Scrollable Navigation Sections */}
      <DrawerNavigation
        navSections={navSections}
        isLight={isLight}
        cleanPath={cleanPath}
        handleNav={handleNav}
        onClose={onClose}
        isAuthenticated={isAuthenticated}
        logout={logout}
        navigateTo={navigateTo}
      />
    </div>
  );
}
