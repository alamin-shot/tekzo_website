import Image from "next/image";
import { LogOut } from "lucide-react";
import AffiliateSidebarList from "@/Components/Affiliate/AffiliateSidebar/AffiliateSidebarList";
import type { useAffiliateSidebar } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebar";

interface AffiliateSidebarPanelProps {
  affiliateSidebar: ReturnType<typeof useAffiliateSidebar>;
  onClose: (() => void) | undefined;
}

export default function AffiliateSidebarPanel({ affiliateSidebar, onClose }: AffiliateSidebarPanelProps) {
  const {
    isLight, isSidebarCollapsed, navigateTo, profile, handleAuthToggle,
  } = affiliateSidebar;

  return (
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
        <AffiliateSidebarList
          navigateTo={navigateTo}
          onClose={onClose}
          profile={profile}
          isLight={isLight}
          handleAuthToggle={handleAuthToggle}
        />
      )}
    </div>
  );
}
