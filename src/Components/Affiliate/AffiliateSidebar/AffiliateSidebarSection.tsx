import Link from "next/link";
import type { useAffiliateSidebar } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebar";

interface AffiliateSidebarSectionProps {
  affiliateSidebar: ReturnType<typeof useAffiliateSidebar>;
}

export default function AffiliateSidebarSection({ affiliateSidebar }: AffiliateSidebarSectionProps) {
  const {
    navRef, pillRef, menuGroups, cleanPath, handleLinkClick, isLight,
  } = affiliateSidebar;

  return (
    <nav ref={navRef} className="relative flex flex-col gap-2 pt-0.5">
      <span ref={pillRef} aria-hidden className="dash-nav-pill" />
      {menuGroups
        .flatMap((group) => group.items)
        .map((item) => {
          const ItemIcon = item.icon;
          const isExact = cleanPath === item.href;
          const isSub = item.href !== "/affiliate-program" && cleanPath.startsWith(item.href);
          const isActive = isExact || isSub;
          const hasBadge = item.badge !== undefined && item.badge !== null && item.badge > 0;

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              title={hasBadge ? `${item.name} (${item.badge})` : item.name}
              data-active={isActive} className={`aff-nav-item dash-nav-item relative flex items-center justify-center w-full h-10 rounded-xl transition-all duration-150 cursor-pointer group ${
                      isActive
                        ? isLight
                          ? "bg-sky-50 text-sky-950 border border-sky-200 shadow-xs"
                          : "bg-white/[0.08] text-white border border-white/10 shadow-xs"
                        : isLight
                          ? "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent hover:border-slate-200/70"
                          : "text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent hover:border-white/10"
                    }`}
            >
              {/* Active Left Indicator Bar */}
              {isActive && (
                <div
                  className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full ${
                          isLight ? "bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                        }`}
                />
              )}

              {/* Squircle Icon with Relative Wrapper for Icon Badge */}
              <div className="relative flex items-center justify-center">
                <div
                  className={`w-7 h-7 rounded-[8px] bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${item.shadow} ${
                          isActive ? "scale-105" : "group-hover:scale-105"
                        }`}
                >
                  <ItemIcon className="w-4 h-4 text-white drop-shadow-xs" />
                </div>

                {/* Section notification/badge as icon badge: normal font weight & natural text width */}
                {hasBadge && (
                  <span
                    className={`absolute -top-1.5 -right-2 px-1.5 py-0.5 min-w-[18px] h-[18px] rounded-full bg-sky-500 text-white text-[10px] font-normal leading-none flex items-center justify-center shadow-md pointer-events-none whitespace-nowrap ring-2 ${
                            isLight ? "ring-white" : "ring-[#0c1424]"
                          }`}
                  >
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
    </nav>
  );
}
