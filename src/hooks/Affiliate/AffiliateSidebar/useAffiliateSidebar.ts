import { useAffiliateSidebarState } from "@/hooks/Affiliate/AffiliateSidebar/useAffiliateSidebarState";
import { useAffiliateSidebarEffects } from "@/hooks/Affiliate/AffiliateSidebar/useAffiliateSidebarEffects";
import { useAffiliateSidebarMenuGroups } from "@/hooks/Affiliate/AffiliateSidebar/useAffiliateSidebarMenuGroups";
import { useAffiliateSidebarLinkClick } from "@/hooks/Affiliate/AffiliateSidebar/useAffiliateSidebarLinkClick";

interface UseAffiliateSidebarParams {
  onClose: (() => void) | undefined;
}

export function useAffiliateSidebar({ onClose }: UseAffiliateSidebarParams) {
  const affiliateSidebarState = useAffiliateSidebarState();
  const {
    navRef, pillRef, cleanPath, isSidebarCollapsed, derivedStats, coupons,
    promotedProducts, setShowDangerModal, navigateTo, isLight, toggleSidebar, profile,
    showDangerModal, unlockDangerZone,
  } = affiliateSidebarState;
  useAffiliateSidebarEffects({ navRef, pillRef, cleanPath, isSidebarCollapsed });

  const { menuGroups } = useAffiliateSidebarMenuGroups({ derivedStats, coupons, promotedProducts });

  const { handleLinkClick, handleAuthToggle } = useAffiliateSidebarLinkClick({ affiliateSidebarState, onClose });

  return {
    isLight, isSidebarCollapsed, toggleSidebar, navRef, pillRef, menuGroups, cleanPath,
    handleLinkClick, navigateTo, profile, handleAuthToggle, showDangerModal,
    setShowDangerModal, unlockDangerZone,
  };
}
