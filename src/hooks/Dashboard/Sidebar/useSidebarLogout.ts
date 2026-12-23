import type { MouseEvent as ReactMouseEvent } from "react";
import type { useSidebarState } from "@/hooks/Dashboard/Sidebar/useSidebarState";
import { logoutCustomer } from "@/services/customer/session.service";

interface UseSidebarLogoutParams {
  sidebarState: ReturnType<typeof useSidebarState>;
  onClose: (() => void) | undefined;
}

export function useSidebarLogout({ sidebarState, onClose }: UseSidebarLogoutParams) {
  const { loggingOut, setLoggingOut, router, isSidebarCollapsed, setHoveredTooltip } = sidebarState;

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logoutCustomer();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      if (onClose) onClose();
      router.push("/login");
    }
  };

  // WhatsApp-style popup triggers for collapsed sidebar
  const handleTooltipEnter = (name: unknown, e: ReactMouseEvent<HTMLElement>) => {
    if (!isSidebarCollapsed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredTooltip({
      name,
      top: rect.top + rect.height / 2,
      left: rect.right + 10,
    });
  };

  const handleTooltipLeave = () => {
    setHoveredTooltip(null);
  };

  return { handleTooltipEnter, handleTooltipLeave, handleLogout };
}
