import { PanelLeftOpen, PanelLeftClose } from "lucide-react";
import DashboardLogo from "@/Components/Dashboard/DashboardLogo";
import type { useSidebar } from "@/Components/Dashboard/Sidebar/hooks/useSidebar";

interface SidebarHeaderProps {
  sidebar: ReturnType<typeof useSidebar>;
  logoSrc: string | null | undefined;
}

export default function SidebarHeader({ sidebar, logoSrc }: SidebarHeaderProps) {
  const {
    isLight, isSidebarCollapsed, toggleSidebar, handleTooltipEnter, handleTooltipLeave,
  } = sidebar;

  return (
    <div
      className={`h-[60px] shrink-0 flex items-center border-b transition-colors ${
          isLight ? "border-slate-200/80 bg-[#F5F5F7]" : "border-white/10 bg-[#0c1424]"
        } ${isSidebarCollapsed ? "justify-center px-2" : "justify-between px-3.5"}`}
    >
      {isSidebarCollapsed ? (
        <button
          type="button"
          onClick={toggleSidebar}
          onMouseEnter={(e) => handleTooltipEnter("Expand sidebar", e)}
          onMouseLeave={handleTooltipLeave}
          className={`w-8 h-8 rounded-[10px] flex items-center justify-center transition-all cursor-pointer ${
              isLight ? "bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/80 shadow-2xs" : "bg-white/[0.06] hover:bg-white/[0.1] text-slate-300 border border-white/10"
            }`}
          aria-label="Expand sidebar"
        >
          <PanelLeftOpen className="w-4 h-4" />
        </button>
      ) : (
        <>
          <div className="flex items-center min-w-0">
            <DashboardLogo src={logoSrc} className="h-5" />
          </div>

          {/* Collapse Sidebar Button */}
          <button
            type="button"
            onClick={toggleSidebar}
            className={`p-1.5 rounded-[8px] transition-all cursor-pointer ${
                isLight ? "text-slate-400 hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 shadow-2xs" : "text-slate-500 hover:text-white hover:bg-white/[0.08]"
              }`}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="w-3.5 h-3.5" />
          </button>
        </>
      )}
    </div>
  );
}
