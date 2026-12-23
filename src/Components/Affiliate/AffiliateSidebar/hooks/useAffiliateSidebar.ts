import { useAffiliateSidebarState } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebarState";
import { useAffiliateSidebarEffects } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebarEffects";
import { useAffiliateSidebarMenuGroups } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebarMenuGroups";
import { useAffiliateSidebarLinkClick } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebarLinkClick";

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
