"use client";
import { useAffiliateShowBalance } from "@/hooks/useAffiliateShowBalance";
import type { AffiliateDrawerProps } from "@/types/props/affiliate";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAffiliate } from "@/context/AffiliateContext";
import { ThemeToggleIcon } from "./AffiliateTopNavbar";
import { LayoutDashboard, ShoppingBag, BadgePercent, Tag, Link2, Package, ReceiptText, CreditCard, User, MapPin, X, LogOut, ChevronRight, Sparkles, Wallet, Eye, EyeOff, Home, ShieldAlert, AlertTriangle } from "lucide-react";
import { FaSackDollar } from "react-icons/fa6";

export default function AffiliateMobileDrawer({ isOpen, onClose }: AffiliateDrawerProps) {
  const { activeRoute, navigateTo, profile, derivedStats, coupons, promotedProducts, logout, isAuthenticated, unlockDangerZone, theme, toggleTheme } = useAffiliate();

  const isLight = theme === "light";
  const [showBalance, toggleBalance] = useAffiliateShowBalance();
  const [showDangerModal, setShowDangerModal] = React.useState(false);


  if (!isOpen) return null;

  const cleanPath = activeRoute?.split("?")[0]?.replace(/\/$/, "") || "/affiliate-program";

  const handleNav = (href: string) => {
    if (href === "/affiliate-program/danger-zone") {
      // If already in the danger zone, no need to give popup
      if (cleanPath === "/affiliate-program/danger-zone") {
        onClose();
        return;
      }
      setShowDangerModal(true);
      return;
    }
    navigateTo(href);
    onClose();
  };

  const navSections = [
    {
      group: "Performance",
      items: [
        {
          name: "Dashboard Overview",
          href: "/affiliate-program",
          icon: LayoutDashboard,
          gradient: "from-[#007AFF] to-[#0A84FF]",
          shadow: "shadow-[0_2px_8px_rgba(0,122,255,0.4)]",
        },
        {
          name: "Referred Orders",
          href: "/affiliate-program/orders",
          icon: ShoppingBag,
          badge: derivedStats?.totalOrdersCount,
          gradient: "from-[#FF9500] to-[#FF5E3A]",
          shadow: "shadow-[0_2px_8px_rgba(255,149,0,0.4)]",
        },
        {
          name: "Commission Ledger",
          href: "/affiliate-program/commissions",
          icon: BadgePercent,
          gradient: "from-[#34C759] to-[#30D158]",
          shadow: "shadow-[0_2px_8px_rgba(52,199,89,0.4)]",
        },
      ],
    },
    {
      group: "Marketing Tools",
      items: [
        {
          name: "Promo Coupons",
          href: "/affiliate-program/coupons",
          icon: Tag,
          badge: coupons?.length,
          gradient: "from-[#FF2D55] to-[#FF375F]",
          shadow: "shadow-[0_2px_8px_rgba(255,45,85,0.4)]",
        },
        {
          name: "Tracking Links & UTM",
          href: "/affiliate-program/tracking",
          icon: Link2,
          gradient: "from-[#AF52DE] to-[#BF5AF2]",
          shadow: "shadow-[0_2px_8px_rgba(175,82,222,0.4)]",
        },
        {
          name: "Promoted Products",
          href: "/affiliate-program/products",
          icon: Package,
          badge: promotedProducts?.length,
          gradient: "from-[#FF3B30] to-[#FF9500]",
          shadow: "shadow-[0_2px_8px_rgba(255,59,48,0.4)]",
        },
      ],
    },
    {
      group: "Finances",
      items: [
        {
          name: "Transactions History",
          href: "/affiliate-program/transactions",
          icon: ReceiptText,
          gradient: "from-[#5856D6] to-[#5E5CE6]",
          shadow: "shadow-[0_2px_8px_rgba(88,86,214,0.4)]",
        },
        {
          name: "Payout Accounts",
          href: "/affiliate-program/payout-accounts",
          icon: CreditCard,
          gradient: "from-[#00C7BE] to-[#30B0C7]",
          shadow: "shadow-[0_2px_8px_rgba(0,199,190,0.4)]",
        },
      ],
    },
    {
      group: "Account Settings",
      items: [
        {
          name: "Affiliate Profile",
          href: "/affiliate-program/profile",
          icon: User,
          gradient: "from-[#32ADE6] to-[#007AFF]",
          shadow: "shadow-[0_2px_8px_rgba(50,173,230,0.4)]",
        },
        {
          name: "Address Book",
          href: "/affiliate-program/address-book",
          icon: MapPin,
          gradient: "from-[#009688] to-[#34C759]",
          shadow: "shadow-[0_2px_8px_rgba(0,150,136,0.4)]",
        },
        {
          name: "Danger Zone",
          href: "/affiliate-program/danger-zone",
          icon: ShieldAlert,
          gradient: "from-[#FF3B30] to-[#E02424]",
          shadow: "shadow-[0_2px_8px_rgba(255,59,48,0.4)]",
        },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex flex-col animate-in fade-in duration-200">
      {/* 1. Backdrop */}
      <div
        className={`fixed inset-0 backdrop-blur-sm transition-opacity ${
          isLight ? "bg-slate-900/40" : "bg-black/60"
        }`}
        onClick={onClose}
      />

      {/* 2. Slide-up Sheet / Drawer */}
      <div className={`relative w-full max-h-[92vh] mt-auto rounded-t-3xl border-t flex flex-col shadow-2xl z-10 overflow-hidden ${
        isLight ? "bg-white border-slate-200" : "bg-dash-surface border-dash-border"
      }`}>
        {/* Top Handle & Close Header */}
        <div className={`flex items-center justify-between p-4 border-b ${
          isLight ? "border-slate-100 bg-slate-50/70" : "border-dash-border bg-dash-surface"
        }`}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-xs">
              {profile?.name
                ? profile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                : "AP"}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`text-xs font-bold truncate max-w-[160px] ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}>
                  {profile?.name}
                </span>
                <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full border ${
                  isLight
                    ? "bg-sky-50 text-sky-700 border-sky-200"
                    : "bg-sky-500/10 text-sky-400 border-sky-500/20"
                }`}>
                  {profile?.tier}
                </span>
              </div>
              <span className={`text-[10px] block ${
                isLight ? "text-slate-500" : "text-dash-text-muted"
              }`}>
                ID: {profile?.id}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Theme Switcher Button */}
            <motion.button
              type="button"
              onClick={(e) => toggleTheme(e)}
              whileTap={{ scale: 0.88 }}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer overflow-hidden ${
                isLight
                  ? "bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
                  : "bg-dash-surface border-dash-border text-slate-300 hover:text-white"
              }`}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              <ThemeToggleIcon isLight={isLight} className="w-4 h-4" />
            </motion.button>
            {/* Close Drawer Button */}
            <button
              type="button"
              onClick={onClose}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isLight
                  ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                  : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
              }`}
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Balance Banner with Dollar Bag Icon & Toggle */}
        <div className={`px-4 py-3 border-b flex items-center justify-between ${
          isLight ? "bg-slate-50/90 border-slate-100" : "bg-dash-card-hover/40 border-dash-border/50"
        }`}>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-[7px] bg-gradient-to-tr from-[#34C759] to-[#30D158] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <FaSackDollar className="w-3 h-3 text-white" />
            </div>
            <span className={`text-xs font-medium ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
              Available Balance:
            </span>
          </div>
          <button
            type="button"
            onClick={toggleBalance}
            className={`flex items-center gap-2 p-1 rounded-lg transition-colors cursor-pointer ${
              isLight ? "hover:bg-slate-200/60" : "hover:bg-dash-surface/80"
            }`}
            title={showBalance ? "Hide balance" : "Show balance"}
            aria-label={showBalance ? "Hide balance" : "Show balance"}
          >
            <span className={`text-sm font-black font-mono ${
              isLight ? "text-emerald-600" : "text-emerald-400"
            }`}>
              {showBalance ? `৳${(derivedStats?.availableBalance || 0).toLocaleString()}` : "৳ ••••••"}
            </span>
            {showBalance ? (
              <Eye className={`w-3.5 h-3.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`} />
            ) : (
              <EyeOff className={`w-3.5 h-3.5 ${isLight ? "text-slate-400" : "text-dash-text-muted/60"}`} />
            )}
          </button>
        </div>

        {/* Scrollable Navigation Sections */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-12">
          {navSections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 block ${
                isLight ? "text-slate-500" : "text-dash-text-muted"
              }`}>
                {section.group}
              </span>
              <div className={`rounded-2xl border overflow-hidden divide-y shadow-xs ${
                isLight
                  ? "bg-white border-slate-200 divide-slate-100"
                  : "bg-dash-card border-dash-border divide-dash-border-subtle"
              }`}>
                {section.items.map((item, itemIdx) => {
                  const ItemIcon = item.icon;
                  const isActive = cleanPath === item.href || (item.href !== "/affiliate-program" && cleanPath.startsWith(item.href));

                  return (
                    <button
                      key={itemIdx}
                      type="button"
                      onClick={() => handleNav(item.href)}
                      className={`w-full flex items-center justify-between p-3 text-left transition-all cursor-pointer ${
                        isActive
                          ? isLight ? "bg-sky-50/80 text-sky-700" : "bg-sky-500/10 text-sky-400"
                          : isLight ? "hover:bg-slate-50 text-slate-800" : "hover:bg-dash-card-hover text-dash-text-primary"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center shadow-xs flex-shrink-0`}>
                          <ItemIcon className="w-4 h-4" />
                        </div>
                        <span className={`text-xs font-semibold ${
                          isActive
                            ? isLight ? "text-sky-700 font-bold" : "text-sky-400 font-bold"
                            : isLight ? "text-slate-800" : ""
                        }`}>
                          {item.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {item.badge !== undefined && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            isLight
                              ? "bg-sky-50 text-sky-700 border-sky-200"
                              : "bg-sky-500/20 text-sky-400 border-sky-500/30"
                          }`}>
                            {item.badge}
                          </span>
                        )}
                        <ChevronRight className={`w-3.5 h-3.5 ${
                          isLight ? "text-slate-400" : "text-dash-text-muted opacity-50"
                        }`} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Sign Out / Guest Action & Switch to Website Home */}
          <div className="pt-2 space-y-2">
            <Link
              href="/"
              onClick={onClose}
              className={`w-full flex items-center justify-center gap-2 p-3 rounded-2xl border text-xs font-bold transition cursor-pointer ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"
                  : "bg-dash-pill-bg hover:bg-dash-pill-bg-hover border-dash-border/60 text-dash-text-primary"
              }`}
            >
              <Home className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
              <span>Switch to Website Home</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                onClose();
                if (isAuthenticated) {
                  logout();
                  navigateTo("/affiliate-program/login");
                } else {
                  navigateTo("/affiliate-program");
                }
              }}
              className={`w-full flex items-center justify-center gap-2 p-3 rounded-2xl border text-xs font-bold transition cursor-pointer ${
                isLight
                  ? "bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100"
                  : "bg-rose-500/15 border-rose-500/30 text-rose-400 hover:bg-rose-500/20"
              }`}
            >
              <LogOut className="w-4 h-4" />
              <span>{isAuthenticated ? "Sign Out (Guest View)" : "Sign In (Demo Affiliate)"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ─── Danger Zone Access Confirmation Modal ─── */}
      {showDangerModal && (
        <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-150 ${
          isLight ? "bg-slate-900/40" : "bg-black/80"
        }`}>
          <div className={`relative w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4 text-left ${
            isLight ? "bg-white border-rose-200" : "bg-dash-card border-rose-500/40"
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-900/40">
              <ShieldAlert className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3 className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                Enter Danger Zone?
              </h3>
              <p className={`text-xs mt-2 leading-relaxed ${isLight ? "text-slate-600" : "text-rose-200/80"}`}>
                You are entering the high-risk management portal. Actions here can permanently delete tracking links, deactivate promo coupons, and purge promotional records.
              </p>
            </div>

            <div className={`p-3 rounded-2xl border text-[11px] flex items-start gap-2 ${
              isLight ? "bg-rose-50 border-rose-200 text-rose-800" : "bg-rose-500/10 border-rose-500/20 text-rose-300"
            }`}>
              <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? "text-rose-600" : "text-rose-400"}`} />
              <span>
                <strong>Caution:</strong> Destructive operations inside cannot be reversed. Proceed only if you intend to modify or delete affiliate assets.
              </span>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowDangerModal(false)}
                className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                    : "bg-dash-surface hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowDangerModal(false);
                  unlockDangerZone();
                  navigateTo("/affiliate-program/danger-zone");
                  onClose();
                }}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold transition cursor-pointer shadow-lg shadow-rose-900/30"
              >
                Enter Danger Zone
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
