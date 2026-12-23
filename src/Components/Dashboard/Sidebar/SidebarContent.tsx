import CollapsedProfile from "@/Components/Dashboard/Sidebar/CollapsedProfile";
import SidebarProfileCard from "@/Components/Dashboard/Sidebar/SidebarProfileCard";
import { DASHBOARD_MENU_GROUPS } from "@/Components/Dashboard/Sidebar/sidebar.data";
import SidebarItem from "@/Components/Dashboard/Sidebar/SidebarItem";
import { ImSpinner2 } from "react-icons/im";
import { LogOut } from "lucide-react";
import type { useSidebar } from "@/Components/Dashboard/Sidebar/hooks/useSidebar";

interface SidebarContentProps {
  sidebar: ReturnType<typeof useSidebar>;
  onClose: (() => void) | undefined;
}

export default function SidebarContent({ sidebar, onClose }: SidebarContentProps) {
  const {
    handleTooltipLeave, isSidebarCollapsed, pu, cleanPath, isLight, navRef, pillRef,
    handleLogout, loggingOut,
  } = sidebar;

  return (
    <div onScroll={handleTooltipLeave} className="flex-1 overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      {isSidebarCollapsed ? (
        /* Mini Collapsed View */
        <CollapsedProfile sidebar={sidebar} onClose={onClose} pu={pu} />
      ) : (
        /* Expanded iPhone Settings Inset Grouped View */
        <div className="px-3 pt-3 pb-8 space-y-3.5">
          {/* =============================================================== */}
          {/* PROFILE CARD AT TOP (Non-sticky, naturally scrolls with content)*/}
          {/* =============================================================== */}
          <SidebarProfileCard
            onClose={onClose}
            cleanPath={cleanPath}
            isLight={isLight}
            pu={pu}
          />

          {/* =============================================================== */}
          {/* INSET GROUPED CARDS (Account, Orders, Reviews, Selling)          */}
          {/* =============================================================== */}
          <nav ref={navRef} className="relative space-y-3.5">
            <span ref={pillRef} aria-hidden className="dash-nav-pill" />
            {DASHBOARD_MENU_GROUPS.map((group, groupIdx) => (
              <SidebarItem
                key={groupIdx}
                isLight={isLight}
                group={group}
                cleanPath={cleanPath}
                onClose={onClose}
              />
            ))}

            {/* Bottom Inset Sign Out Action Card (iPhone Settings style) */}
            <div
              className={`rounded-[14px] overflow-hidden border shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none transition-colors mt-2 ${
                  isLight ? "bg-white border-slate-200/80" : "bg-[#0f182c] border-white/[0.07]"
                }`}
            >
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className={`w-full py-2.5 px-3 text-[12.5px] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    isLight ? "text-rose-600 hover:bg-rose-50" : "text-rose-400 hover:bg-rose-500/10"
                  }`}
              >
                {loggingOut ? (
                  <>
                    <ImSpinner2 className="animate-spin text-xs" />
                    <span>Signing Out...</span>
                  </>
                ) : (
                  <>
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </>
                )}
              </button>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
