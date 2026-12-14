"use client";
import type { MouseEvent } from "react";
import type { AffiliateOnCloseProps } from "@/types/props/affiliate";

import React, { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  LayoutDashboard,
  ShoppingBag,
  BadgePercent,
  Tag,
  Link2,
  Package,
  ReceiptText,
  CreditCard,
  User,
  MapPin,
  Sparkles,
  Wallet,
  LogOut,
  LogIn,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldAlert,
  AlertTriangle,
} from "lucide-react";

export default function AffiliateSidebar({ onClose }: AffiliateOnCloseProps) {
  const { profile, derivedStats, coupons, promotedProducts, isAuthenticated, setIsAuthenticated, logout, activeRoute, navigateTo, isSidebarCollapsed, toggleSidebar, theme, unlockDangerZone } =
    useAffiliate();

  const isLight = theme === "light";
  const [showDangerModal, setShowDangerModal] = useState(false);

  const cleanPath = activeRoute?.split("?")[0]?.replace(/\/$/, "") || "/affiliate-program";

  // Sliding highlight behind the active item (style only, same as the Customer Hub
  // sidebar): measure the active link and clip the pill to it; CSS animates clip-path.
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    const place = () => {
      const active = nav.querySelector<HTMLElement>('.dash-nav-item[data-active="true"]');
      if (!active) {
        pill.classList.remove("is-ready");
        return;
      }
      const n = nav.getBoundingClientRect();
      const a = active.getBoundingClientRect();
      const top = a.top - n.top;
      const left = a.left - n.left;
      pill.style.clipPath = `inset(${top}px ${n.width - left - a.width}px ${n.height - top - a.height}px ${left}px round 12px)`;
      if (!pill.classList.contains("is-ready")) {
        pill.style.transition = "none";
        void pill.offsetWidth;
        pill.style.transition = "";
        pill.classList.add("is-ready");
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(nav);
    nav.addEventListener("animationend", place);
    return () => {
      ro.disconnect();
      nav.removeEventListener("animationend", place);
    };
  }, [cleanPath, isSidebarCollapsed]);

  // iPhone Settings style system icon gradients (Always active, vibrant, with white glyphs)
  const menuGroups = [
    {
      title: "Performance",
      items: [
        {
          id: "overview",
          name: "Overview",
          href: "/affiliate-program",
          icon: LayoutDashboard,
          gradient: "from-[#007AFF] to-[#0A84FF]",
          shadow: "shadow-[0_2px_8px_rgba(0,122,255,0.4)]",
        },
        {
          id: "orders",
          name: "Referred Orders",
          href: "/affiliate-program/orders",
          icon: ShoppingBag,
          badge: derivedStats?.totalOrdersCount,
          gradient: "from-[#FF9500] to-[#FF5E3A]",
          shadow: "shadow-[0_2px_8px_rgba(255,149,0,0.4)]",
        },
        {
          id: "commissions",
          name: "Commission Ledger",
          href: "/affiliate-program/commissions",
          icon: BadgePercent,
          gradient: "from-[#34C759] to-[#30D158]",
          shadow: "shadow-[0_2px_8px_rgba(52,199,89,0.4)]",
        },
      ],
    },
    {
      title: "Marketing Tools",
      items: [
        {
          id: "coupons",
          name: "Promo Coupons",
          href: "/affiliate-program/coupons",
          icon: Tag,
          badge: coupons?.length,
          gradient: "from-[#FF2D55] to-[#FF375F]",
          shadow: "shadow-[0_2px_8px_rgba(255,45,85,0.4)]",
        },
        {
          id: "tracking",
          name: "Tracking Links & UTM",
          href: "/affiliate-program/tracking",
          icon: Link2,
          gradient: "from-[#AF52DE] to-[#BF5AF2]",
          shadow: "shadow-[0_2px_8px_rgba(175,82,222,0.4)]",
        },
        {
          id: "products",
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
      title: "Finances",
      items: [
        {
          id: "transactions",
          name: "Transaction History",
          href: "/affiliate-program/transactions",
          icon: ReceiptText,
          gradient: "from-[#5856D6] to-[#5E5CE6]",
          shadow: "shadow-[0_2px_8px_rgba(88,86,214,0.4)]",
        },
        {
          id: "payments",
          name: "Payout Accounts",
          href: "/affiliate-program/payout-accounts",
          icon: CreditCard,
          gradient: "from-[#00C7BE] to-[#30B0C7]",
          shadow: "shadow-[0_2px_8px_rgba(0,199,190,0.4)]",
        },
      ],
    },
    {
      title: "Account",
      items: [
        {
          id: "profile",
          name: "Partner Profile",
          href: "/affiliate-program/profile",
          icon: User,
          gradient: "from-[#32ADE6] to-[#007AFF]",
          shadow: "shadow-[0_2px_8px_rgba(50,173,230,0.4)]",
        },
        {
          id: "addresses",
          name: "Address Book",
          href: "/affiliate-program/address-book",
          icon: MapPin,
          gradient: "from-[#009688] to-[#34C759]",
          shadow: "shadow-[0_2px_8px_rgba(0,150,136,0.4)]",
        },
        {
          id: "danger",
          name: "Danger Zone",
          href: "/affiliate-program/danger-zone",
          icon: ShieldAlert,
          gradient: "from-[#FF3B30] to-[#E02424]",
          shadow: "shadow-[0_2px_8px_rgba(255,59,48,0.4)]",
        },
      ],
    },
  ];

  const handleLinkClick = (e: MouseEvent<HTMLElement>, href: string) => {
    if (href === "/affiliate-program/danger-zone") {
      e.preventDefault();
      // If already in the danger zone, no need to give popup
      if (cleanPath === "/affiliate-program/danger-zone") {
        return;
      }
      setShowDangerModal(true);
      return;
    }
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      navigateTo(href);
      if (onClose) onClose();
    }
  };

  const handleAuthToggle = () => {
    if (isAuthenticated) {
      logout();
      navigateTo("/affiliate-program/login");
    } else {
      setIsAuthenticated(true);
      navigateTo("/affiliate-program");
    }
    if (onClose) onClose();
  };

  return (
    <div className={`w-full h-full flex flex-col text-left select-none overflow-hidden transition-all duration-300 ${isLight ? "bg-white text-slate-900" : "bg-[#0c1424] text-white"}`}>
      {/* 1. BRAND HEADER & LAYOUT TOGGLE (Exact same 60px height as top navbar) */}
      <div
        className={`h-[60px] shrink-0 flex items-center border-b ${isLight ? "border-slate-200 bg-white" : "border-white/10 bg-[#0c1424]"} ${isSidebarCollapsed ? "justify-center px-2" : "justify-between px-3.5"}`}
      >
        {isSidebarCollapsed ? (
          /* Expand layout icon (like ChatGPT mini sidebar toggle) */
          <button
            type="button"
            onClick={toggleSidebar}
            className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-xs group ${
              isLight
                ? "bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-sky-600 border border-slate-200 hover:border-sky-300"
                : "bg-white/[0.04] hover:bg-sky-500/15 text-sky-400 hover:text-sky-300 border border-white/10 hover:border-sky-500/30"
            }`}
            title="Expand sidebar"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>
        ) : (
          <>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-[10px] bg-gradient-to-tr from-[#007AFF] via-[#5856D6] to-[#AF52DE] flex items-center justify-center text-white shadow-md shadow-blue-500/25 shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <span className={`font-extrabold text-xs tracking-tight block leading-tight truncate ${isLight ? "text-slate-900" : "text-white"}`}>Tekzo Partner Hub</span>
                <span className={`text-[10px] font-semibold truncate block ${isLight ? "text-sky-600" : "text-sky-400"}`}>Affiliate Ecosystem</span>
              </div>
            </div>

            {/* Layout collapse icon (ChatGPT style, positioned on the other side like a close button) */}
            <button
              type="button"
              onClick={toggleSidebar}
              className={`p-1.5 rounded-lg transition-all cursor-pointer shadow-xs shrink-0 ${
                isLight
                  ? "text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200"
                  : "text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10"
              }`}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* SCROLLABLE SIDEBAR BODY */}
      <div
        className={`flex-1 flex flex-col justify-between overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
          isLight ? "bg-white" : "bg-[#0c1424]"
        } ${isSidebarCollapsed ? "px-2 py-2.5" : "p-3.5"}`}
      >
        {/* 2. NAVIGATION: EQUALLY GAPPED ICONS IN MINI SIDEBAR, GROUPED IN EXPANDED */}
        {isSidebarCollapsed ? (
          <nav ref={navRef} className="relative flex flex-col gap-2 pt-0.5">
            <span ref={pillRef} aria-hidden className="dash-nav-pill" />
            {menuGroups
              .flatMap((group) => group.items)
              .map((item) => {
                const ItemIcon = item.icon;
                const isExact = cleanPath === item.href;
                const isSub = item.href !== "/affiliate-program" && cleanPath.startsWith(item.href);
                const isActive = isExact || isSub;
                const hasBadge = item.badge !== undefined && item.badge !== null && item.badge > 0;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    title={hasBadge ? `${item.name} (${item.badge})` : item.name}
                    data-active={isActive} className={`aff-nav-item dash-nav-item relative flex items-center justify-center w-full h-10 rounded-xl transition-all duration-150 cursor-pointer group ${
                      isActive
                        ? isLight
                          ? "bg-sky-50 text-sky-950 border border-sky-200 shadow-xs"
                          : "bg-white/[0.08] text-white border border-white/10 shadow-xs"
                        : isLight
                          ? "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent hover:border-slate-200/70"
                          : "text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent hover:border-white/10"
                    }`}
                  >
                    {/* Active Left Indicator Bar */}
                    {isActive && (
                      <div
                        className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full ${
                          isLight ? "bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                        }`}
                      />
                    )}

                    {/* Squircle Icon with Relative Wrapper for Icon Badge */}
                    <div className="relative flex items-center justify-center">
                      <div
                        className={`w-7 h-7 rounded-[8px] bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${item.shadow} ${
                          isActive ? "scale-105" : "group-hover:scale-105"
                        }`}
                      >
                        <ItemIcon className="w-4 h-4 text-white drop-shadow-xs" />
                      </div>

                      {/* Section notification/badge as icon badge: normal font weight & natural text width */}
                      {hasBadge && (
                        <span
                          className={`absolute -top-1.5 -right-2 px-1.5 py-0.5 min-w-[18px] h-[18px] rounded-full bg-sky-500 text-white text-[10px] font-normal leading-none flex items-center justify-center shadow-md pointer-events-none whitespace-nowrap ring-2 ${
                            isLight ? "ring-white" : "ring-[#0c1424]"
                          }`}
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
          </nav>
        ) : (
          <nav ref={navRef} className="relative space-y-3 pt-0.5">
            <span ref={pillRef} aria-hidden className="dash-nav-pill" />
            {menuGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="aff-nav-group space-y-0.5">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 block mb-1 ${isLight ? "text-slate-400" : "text-slate-500"}`}>{group.title}</span>

                <div className="space-y-1">
                  {group.items.map((item) => {
                    const ItemIcon = item.icon;
                    const isExact = cleanPath === item.href;
                    const isSub = item.href !== "/affiliate-program" && cleanPath.startsWith(item.href);
                    const isActive = isExact || isSub;

                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        data-active={isActive} className={`aff-nav-item dash-nav-item relative flex items-center justify-between px-2.5 py-2 rounded-xl transition-all duration-150 cursor-pointer group ${
                          isActive
                            ? isLight
                              ? "bg-sky-50 text-sky-950 font-bold border border-sky-200 shadow-xs"
                              : "bg-white/[0.08] text-white font-bold border border-white/10 shadow-xs"
                            : isLight
                              ? "text-slate-600 hover:text-slate-900 font-medium hover:bg-slate-100/80 border border-transparent hover:border-slate-200/70"
                              : "text-slate-400 hover:text-white font-medium hover:bg-white/[0.04] border border-transparent hover:border-white/10"
                        }`}
                      >
                        {/* Active Left Indicator Bar */}
                        {isActive && (
                          <div
                            className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 rounded-r-full ${
                              isLight ? "bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                            }`}
                          />
                        )}

                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`w-7 h-7 rounded-[8px] bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${item.shadow} ${
                              isActive ? "scale-105" : "group-hover:scale-105"
                            }`}
                          >
                            <ItemIcon className="w-4 h-4 text-white drop-shadow-xs" />
                          </div>

                          <span
                            className={`text-xs truncate transition-colors ${
                              isActive
                                ? isLight
                                  ? "font-bold text-sky-950"
                                  : "font-bold text-white"
                                : isLight
                                  ? "font-medium text-slate-700 group-hover:text-slate-950"
                                  : "font-medium text-slate-300 group-hover:text-white"
                            }`}
                          >
                            {item.name}
                          </span>
                        </div>

                        {item.badge !== undefined ? (
                          <span
                            className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold transition-all ${
                              isActive
                                ? isLight
                                  ? "bg-sky-100 text-sky-700 border border-sky-300/80"
                                  : "bg-sky-500/20 text-sky-400 border border-sky-500/30"
                                : isLight
                                  ? "bg-slate-100 text-slate-600 border border-slate-200 group-hover:text-slate-900 group-hover:bg-slate-200/80"
                                  : "bg-white/[0.06] text-slate-400 border border-white/10 group-hover:text-white group-hover:bg-white/10"
                            }`}
                          >
                            {item.badge}
                          </span>
                        ) : (
                          <ChevronRight
                            className={`w-3.5 h-3.5 transition-transform duration-150 flex-shrink-0 ${
                              isActive
                                ? isLight
                                  ? "text-sky-600 translate-x-0.5 opacity-90"
                                  : "text-sky-400 translate-x-0.5 opacity-90"
                                : isLight
                                  ? "text-slate-400 opacity-40 group-hover:opacity-100 group-hover:text-slate-700 group-hover:translate-x-0.5"
                                  : "text-slate-500 opacity-30 group-hover:opacity-80 group-hover:text-slate-300 group-hover:translate-x-0.5"
                            }`}
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        )}
      </div>

      {/* 3. FOOTER: PROFILE & SIGN OUT BUTTON (Matches top title Tekzo Partner Hub styling) */}
      <div
        className={`border-t shrink-0 flex items-center transition-colors ${isLight ? "border-slate-200 bg-slate-50/70" : "border-white/10 bg-[#0c1424]"} ${
          isSidebarCollapsed ? "justify-center px-2 py-2.5 h-auto flex-col gap-2" : "h-[60px] justify-between px-3.5"
        }`}
      >
        {isSidebarCollapsed ? (
          <>
            <button
              type="button"
              onClick={() => {
                navigateTo("/affiliate-program/profile");
                if (onClose) onClose();
              }}
              className="w-8 h-8 rounded-[10px] overflow-hidden bg-gradient-to-tr from-[#007AFF] via-[#5856D6] to-[#AF52DE] flex items-center justify-center text-white shadow-md shadow-blue-500/25 transition-all cursor-pointer group"
              title={`${profile?.name || "Partner Profile"} (${profile?.tier || "Partner"})`}
              aria-label="Partner Profile"
            >
              {profile?.avatar ? (
                <Image src={profile.avatar} alt={profile.name || "Profile"} width={32} height={32} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              ) : (
                <span className="font-extrabold text-xs">
                  {profile?.name
                    ? profile.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                    : "AP"}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleAuthToggle}
              className={`p-1.5 rounded-lg transition-all cursor-pointer shadow-xs shrink-0 ${
                isLight
                  ? "text-slate-500 hover:text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200"
                  : "text-slate-400 hover:text-rose-400 bg-white/[0.04] hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30"
              }`}
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            {/* Left: Avatar + Name + Member Badge (matches Tekzo Partner Hub header layout) */}
            <div
              onClick={() => {
                navigateTo("/affiliate-program/profile");
                if (onClose) onClose();
              }}
              className="flex items-center gap-2.5 min-w-0 cursor-pointer group select-none flex-1 mr-2"
              title="View Partner Profile"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-tr from-[#007AFF] via-[#5856D6] to-[#AF52DE] flex items-center justify-center text-white shadow-md shadow-blue-500/25 shrink-0">
                {profile?.avatar ? (
                  <Image src={profile.avatar} alt={profile.name || "Profile"} width={32} height={32} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                ) : (
                  <span className="font-extrabold text-xs">
                    {profile?.name
                      ? profile.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                      : "AP"}
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <span
                  className={`font-extrabold text-xs tracking-tight block leading-tight truncate transition-colors ${
                    isLight ? "text-slate-900 group-hover:text-sky-600" : "text-white group-hover:text-sky-400"
                  }`}
                >
                  {profile?.name || "Affiliate Partner"}
                </span>
                <span className={`text-[10px] font-semibold truncate block ${isLight ? "text-sky-600" : "text-sky-400"}`}>{profile?.tier || "Partner"}</span>
              </div>
            </div>

            {/* Right: Sign button only (matches top header button style) */}
            <button
              type="button"
              onClick={handleAuthToggle}
              className={`p-1.5 rounded-lg transition-all cursor-pointer shadow-xs shrink-0 ${
                isLight
                  ? "text-slate-500 hover:text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200"
                  : "text-slate-400 hover:text-rose-400 bg-white/[0.04] hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30"
              }`}
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* ─── Danger Zone Access Confirmation Modal ─── */}
      {showDangerModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
          <div
            className={`relative w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4 text-left ${
              isLight ? "bg-white border-rose-200 text-slate-900" : "bg-[#0c1424] border-rose-500/40 text-white"
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-900/40">
              <ShieldAlert className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3 className={`text-lg font-black ${isLight ? "text-slate-900" : "text-white"}`}>Enter Danger Zone?</h3>
              <p className={`text-xs mt-2 leading-relaxed ${isLight ? "text-rose-700" : "text-rose-200/80"}`}>
                You are entering the high-risk management portal. Actions here can permanently delete tracking links, deactivate promo coupons, and purge promotional records.
              </p>
            </div>

            <div className={`p-3 rounded-2xl border text-[11px] flex items-start gap-2 ${isLight ? "bg-rose-50 border-rose-200 text-rose-800" : "bg-rose-950/40 border-rose-500/20 text-rose-300"}`}>
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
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
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 hover:text-slate-900"
                    : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-slate-300 hover:text-white"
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
                  if (onClose) onClose();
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
