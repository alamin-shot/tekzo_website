import { useState, useRef, useCallback, useMemo } from "react";
import {
  getDefaultVariant,
  attrIdOf,
  filterOpt,
  isInStockVariant,
} from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/productDetails.helpers";
import {
  findIndexList,
  fieldsOf,
  rec,
  itemOpt,
  lengthStrict,
  findList,
  itemAt,
} from "@/lib/json";
import type { CareSelection } from "@/types/props/product";
import { useRouter } from "next/navigation";
import type { useProductDetailsState } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetailsState";

type UseProductDetailsEffectsParams = Pick<
  ReturnType<typeof useProductDetailsState>,
  | "pd" | "sv" | "setSelectedVariant" | "selectedVariant"
> & {
  productDetails: unknown;
};

export function useProductDetailsEffects({ productDetails, pd, sv, setSelectedVariant, selectedVariant }: UseProductDetailsEffectsParams) {
  const [activeIndex, setActiveIndex] = useState(() => {
    const defaultVariant = getDefaultVariant(productDetails);
    if (!defaultVariant || !pd?.images) return 0;
    const idx = findIndexList(fieldsOf(productDetails).images, (img) => attrIdOf(img) === rec(fieldsOf(defaultVariant).attribute)?.id);
    return idx !== -1 ? idx : 0;
  });
  // Slide 0 starts pre-marked "loaded" — it's the one rendered with
  // priority/fetchPriority below, and gating it behind the same opacity-0
  // fade as the rest meant Chrome couldn't count it as the LCP paint until
  // a JS onLoad + CSS transition round trip finished, well after the image
  // bytes actually arrived.
  const [loadedImages, setLoadedImages] = useState<Set<number>>(() => new Set([0]));
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const variantContainerRef = useRef<HTMLDivElement>(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedCare, setSelectedCare] = useState<CareSelection>(null);
  const [selectedGift, setSelectedGift] = useState<unknown>(null);
  const router = useRouter();

  // useCallback keeps these stable across renders — prevents infinite loops
  // in GiftPopup/TekzoCarePopup whose useEffects depend on these callbacks
  const handleCareSelect = useCallback((care: CareSelection) => setSelectedCare(care), []);
  const handleGiftSelect = useCallback((giftId: unknown) => setSelectedGift(giftId || null), []);

  // Stable object for care amount lookup — cares[].amounts[].variant_id matches product_variant_id
  // read off the prop in a memo so the compiler can treat the id as immutable (as `productDetails?.product_variant_id` was)
  const careVariantId = useMemo(() => rec(productDetails)?.product_variant_id, [productDetails]);
  const careVariant = useMemo(() => ({ id: careVariantId }), [careVariantId]);

  const availableVariants = filterOpt(pd?.variants, isInStockVariant) || [];

  // Choosing an image of another colour selects that colour's variant
  // (adjusted during render when activeIndex changes, not in an effect).
  const [syncedActiveIndex, setSyncedActiveIndex] = useState(activeIndex);
  if (activeIndex !== syncedActiveIndex) {
    setSyncedActiveIndex(activeIndex);
    const activeImgColorId = rec(rec(itemOpt(pd?.images, activeIndex))?.attribute)?.id;
    const colorVariants = activeImgColorId && rec(sv?.attribute)?.id !== activeImgColorId
      ? filterOpt(pd?.variants, (v) => attrIdOf(v) === activeImgColorId)
      : null;

    // `colorVariants.length` threw when variants were missing; lengthStrict keeps that
    if (colorVariants !== null && Number(lengthStrict(colorVariants)) > 0) {
      const inStock = findList(colorVariants, isInStockVariant);
      setSelectedVariant(inStock || itemAt(colorVariants, 0));
    }
  }

  // A different variant starts again from quantity 1
  const [syncedVariantId, setSyncedVariantId] = useState<unknown>(sv?.id);
  if (sv?.id !== syncedVariantId) {
    setSyncedVariantId(sv?.id);
    if (selectedVariant) setQuantity(1);
  }

  return {
    variantContainerRef, selectedGift, selectedCare, buyingNow, setBuyingNow, quantity,
    router, addingToCart, isAdded, setAddingToCart, setIsAdded, setQuantity,
    handleGiftSelect, setIsImageModalOpen, setActiveIndex, loadedImages, setLoadedImages,
    activeIndex, careVariant, handleCareSelect, isImageModalOpen,
  };
}
