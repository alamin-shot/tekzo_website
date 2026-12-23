import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCompareActions } from "@/context/CompareContext";
import { rec } from "@/lib/json";

interface UseCardMainStateParams {
  product: unknown;
  productData: unknown;
}

export function useCardMainState({ product, productData }: UseCardMainStateParams) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasOpenedCart, setHasOpenedCart] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isComparing, setIsComparing] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const router = useRouter();
  const { addToCompare } = useCompareActions();
  const p = rec(product);
  const pd = rec(productData);

  return {
    isComparing, setIsComparing, addToCompare, router, setIsModalOpen, isModalOpen,
    hasOpenedCart, setHasOpenedCart, imageRef, setImageLoaded, p, pd, imageLoaded,
  };
}
