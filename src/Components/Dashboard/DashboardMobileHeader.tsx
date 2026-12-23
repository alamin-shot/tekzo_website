"use client";

import { useDashboardTheme } from "@/context/DashboardThemeContext";
import type { DashboardMobileHeaderProps } from "@/types/props/dashboard";
import { rec } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import DashboardLogo from "./DashboardLogo";
import MobileHeaderActions from "@/Components/Dashboard/MobileHeaderActions";

export default function DashboardMobileHeader({ user, onOpenMenu, logoSrc }: DashboardMobileHeaderProps) {
  const { isLight, toggleTheme, showPoints, toggleShowPoints } =
    useDashboardTheme();

  const totalPoints = rec(user)?.total_points ?? null;
  const statusName = rec(rec(user)?.elite)?.status_name || "Member";

  return (
    <header
      className={`lg:hidden fixed top-0 left-0 right-0 h-14 z-40 border-b px-4 sm:px-6 flex items-center justify-between transition-colors duration-200 ${
        isLight
          ? "bg-[#F5F5F7] border-slate-200/80 text-slate-900"
          : "bg-[#0c1424] border-white/10 text-white"
      }`}
    >
      {/* Brand Icon + Name */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="min-w-0">
          <DashboardLogo src={logoSrc} className="h-4" />
          <span
            className="text-[10px] font-semibold truncate block text-dash-accent-strong"
          >
            {nodeOf(statusName)}
          </span>
        </div>
      </div>

      {/* Right Actions: Points Pill, Theme Toggle, and Menu Trigger */}
      <MobileHeaderActions
        toggleShowPoints={toggleShowPoints}
        isLight={isLight}
        showPoints={showPoints}
        totalPoints={totalPoints}
        statusName={statusName}
        toggleTheme={toggleTheme}
        onOpenMenu={onOpenMenu}
      />
    </header>
  );
}
