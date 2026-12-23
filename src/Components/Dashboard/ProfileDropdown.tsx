import { rec, fieldsOf } from "@/lib/json";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, initialsOf, nodeOf } from "@/lib/render";
import { ChevronDown, LogOut } from "lucide-react";
import ProfileMenuLinks from "@/Components/Dashboard/ProfileMenuLinks";
import { ImSpinner2 } from "react-icons/im";
import type { useDashboardTopNavbar } from "@/Components/Dashboard/hooks/useDashboardTopNavbar";

interface ProfileDropdownProps {
  dashboardTopNavbar: ReturnType<typeof useDashboardTopNavbar>;
}

export default function ProfileDropdown({ dashboardTopNavbar }: ProfileDropdownProps) {
  const {
    dropdownRef, setDropdownOpen, dropdownOpen, isLight, profileUser, handleLogout,
    loggingOut,
  } = dashboardTopNavbar;

  return (
    <div className="relative ml-0.5" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setDropdownOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 p-1 pr-2 rounded-xl border transition-all cursor-pointer active:scale-95 shadow-2xs ${
              dropdownOpen
                ? isLight
                  ? "bg-white border-dash-accent/60 ring-2 ring-dash-accent/20"
                  : "bg-white/[0.08] border-dash-accent/60 ring-2 ring-dash-accent/30"
                : isLight
                  ? "bg-white hover:bg-slate-50 border-slate-200"
                  : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10"
            }`}
        aria-expanded={dropdownOpen}
        aria-label="User Account Menu"
      >
        <div className="w-7 h-7 rounded-lg overflow-hidden shrink-0 bg-gradient-to-tr from-dash-accent to-dash-accent-strong flex items-center justify-center text-white text-xs font-bold shadow-xs">
          {rec(profileUser)?.profile_picture ? (
            <Image src={mediaSrc(fieldsOf(profileUser).profile_picture)} alt={str(rec(profileUser)?.name || "Avatar") ?? ""} width={28} height={28} className="w-full h-full object-cover" />
          ) : (
            <span>
              {rec(profileUser)?.name
                ? initialsOf(fieldsOf(profileUser).name)
                : "U"}
            </span>
          )}
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180 text-dash-accent-strong" : ""}`} />
      </button>

      {/* Dropdown Menu Container */}
      {dropdownOpen && (
        <div
          className={`absolute right-0 mt-2 w-56 rounded-2xl border shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150 ${
                isLight
                  ? "bg-white/95 backdrop-blur-md border-slate-200 text-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
                  : "bg-[#0f182c]/95 backdrop-blur-md border-white/10 text-white shadow-2xl"
              }`}
        >
          {/* User Overview Header */}
          <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-white/[0.07]">
            <p className="text-xs font-bold truncate leading-tight">{nodeOf(rec(profileUser)?.name || "My Account")}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{nodeOf(rec(profileUser)?.email || rec(rec(profileUser)?.elite)?.status_name || "TEKZO Customer")}</p>
          </div>

          {/* Menu Links: Profile, Your Orders, Cart, Wishlist */}
          <ProfileMenuLinks setDropdownOpen={setDropdownOpen} isLight={isLight} />

          {/* Logout Button */}
          <div className="border-t border-slate-100 dark:border-white/[0.07] pt-1 mt-1">
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 transition-colors cursor-pointer ${
                    isLight ? "hover:bg-rose-50" : "hover:bg-rose-500/10"
                  }`}
            >
              {loggingOut ? (
                <>
                  <ImSpinner2 className="animate-spin w-4 h-4" />
                  <span>Signing Out...</span>
                </>
              ) : (
                <>
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
