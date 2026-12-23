import { Coins, Eye, EyeOff, Sun, Moon, Menu } from "lucide-react";
import { localeOpt } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import type { useDashboardTheme } from "@/context/DashboardThemeContext";

type MobileHeaderActionsProps = Pick<
  ReturnType<typeof useDashboardTheme>,
  | "toggleShowPoints" | "isLight" | "showPoints" | "toggleTheme"
> & {
  totalPoints: {} | null;
  statusName: {};
  onOpenMenu: () => void;
};

export default function MobileHeaderActions({
  toggleShowPoints,
  isLight,
  showPoints,
  totalPoints,
  statusName,
  toggleTheme,
  onOpenMenu,
}: MobileHeaderActionsProps) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {/* Quick Points Pill */}
      <button
        type="button"
        onClick={toggleShowPoints}
        className={`flex items-center gap-1.5 h-8 px-2 rounded-lg border text-xs font-bold cursor-pointer active:scale-95 transition-all shrink-0 shadow-2xs ${
            isLight
              ? "bg-slate-50 hover:bg-white border-slate-200 text-slate-900"
              : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-white"
          }`}
        title={showPoints ? "Hide points" : "Show points"}
        aria-label={showPoints ? "Hide points" : "Show points"}
      >
        <div
          className={`w-4 h-4 rounded-[4px] flex items-center justify-center flex-shrink-0 ${
              isLight
                ? "bg-amber-100 text-amber-600"
                : "bg-amber-500/20 text-amber-400"
            }`}
        >
          <Coins className="w-2.5 h-2.5" />
        </div>
        <span className="font-mono text-[10px] truncate tracking-tight">
          {totalPoints !== null
            ? showPoints
              ? localeOpt(totalPoints)
              : "••••"
            : nodeOf(statusName)}
        </span>
        <div
          className={`shrink-0 ${
              isLight ? "text-slate-400" : "text-slate-500"
            }`}
        >
          {showPoints ? (
            <Eye className="w-3 h-3" />
          ) : (
            <EyeOff className="w-3 h-3" />
          )}
        </div>
      </button>

      {/* Theme Toggle Button */}
      <button
        type="button"
        onClick={toggleTheme}
        className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer shadow-2xs shrink-0 ${
            isLight
              ? "bg-slate-50 hover:bg-white border-slate-200 text-amber-500"
              : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-sky-400"
          }`}
        title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
        aria-label={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      >
        {isLight ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
      </button>

      {/* Menu Drawer Toggle */}
      <button
        type="button"
        onClick={onOpenMenu}
        className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer shadow-2xs shrink-0 ${
            isLight
              ? "bg-slate-50 hover:bg-white border-slate-200 text-slate-700"
              : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-slate-300"
          }`}
        title="Open Menu"
        aria-label="Open Menu"
      >
        <Menu className="w-4 h-4" />
      </button>
    </div>
  );
}
