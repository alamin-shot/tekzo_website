"use client";

import type { SidebarProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";
import { useSidebar } from "@/Components/Dashboard/Sidebar/hooks/useSidebar";
import SidebarHeader from "@/Components/Dashboard/Sidebar/SidebarHeader";
import SidebarContent from "@/Components/Dashboard/Sidebar/SidebarContent";
export { DASHBOARD_MENU_GROUPS } from "@/Components/Dashboard/Sidebar/sidebar.data";

export default function Sidebar({ user, onClose, logoSrc }: SidebarProps) {
  const sidebar = useSidebar({ user, onClose });
  const { isLight, isSidebarCollapsed, hoveredTooltip } = sidebar;

  return (
    <div
      className={`w-full h-full flex flex-col text-left select-none overflow-hidden transition-colors duration-200 font-[-apple-system,BlinkMacSystemFont,"SF_Pro_Text","SF_Pro_Display",sans-serif] ${
        isLight ? "bg-[#F5F5F7] text-slate-900" : "bg-[#070b14] text-white"
      }`}
    >
      {/* ===================================================================== */}
      {/* 1. TOP HEADER (Exact 60px height matching topbar)                     */}
      {/* ===================================================================== */}
      <SidebarHeader sidebar={sidebar} logoSrc={logoSrc} />

      {/* ===================================================================== */}
      {/* 2. SCROLLABLE NAVIGATION BODY (Profile Section Naturally Scrolls)     */}
      {/* ===================================================================== */}
      <SidebarContent sidebar={sidebar} onClose={onClose} />

      {/* ===================================================================== */}
      {/* 3. WHATSAPP-STYLE INSTANT HOVER POPUP (Icon Level Center Aligned)     */}
      {/* ===================================================================== */}
      {isSidebarCollapsed && hoveredTooltip && (
        <div
          className="fixed z-[9999] pointer-events-none -translate-y-1/2 flex items-center select-none"
          style={{
            top: `${hoveredTooltip.top}px`,
            left: `${hoveredTooltip.left}px`,
          }}
        >
          {/* Triangular Left Arrow Pointer */}
          <svg className={`w-2 h-3.5 shrink-0 -mr-[1px] z-10 ${isLight ? "text-[#111b21]" : "text-[#1f2c34]"}`} viewBox="0 0 8 14" fill="currentColor" aria-hidden="true">
            <path d="M8 0L0 7L8 14Z" />
          </svg>

          {/* WhatsApp Style Tooltip Pill */}
          <div
            className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-tight whitespace-nowrap shadow-xl flex items-center ${
              isLight ? "bg-[#111b21] text-white shadow-[0_4px_16px_rgba(0,0,0,0.28)]" : "bg-[#1f2c34] text-[#e9edef] border border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.55)]"
            }`}
          >
            {nodeOf(hoveredTooltip.name)}
          </div>
        </div>
      )}
    </div>
  );
}
