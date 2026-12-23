import { useSidebarState } from "@/Components/Dashboard/Sidebar/hooks/useSidebarState";
import { useSidebarTooltip } from "@/Components/Dashboard/Sidebar/hooks/useSidebarTooltip";
import { useSidebarLogout } from "@/Components/Dashboard/Sidebar/hooks/useSidebarLogout";

interface UseSidebarParams {
  user: unknown;
  onClose: (() => void) | undefined;
}

export function useSidebar({ user, onClose }: UseSidebarParams) {
  const sidebarState = useSidebarState({ user });
  const { isSidebarCollapsed, hoveredTooltip, loggingOut, isLight, toggleSidebar, pu } = sidebarState;
  const { cleanPath, navRef, pillRef } = useSidebarTooltip({ sidebarState, user });

  const { handleTooltipEnter, handleTooltipLeave, handleLogout } = useSidebarLogout({ sidebarState, onClose });

  return {
    isLight, isSidebarCollapsed, toggleSidebar, handleTooltipEnter, handleTooltipLeave, pu,
    cleanPath, handleLogout, loggingOut, navRef, pillRef, hoveredTooltip,
  };
}
