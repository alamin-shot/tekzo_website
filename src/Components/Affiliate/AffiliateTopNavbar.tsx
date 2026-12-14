"use client";
import { useEffect, useState } from "react";
import { useAffiliateShowBalance } from "@/hooks/useAffiliateShowBalance";
import AffiliateSearch from "./AffiliateSearch";
import type { KeyboardEvent, MouseEvent } from "react";
import type { AffiliateTopNavbarProps } from "@/types/props/affiliate";


import Link from "next/link";
import { motion } from "framer-motion";
import { useAffiliate } from "@/context/AffiliateContext";
import { Search, Eye, EyeOff, Home, ArrowUpRight, Sun, Moon } from "lucide-react";
import { FaSackDollar } from "react-icons/fa6";

const TAB_TITLES = {
  overview: { title: "Dashboard Overview" },
  orders: { title: "Referred Orders" },
  commissions: { title: "Commission Ledger" },
  products: { title: "Promoted Products" },
  coupons: { title: "Promo Coupons" },
  tracking: { title: "Tracking Links & UTM" },
  transactions: { title: "Transactions History" },
  payments: { title: "Payout Accounts" },
  profile: { title: "Affiliate Profile" },
  addresses: { title: "Address Book" },
  danger: { title: "Danger Zone" },
  login: { title: "Partner Portal Access" },
};

export default function AffiliateTopNavbar({ onOpenSearch }: AffiliateTopNavbarProps) {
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
      <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
        {/* ─── POLISHED BALANCE PILL ─── */}
        <div
          onClick={handleToggleBalance}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleToggleBalance(e);
            }
          }}
          className={`hidden sm:flex items-center gap-2.5 h-[38px] px-3 rounded-xl border transition-all duration-200 cursor-pointer select-none group shadow-2xs shrink-0 ${
            isLight ? "bg-slate-50 hover:bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs" : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-white/20"
          }`}
          title={showBalance ? "Click to hide balance" : "Click to view balance"}
        >
          {/* Subtle Emerald Currency Badge */}
          <div
            className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105 border ${
              isLight ? "bg-emerald-50 text-emerald-600 border-emerald-200/80 shadow-2xs" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-2xs"
            }`}
          >
            <FaSackDollar className="w-3 h-3" />
          </div>

          {/* Amount & Currency */}
          <div className="flex items-baseline gap-1 min-w-[70px] justify-center">
            <span className={`text-[11px] font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>৳</span>
            <span className={`font-mono text-xs font-bold tracking-tight ${isLight ? "text-slate-900" : "text-white"} ${!showBalance ? "tracking-widest text-[11px] select-none" : ""}`}>
              {showBalance ? (derivedStats?.availableBalance || 0).toLocaleString() : "••••••"}
            </span>
          </div>

          {/* Eye Visibility Toggle */}
          <div
            className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors shrink-0 ${
              isLight ? "text-slate-400 group-hover:text-slate-700 group-hover:bg-slate-200/50" : "text-slate-400/70 group-hover:text-white group-hover:bg-white/10"
            }`}
          >
            {showBalance ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </div>
        </div>

        {/* ─── POLISHED ANIMATED THEME SWITCHER BUTTON ─── */}
        <motion.button
          type="button"
          onClick={toggleTheme}
          whileTap={{ scale: 0.88 }}
          transition={{ type: "spring", stiffness: 450, damping: 20 }}
          className={`w-[38px] h-[38px] rounded-xl border flex items-center justify-center cursor-pointer relative overflow-hidden group shadow-2xs shrink-0 ${
            isLight
              ? "bg-slate-50 hover:bg-white border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 hover:shadow-xs"
              : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-white/20 text-slate-300 hover:text-white"
          }`}
          title={isLight ? "Switch to Dark mode" : "Switch to Light mode"}
          aria-label={isLight ? "Switch to Dark mode" : "Switch to Light mode"}
        >
          <ThemeToggleIcon isLight={isLight} className="w-4 h-4" />
        </motion.button>

        {/* ─── POLISHED SWITCH TO WEBSITE (HOME) BUTTON ─── */}
        <Link
          href="/"
          className={`h-[38px] px-3 sm:px-3.5 rounded-xl border flex items-center gap-2 transition-all duration-200 cursor-pointer group shadow-2xs shrink-0 ${
            isLight
              ? "bg-slate-50 hover:bg-white border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 hover:shadow-xs"
              : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-white/20 text-slate-300 hover:text-white"
          }`}
          title="Switch to Website Home"
        >
          <Home className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          <span className="text-xs font-semibold hidden sm:inline tracking-tight">Switch to Website</span>
          <ArrowUpRight
            className={`w-3 h-3 transition-all duration-200 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
              isLight ? "text-slate-500 group-hover:text-sky-600" : "text-slate-400 group-hover:text-sky-400"
            }`}
          />
        </Link>
      </div>
      <AffiliateSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

/**
 * Seamless Sun ↔ Moon icon transition.
 * Both icons stay permanently mounted to guarantee zero blank, flickering,
 * or empty state at any point in time during the animation.
 */
export function ThemeToggleIcon({ isLight, className = "w-4 h-4" }: { isLight: boolean; className?: string }) {
  return (
    <span
      className={`relative inline-flex items-center justify-center pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Sun Icon (Amber Glow - active in Dark mode) */}
      <span
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
          isLight
            ? "opacity-0 scale-[0.4] rotate-90"
            : "opacity-100 scale-100 rotate-0"
        }`}
      >
        <Sun className="w-full h-full text-amber-400 shrink-0" strokeWidth={2.2} />
      </span>

      {/* Moon Icon (Sky Blue - active in Light mode) */}
      <span
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
          isLight
            ? "opacity-100 scale-100 rotate-0"
            : "opacity-0 scale-[0.4] -rotate-90"
        }`}
      >
        <Moon className="w-full h-full text-sky-600 shrink-0" strokeWidth={2.2} />
      </span>
    </span>
  );
}
