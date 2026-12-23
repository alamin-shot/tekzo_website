import Link from "next/link";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, initialsOf, nodeOf } from "@/lib/render";
import { rec } from "@/lib/json";
import { ChevronRight } from "lucide-react";
import type { useSidebar } from "@/Components/Dashboard/Sidebar/hooks/useSidebar";
import type { JsonRecord } from "@/types/json";

type SidebarProfileCardProps = Pick<
  ReturnType<typeof useSidebar>,
  | "cleanPath" | "isLight"
> & {
  onClose: (() => void) | undefined;
  pu: JsonRecord | undefined;
};

export default function SidebarProfileCard({ onClose, cleanPath, isLight, pu }: SidebarProfileCardProps) {
  return (
    <div>
      <Link
        href="/dashboard/dashboard"
        onClick={() => {
          if (onClose) onClose();
        }}
        className={`block rounded-[14px] p-2.5 transition-all duration-150 cursor-pointer group shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none border ${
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
          <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-black/5 dark:border-white/10 shadow-xs flex items-center justify-center bg-gradient-to-tr from-dash-accent to-dash-accent-strong text-white">
            {pu?.profile_picture ? (
              <Image
                src={mediaSrc(pu.profile_picture)}
                alt={str(pu?.name || "Avatar") ?? ""}
                width={44}
                height={44}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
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
              className={`text-[13px] font-semibold tracking-tight truncate leading-tight transition-colors ${
                        isLight ? "text-slate-900 group-hover:text-dash-accent-strong" : "text-white group-hover:text-dash-accent-strong"
                      }`}
            >
              {nodeOf(pu?.name || "Customer Hub")}
            </h2>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate leading-tight mt-0.5">{nodeOf(rec(pu?.elite)?.status_name || "TEKZO Account")}</p>
            <p className="text-[10px] text-dash-accent-strong font-medium truncate leading-tight mt-0.5">{nodeOf(pu?.email || pu?.phone || "Account, Security & Orders")}</p>
          </div>

          {/* Right Chevron */}
          <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-slate-500 dark:group-hover:text-slate-400 stroke-[2] transition-colors shrink-0" />
        </div>
      </Link>
    </div>
  );
}
