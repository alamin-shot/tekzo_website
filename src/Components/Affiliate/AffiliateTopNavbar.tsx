"use client";
import AffiliateSearch from "./AffiliateSearch";
import type { AffiliateTopNavbarProps } from "@/types/props/affiliate";


import { Search } from "lucide-react";
import { useAffiliateTopNavbar } from "@/Components/Affiliate/AffiliateTopNavbar/hooks/useAffiliateTopNavbar";
import SwitchWebsiteSection from "@/Components/Affiliate/AffiliateTopNavbar/SwitchWebsiteSection";
export { ThemeToggleIcon } from "@/Components/Affiliate/AffiliateTopNavbar/ThemeToggleIcon";

export default function AffiliateTopNavbar({ onOpenSearch }: AffiliateTopNavbarProps) {
  const affiliateTopNavbar = useAffiliateTopNavbar();
  const { isLight, currentSection, setSearchOpen, searchOpen } = affiliateTopNavbar;

  return (
    <header className={`w-full h-[60px] px-6 flex items-center justify-between transition-colors duration-200 select-none ${isLight ? "bg-white text-slate-900" : "bg-[#0c1424] text-white"}`}>
      {/* 1. LEFT: Page Title & Breadcrumb */}
      <div className="flex items-center gap-2.5 min-w-0">
        <h1 className={`text-base sm:text-lg font-black truncate tracking-tight ${isLight ? "text-slate-900" : "text-white"}`}>{currentSection.title}</h1>
      </div>

      {/* 2. CENTER: Clean Minimal Search Trigger */}
      <div className="hidden md:flex items-center flex-1 max-w-sm mx-6 lg:mx-8">
        <button
          type="button"
          onClick={() => (onOpenSearch ? onOpenSearch() : setSearchOpen(true))}
          aria-label="Search orders, coupons and tracking (Ctrl+K)"
          className={`w-full h-[38px] flex items-center justify-between px-3.5 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer group border ${
            isLight
              ? "bg-slate-50 hover:bg-slate-100/90 border-slate-200/80 text-slate-500 hover:text-slate-800 shadow-2xs"
              : "bg-white/[0.04] hover:bg-white/[0.07] border-white/10 text-slate-400 hover:text-slate-200 shadow-2xs"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0 truncate">
            <Search className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${isLight ? "text-slate-400 group-hover:text-slate-600" : "text-slate-500 group-hover:text-slate-300"}`} />
            <span className="truncate">Search orders, coupons, tracking...</span>
          </div>
          <kbd
            className={`hidden xl:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono rounded border transition-colors ${
              isLight ? "bg-white border-slate-200 text-slate-400" : "bg-white/[0.06] border-white/10 text-slate-400"
            }`}
          >
            ⌘K
          </kbd>
        </button>
      </div>

      {/* 3. RIGHT: Actions (Polished Balance Pill, Theme Switcher & Home Button) */}
      <SwitchWebsiteSection affiliateTopNavbar={affiliateTopNavbar} />
      <AffiliateSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

