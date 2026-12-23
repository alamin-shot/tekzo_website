import { rec } from "@/lib/json";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

interface UseDeviceCardStateParams {
  listing: unknown;
  from: string | undefined;
}

export function useDeviceCardState({ listing, from }: UseDeviceCardStateParams) {
  const lst = rec(listing);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const router = useRouter();

  // If from homepage, treat is_stock as always true
  // Same out-of-stock rule as the listing modal (DeviceSidebar): a listing is
  // out of stock when is_stock is false or its stock is false / 0.
  const isOutOfStock = lst?.stock === false || lst?.stock === 0;
  const isStock = from === "homePage" ? true : Boolean(lst?.is_stock) && !isOutOfStock;

  return {
    lst, buyingNow, setBuyingNow, router, imageLoaded, imageRef, setImageLoaded, isStock,
    isSidebarOpen, setIsSidebarOpen,
  };
}
