import { ChevronRight, type LucideProps } from "lucide-react";
import type { useAffiliateMobileDrawer } from "@/Components/Affiliate/AffiliateMobileDrawer/hooks/useAffiliateMobileDrawer";
import React from "react";

type AffiliateMobileDrawerItemProps = Pick<ReturnType<typeof useAffiliateMobileDrawer>, "isLight"> & {
  section: { group: string; items: ({ name: string; href: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; gradient: string; shadow: string; badge?: undefined; } | { name: string; href: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; badge: number; gradient: string; shadow: string; })[]; };
  cleanPath: string;
  handleNav: (href: string) => void;
};

export default function AffiliateMobileDrawerItem({ isLight, section, cleanPath, handleNav }: AffiliateMobileDrawerItemProps) {
  return (
    <div className="space-y-1.5">
      <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 block ${
                isLight ? "text-slate-500" : "text-dash-text-muted"
              }`}>
        {section.group}
      </span>
      <div className={`rounded-2xl border overflow-hidden divide-y shadow-xs ${
                isLight
                  ? "bg-white border-slate-200 divide-slate-100"
                  : "bg-dash-card border-dash-border divide-dash-border-subtle"
              }`}>
        {section.items.map((item, itemIdx) => {
          const ItemIcon = item.icon;
          const isActive = cleanPath === item.href || (item.href !== "/affiliate-program" && cleanPath.startsWith(item.href));

          return (
            <button
              key={itemIdx}
              type="button"
              onClick={() => handleNav(item.href)}
              className={`w-full flex items-center justify-between p-3 text-left transition-all cursor-pointer ${
                        isActive
                          ? isLight ? "bg-sky-50/80 text-sky-700" : "bg-sky-500/10 text-sky-400"
                          : isLight ? "hover:bg-slate-50 text-slate-800" : "hover:bg-dash-card-hover text-dash-text-primary"
                      }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center shadow-xs flex-shrink-0`}>
                  <ItemIcon className="w-4 h-4" />
                </div>
                <span className={`text-xs font-semibold ${
                          isActive
                            ? isLight ? "text-sky-700 font-bold" : "text-sky-400 font-bold"
                            : isLight ? "text-slate-800" : ""
                        }`}>
                  {item.name}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {item.badge !== undefined && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            isLight
                              ? "bg-sky-50 text-sky-700 border-sky-200"
                              : "bg-sky-500/20 text-sky-400 border-sky-500/30"
                          }`}>
                    {item.badge}
                  </span>
                )}
                <ChevronRight className={`w-3.5 h-3.5 ${
                          isLight ? "text-slate-400" : "text-dash-text-muted opacity-50"
                        }`} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
