import OverviewButton from "@/Components/Affiliate/AffiliateBottomNav/OverviewButton";
import OrdersButton from "@/Components/Affiliate/AffiliateBottomNav/OrdersButton";
import { Grid, BadgePercent } from "lucide-react";
import ProfileButton from "@/Components/Affiliate/AffiliateBottomNav/ProfileButton";
import type { useAffiliateBottomNav } from "@/Components/Affiliate/AffiliateBottomNav/hooks/useAffiliateBottomNav";

interface OverviewOrdersMenuProps {
  affiliateBottomNav: ReturnType<typeof useAffiliateBottomNav>;
  onOpenMenu: () => void;
}

export default function OverviewOrdersMenu({ affiliateBottomNav, onOpenMenu }: OverviewOrdersMenuProps) {
  const {
    handleNav, isOverview, isLight, isOrders, derivedStats, isCommissions, isProfile,
    avatarInitials,
  } = affiliateBottomNav;

  return (
    <div className="max-w-md mx-auto grid grid-cols-5 items-center justify-around">
      {/* ITEM 1: Overview */}
      <OverviewButton handleNav={handleNav} isOverview={isOverview} isLight={isLight} />

      {/* ITEM 2: Orders */}
      <OrdersButton
        handleNav={handleNav}
        isOrders={isOrders}
        isLight={isLight}
        derivedStats={derivedStats}
      />

      {/* ITEM 3: Menu (Central Trigger for full navigation drawer) */}
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open Full Navigation Menu"
        className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer group ${
            isLight ? "text-slate-500 hover:text-slate-900" : "text-dash-text-muted hover:text-dash-text-primary"
          }`}
      >
        <div
          className={`w-9 h-8 flex items-center justify-center rounded-xl border group-active:scale-95 transition-all ${
              isLight
                ? "bg-slate-100 border-slate-200 group-hover:border-slate-300 text-slate-700 shadow-xs"
                : "bg-dash-surface border-dash-border group-hover:border-dash-border-focus text-dash-text-primary shadow-xs"
            }`}
        >
          <Grid className={`w-5 h-5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
        </div>
        <span className={`text-[10px] font-semibold tracking-tight mt-0.5 ${
            isLight ? "text-slate-600 group-hover:text-slate-900" : "text-dash-text-secondary group-hover:text-dash-text-primary"
          }`}>
          Menu
        </span>
      </button>

      {/* ITEM 4: Earnings / Commissions */}
      <button
        type="button"
        onClick={() => handleNav("/affiliate-program/commissions")}
        className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer relative ${
            isCommissions
              ? isLight ? "text-sky-600 font-bold" : "text-sky-400 font-bold"
              : isLight ? "text-slate-500 hover:text-slate-900" : "text-dash-text-muted hover:text-dash-text-secondary"
          }`}
      >
        <div
          className={`w-9 h-8 flex items-center justify-center rounded-xl transition-all duration-200 ${
              isCommissions
                ? isLight ? "bg-sky-50 text-sky-600 shadow-xs scale-105 border border-sky-200/60" : "bg-sky-500/15 text-sky-400 shadow-xs scale-105"
                : isLight ? "text-slate-500" : "text-dash-text-muted"
            }`}
        >
          <BadgePercent className="w-5 h-5" />
        </div>
        <span className="text-[10px] tracking-tight mt-0.5">Earnings</span>
        {isCommissions && (
          <span
            className={`absolute -bottom-0.5 w-1.5 h-1.5 rounded-full ${
                isLight ? "bg-sky-500 shadow-[0_0_6px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]"
              }`}
          />
        )}
      </button>

      {/* ITEM 5: Profile (Far-right / last item: MUST include BOTH profile avatar AND 'Profile' label) */}
      <ProfileButton
        handleNav={handleNav}
        isProfile={isProfile}
        isLight={isLight}
        avatarInitials={avatarInitials}
      />
    </div>
  );
}
