"use client";

import type { DashboardUserProps } from "@/types/props/dashboard";
import { useDashboardTopNavbar } from "@/Components/Dashboard/hooks/useDashboardTopNavbar";
import NavbarActions from "@/Components/Dashboard/NavbarActions";

export default function DashboardTopNavbar({ user }: DashboardUserProps) {
  const dashboardTopNavbar = useDashboardTopNavbar({ user });
  const { isLight, currentTitle, totalPoints } = dashboardTopNavbar;

  return (
    <header
      className={`w-full h-[60px] px-4 sm:px-6 flex items-center justify-between transition-colors duration-200 select-none ${
        isLight ? "bg-[#F5F5F7] border-b border-slate-200/80 text-slate-900" : "bg-[#0c1424] border-b border-white/10 text-white"
      }`}
    >
      {/* 1. LEFT: Breadcrumb & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold ${isLight ? "text-slate-400" : "text-slate-500"}`}>Dashboard</span>
          <span className={`text-xs ${isLight ? "text-slate-300" : "text-slate-600"}`}>/</span>
        </div>
        <h1 className={`text-sm sm:text-base font-bold truncate tracking-tight ${isLight ? "text-slate-900" : "text-white"}`}>{currentTitle}</h1>
      </div>

      {/* 2. RIGHT: Points Pill, Theme Switcher, Website Link & Profile Dropdown */}
      <NavbarActions dashboardTopNavbar={dashboardTopNavbar} totalPoints={totalPoints} />
    </header>
  );
}
