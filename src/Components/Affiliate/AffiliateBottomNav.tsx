"use client";
import type { AffiliateBottomNavProps } from "@/types/props/affiliate";

import React from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import { LayoutDashboard, ShoppingBag, Grid, BadgePercent } from "lucide-react";

export default function AffiliateBottomNav({ onOpenMenu }: AffiliateBottomNavProps) {
  const { activeRoute, navigateTo, profile, derivedStats, theme } = useAffiliate();

  const isLight = theme === "light";
  const cleanPath = activeRoute?.split("?")[0]?.replace(/\/$/, "") || "/affiliate-program";

  const handleNav = (href: string) => {
    navigateTo(href);
  };

  const isOverview = cleanPath === "/affiliate-program";
  const isOrders = cleanPath === "/affiliate-program/orders";
  const isCommissions = cleanPath === "/affiliate-program/commissions";
  const isProfile = cleanPath === "/affiliate-program/profile";

  const avatarInitials = profile?.name
    ? profile.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    : "AP";

  return (
    <nav
      aria-label="Mobile Dashboard Navigation"
      className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-2xl transition-colors duration-200 ${
        isLight
          ? "bg-white/95 backdrop-blur-md border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
          : "bg-dash-surface border-dash-border shadow-2xl"
      }`}
    >
      <div className="max-w-md mx-auto grid grid-cols-5 items-center justify-around">
        {/* ITEM 1: Overview */}
        <button
          type="button"
          onClick={() => handleNav("/affiliate-program")}
          className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer relative ${
            isOverview
              ? isLight ? "text-sky-600 font-bold" : "text-sky-400 font-bold"
              : isLight ? "text-slate-500 hover:text-slate-900" : "text-dash-text-muted hover:text-dash-text-secondary"
          }`}
        >
          <div
            className={`w-9 h-8 flex items-center justify-center rounded-xl transition-all duration-200 ${
              isOverview
                ? isLight ? "bg-sky-50 text-sky-600 shadow-xs scale-105 border border-sky-200/60" : "bg-sky-500/15 text-sky-400 shadow-xs scale-105"
                : isLight ? "text-slate-500" : "text-dash-text-muted"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <span className="text-[10px] tracking-tight mt-0.5">Overview</span>
          {isOverview && (
            <span
              className={`absolute -bottom-0.5 w-1.5 h-1.5 rounded-full ${
                isLight ? "bg-sky-500 shadow-[0_0_6px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]"
              }`}
            />
          )}
        </button>

        {/* ITEM 2: Orders */}
        <button
          type="button"
          onClick={() => handleNav("/affiliate-program/orders")}
          className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer relative ${
            isOrders
              ? isLight ? "text-sky-600 font-bold" : "text-sky-400 font-bold"
              : isLight ? "text-slate-500 hover:text-slate-900" : "text-dash-text-muted hover:text-dash-text-secondary"
          }`}
        >
          <div
            className={`w-9 h-8 flex items-center justify-center rounded-xl transition-all duration-200 relative ${
              isOrders
                ? isLight ? "bg-sky-50 text-sky-600 shadow-xs scale-105 border border-sky-200/60" : "bg-sky-500/15 text-sky-400 shadow-xs scale-105"
                : isLight ? "text-slate-500" : "text-dash-text-muted"
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            {derivedStats?.totalOrdersCount > 0 && (
              <span className={`absolute -top-0.5 -right-0.5 px-1 min-w-[15px] h-[15px] text-[9px] font-black rounded-full bg-rose-500 text-white flex items-center justify-center border-2 ${
                isLight ? "border-white" : "border-dash-surface"
              }`}>
                {derivedStats.totalOrdersCount}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-tight mt-0.5">Orders</span>
          {isOrders && (
            <span
              className={`absolute -bottom-0.5 w-1.5 h-1.5 rounded-full ${
                isLight ? "bg-sky-500 shadow-[0_0_6px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]"
              }`}
            />
          )}
        </button>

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
        <button
          type="button"
          onClick={() => handleNav("/affiliate-program/profile")}
          className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer relative ${
            isProfile
              ? isLight ? "text-sky-600 font-bold" : "text-sky-400 font-bold"
              : isLight ? "text-slate-500 hover:text-slate-900" : "text-dash-text-muted hover:text-dash-text-secondary"
          }`}
        >
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black transition-all duration-200 border-2 shadow-xs ${
              isProfile
                ? isLight
                  ? "bg-gradient-to-tr from-sky-500 to-blue-600 text-white border-sky-300 ring-2 ring-sky-400/25 scale-105"
                  : "bg-gradient-to-tr from-sky-500 to-blue-600 text-white border-sky-400 ring-2 ring-sky-400/30 scale-105"
                : isLight
                  ? "bg-slate-200 text-slate-700 border-slate-300 hover:border-slate-400"
                  : "bg-gradient-to-tr from-blue-700 to-slate-700 text-slate-200 border-transparent hover:border-dash-border"
            }`}
          >
            {avatarInitials}
          </div>
          <span className="text-[10px] tracking-tight mt-1">Profile</span>
          {isProfile && (
            <span
              className={`absolute -bottom-0.5 w-1.5 h-1.5 rounded-full ${
                isLight ? "bg-sky-500 shadow-[0_0_6px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]"
              }`}
            />
          )}
        </button>
      </div>
    </nav>
  );
}
