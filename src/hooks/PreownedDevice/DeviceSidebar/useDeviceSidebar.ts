import { useDeviceSidebarState } from "@/hooks/PreownedDevice/DeviceSidebar/useDeviceSidebarState";
import { useDeviceSidebarSaveToLocalCart } from "@/hooks/PreownedDevice/DeviceSidebar/useDeviceSidebarSaveToLocalCart";
import { useDeviceSidebarAddToCart } from "@/hooks/PreownedDevice/DeviceSidebar/useDeviceSidebarAddToCart";

interface UseDeviceSidebarParams {
  listing: unknown;
  isOpen: boolean;
  onClose: () => void;
}

export function useDeviceSidebar({ listing, isOpen, onClose }: UseDeviceSidebarParams) {
  const deviceSidebarState = useDeviceSidebarState({ listing });
  const {
    buyingNow, lst, addingToCart, isAdded, setIsWishlisted, isWishlisted, sidebarRef,
    setSelectedImageIndex, setIsImageModalOpen, isImageModalOpen, selectedImageIndex,
  } = deviceSidebarState;

  const { saveToLocalCart } = useDeviceSidebarSaveToLocalCart({ isOpen, onClose, listing });

  const { handleBuyNow, handleAddToCart } = useDeviceSidebarAddToCart({ deviceSidebarState, listing, saveToLocalCart });

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted);
  };

  return {
    lst, sidebarRef, setSelectedImageIndex, setIsImageModalOpen, handleWishlistToggle,
    isWishlisted, handleBuyNow, buyingNow, handleAddToCart, addingToCart, isAdded,
    isImageModalOpen, selectedImageIndex,
  };
}
