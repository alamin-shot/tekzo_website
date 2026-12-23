import { rec } from "@/lib/json";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

interface UseDeviceSidebarStateParams {
  listing: unknown;
}

export function useDeviceSidebarState({ listing }: UseDeviceSidebarStateParams) {
  // `listing?.x` reads; non-optional `listing.x` reads use fieldsOf (throws for null, as before)
  const lst = rec(listing);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const quantity = 1;

  return {
    buyingNow, setBuyingNow, lst, quantity, router, addingToCart, isAdded, setAddingToCart,
    setIsAdded, setIsWishlisted, isWishlisted, sidebarRef, setSelectedImageIndex,
    setIsImageModalOpen, isImageModalOpen, selectedImageIndex,
  };
}
