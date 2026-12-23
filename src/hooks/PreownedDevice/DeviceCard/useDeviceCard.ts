import { useDeviceCardState } from "@/hooks/PreownedDevice/DeviceCard/useDeviceCardState";
import { useDeviceCardSaveToLocalCart } from "@/hooks/PreownedDevice/DeviceCard/useDeviceCardSaveToLocalCart";
import { useDeviceCardBuyNow } from "@/hooks/PreownedDevice/DeviceCard/useDeviceCardBuyNow";

interface UseDeviceCardParams {
  listing: unknown;
  from: string | undefined;
}

export function useDeviceCard({ listing, from }: UseDeviceCardParams) {
  const {
    lst, buyingNow, setBuyingNow, router, imageLoaded, imageRef, setImageLoaded, isStock,
    isSidebarOpen, setIsSidebarOpen,
  } = useDeviceCardState({ listing, from });

  const { saveToLocalCart, qualityLevel, finalPrice, hasDiscount, regularPrice } = useDeviceCardSaveToLocalCart({ listing, lst });

  const { handleBuyNow } = useDeviceCardBuyNow({ buyingNow, setBuyingNow, lst, saveToLocalCart, router });

  return {
    lst, imageLoaded, imageRef, setImageLoaded, qualityLevel, finalPrice, hasDiscount,
    regularPrice, isStock, handleBuyNow, buyingNow, isSidebarOpen, setIsSidebarOpen,
  };
}
