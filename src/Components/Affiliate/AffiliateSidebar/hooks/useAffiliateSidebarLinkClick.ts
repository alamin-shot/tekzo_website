import type { MouseEvent } from "react";
import type { useAffiliateSidebarState } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebarState";

interface UseAffiliateSidebarLinkClickParams {
  affiliateSidebarState: ReturnType<typeof useAffiliateSidebarState>;
  onClose: (() => void) | undefined;
}

export function useAffiliateSidebarLinkClick({ affiliateSidebarState, onClose }: UseAffiliateSidebarLinkClickParams) {
  const { cleanPath, setShowDangerModal, navigateTo, isAuthenticated, logout, setIsAuthenticated } = affiliateSidebarState;

  const handleLinkClick = (e: MouseEvent<HTMLElement>, href: string) => {
    if (href === "/affiliate-program/danger-zone") {
      e.preventDefault();
      // If already in the danger zone, no need to give popup
      if (cleanPath === "/affiliate-program/danger-zone") {
        return;
      }
      setShowDangerModal(true);
      return;
    }
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      navigateTo(href);
      if (onClose) onClose();
    }
  };

  const handleAuthToggle = () => {
    if (isAuthenticated) {
      logout();
      navigateTo("/affiliate-program/login");
    } else {
      setIsAuthenticated(true);
      navigateTo("/affiliate-program");
    }
    if (onClose) onClose();
  };

  return { handleLinkClick, handleAuthToggle };
}
