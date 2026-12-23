"use client";

import {
  X
} from "lucide-react";
import type { DashboardMobileDrawerProps } from "@/types/props/dashboard";
import DashboardLogo from "./DashboardLogo";
import { useDashboardMobileDrawer } from "@/Components/Dashboard/hooks/useDashboardMobileDrawer";
import DrawerBody from "@/Components/Dashboard/DrawerBody";

export default function DashboardMobileDrawer({
  isOpen,
  onClose,
  user,
  menuGroups,
  logoSrc,
}: DashboardMobileDrawerProps) {
  const dashboardMobileDrawer = useDashboardMobileDrawer({ user, isOpen, onClose });
  const { isLight } = dashboardMobileDrawer;

  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
        isOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
      }`}
      aria-hidden={!isOpen}
    >
      {/* 1. Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ease-out ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
        onTouchMove={(e) => {
          e.preventDefault();
        }}
      />

      {/* 2. Slide-out Drawer Panel (Full width on mobile, matching desktop design) */}
      <div
        className={`relative w-full h-full flex flex-col z-10 shadow-2xl transition-transform duration-300 ease-out transform-gpu will-change-transform font-[-apple-system,BlinkMacSystemFont,"SF_Pro_Text","SF_Pro_Display",sans-serif] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${
          isLight ? "bg-[#F5F5F7] text-slate-900" : "bg-[#070b14] text-white"
        }`}
      >
        {/* Header: Exact 60px height matching topbar */}
        <div
          className={`h-[60px] shrink-0 px-4 flex items-center justify-between border-b transition-colors ${
            isLight
              ? "border-slate-200/80 bg-[#F5F5F7]"
              : "border-white/10 bg-[#0c1424]"
          }`}
        >
          <div className="flex items-center min-w-0">
            <DashboardLogo src={logoSrc} className="h-5" />
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`p-1.5 rounded-[8px] transition-all cursor-pointer ${
              isLight
                ? "text-slate-500 hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 shadow-2xs"
                : "text-slate-400 hover:text-white hover:bg-white/[0.08]"
            }`}
            title="Close menu"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Navigation Body (with overscroll-contain & touch-pan-y to lock background scroll) */}
        <DrawerBody
          dashboardMobileDrawer={dashboardMobileDrawer}
          onClose={onClose}
          menuGroups={menuGroups}
        />
      </div>
    </div>
  );
}
