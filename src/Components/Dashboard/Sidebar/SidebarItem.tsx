import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { useSidebar } from "@/Components/Dashboard/Sidebar/hooks/useSidebar";
import type { DashboardMenuGroup } from "@/types/props/dashboard";

type SidebarItemProps = Pick<
  ReturnType<typeof useSidebar>,
  | "isLight" | "cleanPath"
> & {
  group: DashboardMenuGroup;
  onClose: (() => void) | undefined;
};

export default function SidebarItem({ isLight, group, cleanPath, onClose }: SidebarItemProps) {
  return (
    <div className="dash-nav-group">
      {/* iOS Section Title */}
      <span className={`text-[10px] font-semibold uppercase tracking-[0.06em] px-2 block mb-1 leading-none ${isLight ? "text-slate-400" : "text-slate-500"}`}>{group.title}</span>

      {/* iPhone Inset Rounded Group Card */}
      <div
        className={`rounded-[14px] overflow-hidden border shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none transition-colors ${
                      isLight ? "bg-white border-slate-200/80" : "bg-[#0f182c] border-white/[0.07]"
                    }`}
      >
        {group.items.map((item, itemIdx) => {
          const ItemIcon = item.icon;
          const isActive = cleanPath === item.href;
          const isLast = itemIdx === group.items.length - 1;

          return (
            <div key={item.id} className="relative">
              <Link
                href={item.href}
                onClick={() => {
                  if (onClose) onClose();
                }}
                data-active={isActive}
                className={`dash-nav-item flex items-center justify-between min-h-[40px] px-3 py-2 transition-colors cursor-pointer group ${
                              isActive
                                ? isLight
                                  ? "bg-dash-accent/8 text-dash-accent-strong"
                                  : "bg-dash-accent/18 text-dash-accent-strong"
                                : isLight
                                  ? "text-slate-700 hover:bg-slate-50/90"
                                  : "text-slate-300 hover:bg-white/[0.03]"
                            }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Apple Squircle Icon */}
                  <div
                    className={`w-7 h-7 rounded-[7px] bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center shrink-0 transition-transform duration-150 ${
                                  item.shadow
                                } ${isActive ? "scale-105" : "group-hover:scale-105"}`}
                  >
                    <ItemIcon className="w-3.5 h-3.5 text-white" />
                  </div>

                  {/* Item Title */}
                  <span
                    className={`text-[12.5px] truncate transition-colors ${
                                  isActive
                                    ? isLight
                                      ? "font-semibold text-dash-accent-strong"
                                      : "font-semibold text-white"
                                    : isLight
                                      ? "font-normal text-slate-700 group-hover:text-slate-950"
                                      : "font-normal text-slate-300 group-hover:text-white"
                                }`}
                  >
                    {item.name}
                  </span>
                </div>

                {/* Right iOS Disclosure Indicator */}
                <ChevronRight
                  className={`w-3.5 h-3.5 stroke-[2] transition-transform duration-150 flex-shrink-0 ${
                                isActive
                                  ? isLight
                                    ? "text-dash-accent-strong translate-x-0.5"
                                    : "text-dash-accent-strong translate-x-0.5"
                                  : isLight
                                    ? "text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5"
                                    : "text-slate-600 group-hover:text-slate-400 group-hover:translate-x-0.5"
                              }`}
                />
              </Link>

              {/* Indented iOS Hairline Divider (starts after squircle icon) */}
              {!isLast && <div className={`h-[0.5px] ml-[46px] ${isLight ? "bg-slate-100" : "bg-white/[0.05]"}`} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
