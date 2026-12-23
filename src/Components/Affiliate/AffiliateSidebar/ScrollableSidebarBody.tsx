import AffiliateSidebarSection from "@/Components/Affiliate/AffiliateSidebar/AffiliateSidebarSection";
import AffiliateSidebarItem from "@/Components/Affiliate/AffiliateSidebar/AffiliateSidebarItem";
import type { useAffiliateSidebar } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebar";

interface ScrollableSidebarBodyProps {
  affiliateSidebar: ReturnType<typeof useAffiliateSidebar>;
}

export default function ScrollableSidebarBody({ affiliateSidebar }: ScrollableSidebarBodyProps) {
  const {
    isLight, isSidebarCollapsed, navRef, pillRef, menuGroups, cleanPath, handleLinkClick,
  } = affiliateSidebar;

  return (
    <div
      className={`flex-1 flex flex-col justify-between overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
          isLight ? "bg-white" : "bg-[#0c1424]"
        } ${isSidebarCollapsed ? "px-2 py-2.5" : "p-3.5"}`}
    >
      {/* 2. NAVIGATION: EQUALLY GAPPED ICONS IN MINI SIDEBAR, GROUPED IN EXPANDED */}
      {isSidebarCollapsed ? (
        <AffiliateSidebarSection affiliateSidebar={affiliateSidebar} />
      ) : (
        <nav ref={navRef} className="relative space-y-3 pt-0.5">
          <span ref={pillRef} aria-hidden className="dash-nav-pill" />
          {menuGroups.map((group, groupIdx) => (
            <div key={groupIdx} className="aff-nav-group space-y-0.5">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 block mb-1 ${isLight ? "text-slate-400" : "text-slate-500"}`}>{group.title}</span>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const ItemIcon = item.icon;
                  const isExact = cleanPath === item.href;
                  const isSub = item.href !== "/affiliate-program" && cleanPath.startsWith(item.href);
                  const isActive = isExact || isSub;

                  return (
                    <AffiliateSidebarItem
                      key={item.id}
                      item={item}
                      handleLinkClick={handleLinkClick}
                      isActive={isActive}
                      isLight={isLight}
                      ItemIcon={ItemIcon}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      )}
    </div>
  );
}
