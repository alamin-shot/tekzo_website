import Link from "next/link";
import { str, initialsOf } from "@/lib/render";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { DASHBOARD_MENU_GROUPS } from "@/Components/Dashboard/Sidebar/sidebar.data";
import { ImSpinner2 } from "react-icons/im";
import { LogOut } from "lucide-react";
import type { useSidebar } from "@/Components/Dashboard/Sidebar/hooks/useSidebar";
import type { JsonRecord } from "@/types/json";

interface CollapsedProfileProps {
  sidebar: ReturnType<typeof useSidebar>;
  onClose: (() => void) | undefined;
  pu: JsonRecord | undefined;
}

export default function CollapsedProfile({ sidebar, onClose, pu }: CollapsedProfileProps) {
  const {
    handleTooltipLeave, handleTooltipEnter, cleanPath, handleLogout, loggingOut, isLight,
  } = sidebar;

  return (
    <div className="py-2.5 flex flex-col items-center gap-2 px-2">
      {/* Collapsed Profile Avatar */}
      <Link
        href="/dashboard/profile"
        onClick={() => {
          handleTooltipLeave();
          if (onClose) onClose();
        }}
        onMouseEnter={(e) => handleTooltipEnter(pu?.name || "My Profile", e)}
        onMouseLeave={handleTooltipLeave}
        aria-label={str(pu?.name || "Profile")}
        className="w-10 h-10 rounded-full overflow-hidden border border-black/10 dark:border-white/10 shadow-xs flex items-center justify-center bg-gradient-to-tr from-dash-accent to-dash-accent-strong text-white cursor-pointer hover:scale-105 transition-transform shrink-0"
      >
        {pu?.profile_picture ? (
          <Image src={mediaSrc(pu.profile_picture)} alt={str(pu?.name || "Avatar") ?? ""} width={40} height={40} className="w-full h-full object-cover" />
        ) : (
          <span className="font-semibold text-xs">
            {pu?.name ? initialsOf(pu.name)
              : "U"}
          </span>
        )}
      </Link>

      <div className="w-6 h-[0.5px] bg-slate-200 dark:bg-white/10 my-1" />

      {/* Squircles Rail */}
      <nav className="flex flex-col items-center gap-1.5 w-full">
        {DASHBOARD_MENU_GROUPS.flatMap((group) => group.items).map((item) => {
          const ItemIcon = item.icon;
          const isActive = cleanPath === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => {
                handleTooltipLeave();
                if (onClose) onClose();
              }}
              onMouseEnter={(e) => handleTooltipEnter(item.name, e)}
              onMouseLeave={handleTooltipLeave}
              aria-label={item.name}
              className={`w-9 h-9 rounded-[9px] flex items-center justify-center transition-all duration-150 cursor-pointer group ${
                      isActive ? "ring-2 ring-dash-accent shadow-md scale-105" : "hover:scale-105"
                    }`}
            >
              <div className={`w-7 h-7 rounded-[7px] bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center shrink-0 ${item.shadow}`}>
                <ItemIcon className="w-3.5 h-3.5 text-white" />
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="w-6 h-[0.5px] bg-slate-200 dark:bg-white/10 my-1" />

      {/* Collapsed Logout Button */}
      <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        onMouseEnter={(e) => handleTooltipEnter("Sign Out", e)}
        onMouseLeave={handleTooltipLeave}
        aria-label="Sign Out"
        className={`w-8 h-8 rounded-[8px] flex items-center justify-center transition-all cursor-pointer ${
                isLight ? "text-slate-400 hover:text-rose-600 hover:bg-rose-50" : "text-slate-500 hover:text-rose-400 hover:bg-rose-500/10"
              }`}
      >
        {loggingOut ? <ImSpinner2 className="animate-spin text-xs text-rose-500" /> : <LogOut className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}
