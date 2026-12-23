import { Coins, Sparkles, Eye, EyeOff, Sun, Moon, Globe } from "lucide-react";
import { localeOpt } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import Link from "next/link";
import ProfileDropdown from "@/Components/Dashboard/ProfileDropdown";
import type { useDashboardTopNavbar } from "@/Components/Dashboard/hooks/useDashboardTopNavbar";

interface NavbarActionsProps {
  dashboardTopNavbar: ReturnType<typeof useDashboardTopNavbar>;
  totalPoints: {} | null;
}

export default function NavbarActions({ dashboardTopNavbar, totalPoints }: NavbarActionsProps) {
  const {
    toggleShowPoints, isLight, showPoints, statusName, toggleTheme,
  } = dashboardTopNavbar;

  return (
    <div className="flex items-center gap-2  flex-shrink-0">
      {/* Points or Elite Status Pill */}
      <button
        type="button"
        onClick={toggleShowPoints}
        className={`flex items-center gap-2 h-9 px-3 rounded-xl border text-xs font-semibold cursor-pointer active:scale-95 transition-all shadow-2xs ${
            isLight ? "bg-white hover:bg-slate-50 border-slate-200 text-slate-800" : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-slate-200"
          }`}
        title={showPoints ? "Hide points" : "Show points"}
        aria-label={showPoints ? "Hide points" : "Show points"}
      >
        <div className={`w-5 h-5 rounded-[6px] flex items-center justify-center flex-shrink-0 ${isLight ? "bg-amber-100 text-amber-600" : "bg-amber-500/20 text-amber-400"}`}>
          {totalPoints !== null ? <Coins className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
        </div>
        <span className="font-mono text-[11px] font-bold tracking-tight">{totalPoints !== null ? (showPoints ? `${localeOpt(totalPoints)} Pts` : "••••") : nodeOf(statusName)}</span>
        <div className={`shrink-0 ml-0.5 ${isLight ? "text-slate-400" : "text-slate-500"}`}>{showPoints ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}</div>
      </button>

      {/* Theme Toggle Button (Circular Ripple Animation) */}
      <button
        type="button"
        onClick={toggleTheme}
        className={`w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer shadow-2xs transition-all ${
            isLight ? "bg-white hover:bg-slate-50 border-slate-200 text-amber-500 hover:text-amber-600" : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-[#2dd4b4] hover:text-sky-300"
          }`}
        title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
        aria-label={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      >
        {isLight ? <Sun className="w-4 h-4 transition-transform duration-300 hover:rotate-45" /> : <Moon className="w-4 h-4 transition-transform duration-300 hover:-rotate-12" />}
      </button>

      {/* Back to Website Link */}
      <Link
        href="/"
        className={`h-9 px-3 rounded-xl border flex items-center gap-1.5 text-xs font-semibold cursor-pointer shadow-2xs transition-all ${
            isLight ? "bg-white hover:bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900" : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-slate-300 hover:text-white"
          }`}
        title="Back to Website"
      >
        <Globe className="w-3.5 h-3.5" />
        <span>Back to Website</span>
      </Link>

      {/* 3. PROFILE PHOTO LAST RIGHT WITH BOTTOM ARROW & DROPDOWN */}
      <ProfileDropdown dashboardTopNavbar={dashboardTopNavbar} />
    </div>
  );
}
