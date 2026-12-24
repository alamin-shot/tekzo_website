import { FaSackDollar } from "react-icons/fa6";
import { Eye, EyeOff, Home, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { ThemeToggleIcon } from "@/Components/Affiliate/AffiliateTopNavbar/ThemeToggleIcon";
import Link from "next/link";
import type { useAffiliateTopNavbar } from "@/hooks/Affiliate/AffiliateTopNavbar/useAffiliateTopNavbar";
import { formatNumber } from "@/lib/formatNumber";

interface SwitchWebsiteSectionProps {
  affiliateTopNavbar: ReturnType<typeof useAffiliateTopNavbar>;
}

export default function SwitchWebsiteSection({ affiliateTopNavbar }: SwitchWebsiteSectionProps) {
  const {
    handleToggleBalance, isLight, showBalance, derivedStats, toggleTheme,
  } = affiliateTopNavbar;

  return (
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
            {showBalance ? formatNumber(derivedStats?.availableBalance || 0) : "••••••"}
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
  );
}
