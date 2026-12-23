import { useSidebarFunctionState } from "@/hooks/Navbar/NavFunction/SidebarFunction/useSidebarFunctionState";
import { useSidebarFunctionEffects } from "@/hooks/Navbar/NavFunction/SidebarFunction/useSidebarFunctionEffects";
import { useSidebarFunctionSidebarContent } from "@/hooks/Navbar/NavFunction/SidebarFunction/useSidebarFunctionSidebarContent";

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
