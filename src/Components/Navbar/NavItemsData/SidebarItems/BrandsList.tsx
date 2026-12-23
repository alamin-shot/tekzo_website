import { mapOpt, lowerOpt, rec } from "@/lib/json";
import { keyOf } from "@/helpers/Navbar/NavItemsData/SidebarItems/sidebarItems.helpers";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str } from "@/lib/render";
import AllPage from "@/Components/Navbar/NavFunction/AllPage";
import React from "react";

interface BrandsListProps {
  brands: unknown;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function BrandsList({ brands, setIsSidebarOpen }: BrandsListProps) {
  return (
    <div className="">
      <div className="grid grid-cols-3 gap-y-7 justify-items-center max-h-[300px] overflow-y-auto custom-scrollbar px-2">
        {mapOpt(brands, (item) => (
          <div key={keyOf(item)}>
            <PreFetchLink prefetch={false} href={`/brands/${lowerOpt(rec(item)?.slug)}` || "/"} onClick={() => setIsSidebarOpen(false)} className="inline-block flex-center ">
              <div className="w-18 h-18  rounded-2xl flex flex-col items-center justify-center gap-1.5 md:gap-3 group">
                <Image src={mediaSrc(rec(item)?.primary_logo)} alt={str(rec(item)?.name) ?? ""} width={120} height={120} className="group-hover:scale-105 transition-transform duration-200" />
              </div>
            </PreFetchLink>
          </div>
        ))}
      </div>
      <div className="mt-2">
        <AllPage link={"/brands"} title={"All Brands"} setIsSidebarOpen={setIsSidebarOpen}></AllPage>
      </div>
    </div>
  );
}
