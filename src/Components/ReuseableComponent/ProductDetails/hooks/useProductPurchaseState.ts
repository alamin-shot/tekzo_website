import { useState, useRef } from "react";
import { rec, itemOpt } from "@/lib/json";
import type { CareSelection } from "@/types/props/product";
import { useRouter } from "next/navigation";
import { useCompareActions } from "@/context/CompareContext";
import type { JsonRecord } from "@/types/json";

interface UseProductPurchaseStateParams {
  pd: JsonRecord | undefined;
}

export function useProductPurchaseState({ pd }: UseProductPurchaseStateParams) {
  const [selectedGiftId, setSelectedGiftId] = useState<unknown>(() => rec(itemOpt(pd?.gift_products, 0))?.gift_id || "");
  const variantContainerDesktopRef = useRef<HTMLDivElement>(null);
  const variantContainerRef = useRef<HTMLDivElement>(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedTekzoCare, setSelectedTekzoCare] = useState<CareSelection>(null);
  const [compareAdded, setCompareAdded] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const [wishlistAdding, setWishlistAdding] = useState(false);
  const [wishlistAdded, setWishlistAdded] = useState(false);
  const router = useRouter();
  const { addToCompare } = useCompareActions();
  const [activePillTab, setActivePillTab] = useState("specifications");

  return {
    quantity, setQuantity, variantContainerDesktopRef, variantContainerRef, selectedGiftId,
    setSelectedGiftId, selectedTekzoCare, buyingNow, setBuyingNow, router, addingToCart,
    isAdded, setAddingToCart, setIsAdded, addToCompare, setCompareAdded, wishlistAdding,
    wishlistAdded, setWishlistAdding, setWishlistAdded, compareAdded, setSelectedTekzoCare,
    activePillTab, setActivePillTab,
  };
}
