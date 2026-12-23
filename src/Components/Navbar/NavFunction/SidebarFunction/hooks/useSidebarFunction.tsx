import { useSidebarFunctionState } from "@/Components/Navbar/NavFunction/SidebarFunction/hooks/useSidebarFunctionState";
import { useSidebarFunctionEffects } from "@/Components/Navbar/NavFunction/SidebarFunction/hooks/useSidebarFunctionEffects";
import { useSidebarFunctionSidebarContent } from "@/Components/Navbar/NavFunction/SidebarFunction/hooks/useSidebarFunctionSidebarContent";

interface UseSidebarFunctionParams {
  categories: unknown;
  brands: unknown;
  companySetting: unknown;
}

export function useSidebarFunction({ categories, brands, companySetting }: UseSidebarFunctionParams) {
  const sidebarFunctionState = useSidebarFunctionState();
  const { isSidebarOpen, renderContent, setIsSidebarOpen, mounted } = sidebarFunctionState;

  const sidebarFunctionEffects = useSidebarFunctionEffects({ sidebarFunctionState, categories, brands });
  const { toggleSidebar } = sidebarFunctionEffects;

  const { sidebarContent } = useSidebarFunctionSidebarContent({ sidebarFunctionEffects, companySetting, isSidebarOpen, renderContent, setIsSidebarOpen });

  return { toggleSidebar, mounted, sidebarContent };
}
