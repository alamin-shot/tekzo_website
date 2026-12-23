import { useDeviceSidebarState } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebarState";
import { useDeviceSidebarSaveToLocalCart } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebarSaveToLocalCart";
import { useDeviceSidebarAddToCart } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebarAddToCart";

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
