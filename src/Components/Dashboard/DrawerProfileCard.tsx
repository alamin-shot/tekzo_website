import Link from "next/link";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, initialsOf, nodeOf } from "@/lib/render";
import { rec } from "@/lib/json";
import { ChevronRight } from "lucide-react";
import type { useDashboardMobileDrawer } from "@/Components/Dashboard/hooks/useDashboardMobileDrawer";
import type { JsonRecord } from "../../types/json";

type DrawerProfileCardProps = Pick<
  ReturnType<typeof useDashboardMobileDrawer>,
  | "cleanPath" | "isLight"
> & {
  onClose: () => void;
  pu: JsonRecord | undefined;
};

export default function DrawerProfileCard({ onClose, cleanPath, isLight, pu }: DrawerProfileCardProps) {
  return (
    <div>
      <Link
        href="/dashboard/dashboard"
        onClick={onClose}
        className={`block rounded-[14px] p-3 transition-all duration-150 cursor-pointer group shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none border ${
                  cleanPath === "/dashboard/dashboard"
                    ? isLight
                      ? "bg-white border-dash-accent ring-2 ring-dash-accent/20"
                      : "bg-[#0f182c] border-dash-accent ring-2 ring-dash-accent/30"
                    : isLight
                      ? "bg-white border-slate-200/80 hover:bg-slate-50/80"
                      : "bg-[#0f182c] border-white/[0.07] hover:bg-white/[0.03]"
                }`}
        title="View Profile"
      >
        <div className="flex items-center gap-3">
          {/* Circular Avatar */}
          <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-black/5 dark:border-white/10 shadow-xs flex items-center justify-center bg-gradient-to-tr from-dash-accent to-dash-accent-strong text-white">
            {pu?.profile_picture ? (
              <Image
                src={mediaSrc(pu.profile_picture)}
                alt={str(pu?.name || "Avatar") ?? ""}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-bold text-sm tracking-tight">
                {pu?.name ? initialsOf(pu.name)
                  : "U"}
              </span>
            )}
          </div>

          {/* Name & Subtitles */}
          <div className="min-w-0 flex-1">
            <h2
              className={`text-[14px] font-semibold tracking-tight truncate leading-tight ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}
            >
              {nodeOf(pu?.name || "Customer Hub")}
            </h2>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate leading-tight mt-0.5">
              {nodeOf(rec(pu?.elite)?.status_name || "TEKZO Account")}
            </p>
            <p className="text-[10px] text-dash-accent-strong font-medium truncate leading-tight mt-0.5">
              {nodeOf(pu?.email || pu?.phone || "Account, Security & Orders")}
            </p>
          </div>

          {/* Chevron */}
          <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 stroke-[2] shrink-0" />
        </div>
      </Link>
    </div>
  );
}
