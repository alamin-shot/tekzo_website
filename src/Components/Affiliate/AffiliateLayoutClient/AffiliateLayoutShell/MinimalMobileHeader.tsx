import { Sparkles, Eye, EyeOff } from "lucide-react";
import { FaSackDollar } from "react-icons/fa6";
import { motion } from "framer-motion";
import { ThemeToggleIcon } from "@/Components/Affiliate/AffiliateTopNavbar";
import type { useAffiliateLayoutShell } from "@/hooks/Affiliate/AffiliateLayoutClient/AffiliateLayoutShell/useAffiliateLayoutShell";
import { formatNumber } from "@/lib/formatNumber";

interface MinimalMobileHeaderProps {
  affiliateLayoutShell: ReturnType<typeof useAffiliateLayoutShell>;
}

export default function MinimalMobileHeader({ affiliateLayoutShell }: MinimalMobileHeaderProps) {
  const {
    isLight, profile, toggleBalance, showBalance, derivedStats, toggleTheme, theme,
  } = affiliateLayoutShell;

  return (
    <header className={`lg:hidden fixed top-0 left-0 right-0 h-14 z-30 border-b px-4 flex items-center justify-between transition-colors duration-200 ${
          isLight ? "bg-white border-slate-200 text-slate-900 shadow-xs" : "bg-[#0c1424] border-white/10 text-white"
        }`}>
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-xs">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <span className={`font-extrabold text-xs block leading-tight ${isLight ? "text-slate-900" : "text-white"}`}>Tekzo Affiliate Hub</span>
          <span className={`text-[10px] font-semibold ${isLight ? "text-sky-600" : "text-sky-400"}`}>{profile?.tier || "Partner"}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Quick Balance Pill on Mobile Header */}
        <button
          type="button"
          onClick={toggleBalance}
          className={`flex items-center gap-1.5 h-8 px-2.5 rounded-lg border text-xs font-bold cursor-pointer active:scale-95 transition-all shrink-0 shadow-2xs ${
                isLight
                  ? "bg-slate-50 hover:bg-white border-slate-200 text-slate-900"
                  : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-white"
              }`}
          title={showBalance ? "Hide balance" : "Show balance"}
          aria-label={showBalance ? "Hide balance" : "Show balance"}
        >
          <div
            className={`w-4.5 h-4.5 rounded-[5px] flex items-center justify-center flex-shrink-0 border ${
                  isLight
                    ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                    : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                }`}
          >
            <FaSackDollar className="w-2.5 h-2.5" />
          </div>
          <span className={`text-[10px] font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
            ৳
          </span>
          <span className={`font-mono text-[11px] truncate tracking-tight ${isLight ? "text-slate-900" : "text-white"} ${!showBalance ? "tracking-widest" : ""}`}>
            {showBalance ? formatNumber(derivedStats?.availableBalance || 0) : "••••"}
          </span>
          <div className={`shrink-0 ml-0.5 ${isLight ? "text-slate-400" : "text-slate-500"}`}>
            {showBalance ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
          </div>
        </button>

        {/* Mobile Header Theme Toggle Button */}
        <motion.button
          type="button"
          onClick={(e) => toggleTheme(e)}
          whileTap={{ scale: 0.88 }}
          className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer shadow-2xs shrink-0 overflow-hidden ${
                isLight
                  ? "bg-slate-50 hover:bg-white border-slate-200 text-slate-700 hover:text-slate-900"
                  : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-slate-300 hover:text-white"
              }`}
          title={theme === "light" ? "Switch to Dark Theme" : "Switch to Light Theme"}
          aria-label={theme === "light" ? "Switch to Dark Theme" : "Switch to Light Theme"}
        >
          <ThemeToggleIcon isLight={theme === "light"} className="w-3.5 h-3.5" />
        </motion.button>
      </div>
    </header>
  );
}
