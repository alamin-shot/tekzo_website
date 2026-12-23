import Link from "next/link";
import { ChevronRight, type LucideProps } from "lucide-react";
import React from "react";
import type { useAffiliateSidebar } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebar";

type AffiliateSidebarItemProps = Pick<
  ReturnType<typeof useAffiliateSidebar>,
  | "handleLinkClick" | "isLight"
> & {
  item: { id: string; name: string; href: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; gradient: string; shadow: string; badge?: undefined; } | { id: string; name: string; href: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; badge: number; gradient: string; shadow: string; };
  isActive: boolean;
  ItemIcon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;
};

export default function AffiliateSidebarItem({ item, handleLinkClick, isActive, isLight, ItemIcon }: AffiliateSidebarItemProps) {
  return (
    <Link
      href={item.href}
      onClick={(e) => handleLinkClick(e, item.href)}
      data-active={isActive} className={`aff-nav-item dash-nav-item relative flex items-center justify-between px-2.5 py-2 rounded-xl transition-all duration-150 cursor-pointer group ${
                          isActive
                            ? isLight
                              ? "bg-sky-50 text-sky-950 font-bold border border-sky-200 shadow-xs"
                              : "bg-white/[0.08] text-white font-bold border border-white/10 shadow-xs"
                            : isLight
                              ? "text-slate-600 hover:text-slate-900 font-medium hover:bg-slate-100/80 border border-transparent hover:border-slate-200/70"
                              : "text-slate-400 hover:text-white font-medium hover:bg-white/[0.04] border border-transparent hover:border-white/10"
                        }`}
    >
      {/* Active Left Indicator Bar */}
      {isActive && (
        <div
          className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 rounded-r-full ${
                              isLight ? "bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                            }`}
        />
      )}

      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className={`w-7 h-7 rounded-[8px] bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${item.shadow} ${
                              isActive ? "scale-105" : "group-hover:scale-105"
                            }`}
        >
          <ItemIcon className="w-4 h-4 text-white drop-shadow-xs" />
        </div>

        <span
          className={`text-xs truncate transition-colors ${
                              isActive
                                ? isLight
                                  ? "font-bold text-sky-950"
                                  : "font-bold text-white"
                                : isLight
                                  ? "font-medium text-slate-700 group-hover:text-slate-950"
                                  : "font-medium text-slate-300 group-hover:text-white"
                            }`}
        >
          {item.name}
        </span>
      </div>

      {item.badge !== undefined ? (
        <span
          className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold transition-all ${
                              isActive
                                ? isLight
                                  ? "bg-sky-100 text-sky-700 border border-sky-300/80"
                                  : "bg-sky-500/20 text-sky-400 border border-sky-500/30"
                                : isLight
                                  ? "bg-slate-100 text-slate-600 border border-slate-200 group-hover:text-slate-900 group-hover:bg-slate-200/80"
                                  : "bg-white/[0.06] text-slate-400 border border-white/10 group-hover:text-white group-hover:bg-white/10"
                            }`}
        >
          {item.badge}
        </span>
      ) : (
        <ChevronRight
          className={`w-3.5 h-3.5 transition-transform duration-150 flex-shrink-0 ${
                              isActive
                                ? isLight
                                  ? "text-sky-600 translate-x-0.5 opacity-90"
                                  : "text-sky-400 translate-x-0.5 opacity-90"
                                : isLight
                                  ? "text-slate-400 opacity-40 group-hover:opacity-100 group-hover:text-slate-700 group-hover:translate-x-0.5"
                                  : "text-slate-500 opacity-30 group-hover:opacity-80 group-hover:text-slate-300 group-hover:translate-x-0.5"
                            }`}
        />
      )}
    </Link>
  );
}
