import { mapOpt, lowerOpt, rec } from "@/lib/json";
import { keyOf } from "@/Components/Navbar/NavItemsData/SidebarItems/sidebarItems.helpers";
import Items from "@/Components/Navbar/ReuseableDesign/Items";
import AllPage from "@/Components/Navbar/NavFunction/AllPage";
import React from "react";

interface CategoriesListProps {
  categories: unknown;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CategoriesList({ categories, setIsSidebarOpen }: CategoriesListProps) {
  return (
    <div className="">
      <div className="grid grid-cols-3 gap-y-6 max-h-[300px] overflow-y-auto custom-scrollbar px-2">
        {mapOpt(categories, (item) => (
          <div key={keyOf(item)} className="flex-center z-1000">
            <Items link={`/categories/${lowerOpt(rec(item)?.slug)}`} image={rec(item)?.logo} name={rec(item)?.name} setIsSidebarOpen={setIsSidebarOpen}></Items>
          </div>
        ))}
      </div>
      <div className="mt-2">
        <AllPage link={"/categories"} title={"All Categories"} setIsSidebarOpen={setIsSidebarOpen}></AllPage>
      </div>
    </div>
  );
}
