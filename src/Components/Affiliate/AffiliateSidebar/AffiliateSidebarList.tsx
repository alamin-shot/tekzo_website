import Image from "next/image";
import { LogOut } from "lucide-react";
import type { useAffiliateSidebar } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebar";

type AffiliateSidebarListProps = Pick<
  ReturnType<typeof useAffiliateSidebar>,
  | "navigateTo" | "profile" | "isLight" | "handleAuthToggle"
> & {
  onClose: (() => void) | undefined;
};

export default function AffiliateSidebarList({ navigateTo, onClose, profile, isLight, handleAuthToggle }: AffiliateSidebarListProps) {
  return (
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
  );
}
