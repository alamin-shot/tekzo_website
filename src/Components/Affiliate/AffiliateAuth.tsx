"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles, Sun, Moon } from "lucide-react";
import { useAffiliateAuth } from "@/Components/Affiliate/AffiliateAuth/hooks/useAffiliateAuth";
import MainSplitGrid from "@/Components/Affiliate/AffiliateAuth/MainSplitGrid";

export default function AffiliateAuth() {
  const affiliateAuth = useAffiliateAuth();
  const { isLight, toggleTheme, theme } = affiliateAuth;

  return (
    <div className={`w-full min-h-screen flex flex-col font-sans transition-colors duration-200 ${isLight ? "bg-slate-50 text-slate-900" : "bg-dash-bg text-dash-text-primary"}`}>
      {/* Top Standalone Header - Pure Solid Color */}
      <header className={`w-full border-b px-6 py-4 flex items-center justify-between transition-colors ${isLight ? "bg-white border-slate-200" : "bg-dash-surface border-dash-border"}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className={`font-extrabold text-sm block leading-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Tekzo Partner Hub</span>
            <span className="text-[10px] text-sky-500 font-semibold uppercase tracking-wider">Affiliate Ecosystem</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Switcher Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              isLight ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200" : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon className="w-4 h-4 text-sky-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          <Link
            href="/"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition ${
              isLight ? "text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border-slate-200" : "text-dash-text-muted hover:text-dash-text-primary bg-dash-surface border-dash-border"
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Storefront</span>
          </Link>
        </div>
      </header>

      {/* Main Split Grid */}
      <MainSplitGrid affiliateAuth={affiliateAuth} />
    </div>
  );
}
