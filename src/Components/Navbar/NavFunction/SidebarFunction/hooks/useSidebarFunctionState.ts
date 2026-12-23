import { useState } from "react";
import { useIsClient } from "@/hooks/useIsClient";
import { lengthOpt } from "@/Components/Navbar/NavFunction/SidebarFunction/sidebarFunction.helpers";

export function useSidebarFunctionState() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [renderContent, setRenderContent] = useState(false);
  const mounted = useIsClient();
  const [fetchedCategories, setFetchedCategories] = useState<unknown>([]);
  const [fetchedBrands, setFetchedBrands] = useState<unknown>([]);

  const fetchedCategoriesLength = lengthOpt(fetchedCategories);
  const fetchedBrandsLength = lengthOpt(fetchedBrands);

  return {
    isSidebarOpen, fetchedCategoriesLength, setFetchedCategories, fetchedBrandsLength,
    setFetchedBrands, fetchedCategories, fetchedBrands, renderContent, setRenderContent,
    setIsSidebarOpen, mounted,
  };
}
