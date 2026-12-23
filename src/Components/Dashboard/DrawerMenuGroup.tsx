import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { useDashboardMobileDrawer } from "@/Components/Dashboard/hooks/useDashboardMobileDrawer";
import type { DashboardMenuGroup } from "@/types/props/dashboard";

type DrawerMenuGroupProps = Pick<
  ReturnType<typeof useDashboardMobileDrawer>,
  | "isLight" | "cleanPath"
> & {
  group: DashboardMenuGroup;
  onClose: () => void;
};

export default function DrawerMenuGroup({ isLight, group, cleanPath, onClose }: DrawerMenuGroupProps) {
  return (
    <div
      className={`rounded-[14px] overflow-hidden border shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none transition-colors ${
                      isLight
                        ? "bg-white border-slate-200/80"
                        : "bg-[#0f182c] border-white/[0.07]"
                    }`}
    >
      {group.items.map((item, itemIdx) => {
        const ItemIcon = item.icon;
        const isActive = cleanPath === item.href;
        const isLast = itemIdx === group.items.length - 1;

        return (
          <div key={item.id || item.href} className="relative">
            <Link
              href={item.href}
              onClick={onClose}
              className={`flex items-center justify-between min-h-[44px] px-3.5 py-2.5 transition-colors cursor-pointer group ${
                              isActive
                                ? isLight
                                  ? "bg-dash-accent/8 text-dash-accent-strong"
                                  : "bg-dash-accent/18 text-dash-accent-strong"
                                : isLight
                                  ? "text-slate-700 hover:bg-slate-50/90"
                                  : "text-slate-300 hover:bg-white/[0.03]"
                            }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Apple Squircle Icon */}
                <div
                  className={`w-7 h-7 rounded-[7px] bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center shrink-0 ${item.shadow}`}
                >
                  <ItemIcon className="w-3.5 h-3.5 text-white" />
                </div>

                {/* Title */}
                <span
                  className={`text-[13px] truncate ${
                                  isActive
                                    ? isLight
                                      ? "font-semibold text-dash-accent-strong"
                                      : "font-semibold text-white"
                                    : isLight
                                      ? "font-normal text-slate-700"
                                      : "font-normal text-slate-300"
                                }`}
                >
                  {item.name}
                </span>
              </div>

              <ChevronRight
                className={`w-4 h-4 stroke-[2] shrink-0 ${
                                isActive
                                  ? isLight
                                    ? "text-dash-accent-strong"
                                    : "text-dash-accent-strong"
                                  : isLight
                                    ? "text-slate-300"
                                    : "text-slate-600"
                              }`}
              />
            </Link>

            {/* Indented Hairline Divider */}
            {!isLast && (
              <div
                className={`h-[0.5px] ml-[50px] ${
                                isLight ? "bg-slate-100" : "bg-white/[0.05]"
                              }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
