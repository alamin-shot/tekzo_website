import DrawerProfileCard from "@/Components/Dashboard/DrawerProfileCard";
import DrawerMenuGroup from "@/Components/Dashboard/DrawerMenuGroup";
import { ImSpinner2 } from "react-icons/im";
import { LogOut } from "lucide-react";
import type { useDashboardMobileDrawer } from "@/Components/Dashboard/hooks/useDashboardMobileDrawer";
import type { DashboardMenuGroup } from "@/types/props/dashboard";

interface DrawerBodyProps {
  dashboardMobileDrawer: ReturnType<typeof useDashboardMobileDrawer>;
  onClose: () => void;
  menuGroups: DashboardMenuGroup[];
}

export default function DrawerBody({ dashboardMobileDrawer, onClose, menuGroups }: DrawerBodyProps) {
  const { cleanPath, isLight, pu, handleLogout, loggingOut } = dashboardMobileDrawer;

  return (
    <div className="flex-1 overflow-y-auto overscroll-contain touch-pan-y no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div className="px-4 sm:px-6 pt-3 pb-8 space-y-3.5">
        {/* Top Apple ID-Style Profile Card (Non-sticky, naturally scrolls) */}
        <DrawerProfileCard
          onClose={onClose}
          cleanPath={cleanPath}
          isLight={isLight}
          pu={pu}
        />

        {/* Inset Grouped Navigation Cards */}
        <nav className="space-y-3.5">
          {menuGroups.map((group, groupIdx) => (
            <div key={groupIdx}>
              {/* Section Title */}
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.06em] px-2 block mb-1 leading-none ${
                      isLight ? "text-slate-400" : "text-slate-500"
                    }`}
              >
                {group.title}
              </span>

              {/* Inset Rounded Card */}
              <DrawerMenuGroup
                isLight={isLight}
                group={group}
                cleanPath={cleanPath}
                onClose={onClose}
              />
            </div>
          ))}

          {/* Bottom Inset Sign Out Card */}
          <div
            className={`rounded-[14px] overflow-hidden border shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none transition-colors mt-2 ${
                  isLight
                    ? "bg-white border-slate-200/80"
                    : "bg-[#0f182c] border-white/[0.07]"
                }`}
          >
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className={`w-full py-3 px-4 text-[13px] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    isLight
                      ? "text-rose-600 hover:bg-rose-50"
                      : "text-rose-400 hover:bg-rose-500/10"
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
    </div>
  );
}
