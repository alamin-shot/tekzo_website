import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import type { NavIconItem } from "@/types/nav";
import React from "react";

interface MarketplaceOptionsListProps {
  marketplaceOptions: NavIconItem[];
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function MarketplaceOptionsList({ marketplaceOptions, setIsSidebarOpen }: MarketplaceOptionsListProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-1">
      {marketplaceOptions.map((item, index) => {
        const IconComponent = item.icon;
        return (
          <PreFetchLink
            prefetch={false}
            key={index}
            href={item.link}
            onClick={() => setIsSidebarOpen(false)}
            className="flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-gray-100 transition-colors p-3 rounded-2xl"
          >
            {/* Icon Container */}
            <div className="w-16 h-14 flex items-center justify-center text-slate-700 group-hover:text-[#ee8045] transition-colors duration-300">
              <IconComponent className="w-11 h-11" strokeWidth={1.5} />
            </div>

            {/* Label */}
            <p className="text-center capitalize font-light text-sm px-2 leading-tight">{item.name}</p>
          </PreFetchLink>
        );
      })}
    </div>
  );
}
