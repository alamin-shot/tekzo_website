"use client";
import { useAffiliateShowBalance } from "@/hooks/useAffiliateShowBalance";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AffiliateProvider, useAffiliate } from "@/context/AffiliateContext";
import AffiliateSidebar from "./AffiliateSidebar";
import AffiliateTopNavbar, { ThemeToggleIcon } from "./AffiliateTopNavbar";
import AffiliateBottomNav from "./AffiliateBottomNav";
import AffiliateMobileDrawer from "./AffiliateMobileDrawer";
import AffiliateAuth from "./AffiliateAuth";
import AffiliateToast from "./AffiliateToast";
import { Sparkles, Eye, EyeOff } from "lucide-react";
import { FaSackDollar } from "react-icons/fa6";
import type { AffiliateLayoutClientProps } from "@/types/props/affiliate";

function AffiliateLayoutShell({ children }: AffiliateLayoutClientProps) {
  const { isAuthenticated, profile, derivedStats, activeRoute, isSidebarCollapsed, theme, toggleTheme } = useAffiliate();
  const isLight = theme === "light";

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [showBalance, toggleBalance] = useAffiliateShowBalance();

  const cleanPath = useMemo(() => {
    const raw = activeRoute?.split("?")[0]?.replace(/\/$/, "");
    return raw || "/affiliate-program";
  }, [activeRoute]);

  const isLoginPage = cleanPath === "/affiliate-program/login" || !isAuthenticated;

  // If on login route or unauthenticated, render standalone login view
  if (isLoginPage) {
    return (
      <div className={`dashboard-root ${theme} min-h-screen w-full bg-dash-bg text-dash-text-primary no-scrollbar`}>
        <AffiliateAuth />
        <AffiliateToast />
      </div>
    );
  }

  return (
    <div
      className={`dashboard-root ${theme} min-h-screen w-full flex bg-dash-bg text-dash-text-primary relative selection:bg-sky-500/30 selection:text-sky-200 no-scrollbar`}
      style={{
        background: "var(--dash-bg-gradient)",
        backgroundAttachment: "fixed",
      }}
    >
      {/* 1. DEDICATED DESKTOP SIDEBAR (LG & ABOVE) - 100% Fixed/Sticky to Viewport */}
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 bottom-0 h-screen border-r z-40 no-scrollbar overflow-hidden transition-all duration-300 ease-in-out ${
          isLight ? "bg-white border-slate-200" : "bg-[#0c1424] border-white/10"
        } ${
          isSidebarCollapsed ? "w-[72px]" : "lg:w-[270px] xl:w-[285px]"
        }`}
      >
        <AffiliateSidebar onClose={() => setMobileDrawerOpen(false)} />
      </aside>

      {/* 2. MAIN VIEWPORT (TOP NAVBAR + TABS) */}
      <div className={`flex flex-col flex-1 min-w-0 transition-all duration-300 ease-in-out ${isSidebarCollapsed ? "lg:pl-[72px]" : "lg:pl-[270px] xl:pl-[285px]"}`}>
        {/* Dedicated Desktop Top Navbar (lg+) - 100% Fixed/Sticky to Viewport */}
        <div className={`hidden lg:block fixed top-0 right-0 z-30 transition-all duration-300 ease-in-out ${
          isLight ? "bg-white border-b border-slate-200" : "bg-[#0c1424] border-b border-white/10"
        } ${isSidebarCollapsed ? "left-[72px]" : "left-[270px] xl:left-[285px]"}`}>
          <AffiliateTopNavbar />
        </div>

        {/* Minimal Mobile Header (< lg) - 100% Fixed/Sticky to Viewport */}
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
                {showBalance ? (derivedStats?.availableBalance || 0).toLocaleString() : "••••"}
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

        {/* 100% Fixed Topnav Spacer: Preserves natural flow and prevents content clipping */}
        <div className="h-14 lg:h-[60px] shrink-0 w-full" aria-hidden="true" />

        {/* TAB VIEWPORT: Fast 0ms Client-Side Cached Tabs or Nested Page Route */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-[1520px] mx-auto w-full pb-24 lg:pb-12 no-scrollbar">
          <div className="aff-page block">{children}</div>
        </main>
      </div>

      {/* 3. MOBILE BOTTOM NAVIGATION BAR (EXACTLY 5 ITEMS) - Pure Solid Background */}
      <AffiliateBottomNav onOpenMenu={() => setMobileDrawerOpen(true)} />

      {/* 4. MOBILE DRAWER SHEET (OPENED VIA CENTRAL 'MENU' BUTTON) */}
      <AffiliateMobileDrawer isOpen={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} />

      {/* 5. TOAST NOTIFICATIONS */}
      <AffiliateToast />
    </div>
  );
}

export default function AffiliateLayoutClient({ children }: AffiliateLayoutClientProps) {
  return (
    <AffiliateProvider>
      <AffiliateLayoutShell>{children}</AffiliateLayoutShell>
    </AffiliateProvider>
  );
}
