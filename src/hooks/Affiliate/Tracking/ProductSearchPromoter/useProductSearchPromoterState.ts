import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useRef } from "react";
import type { PromotedPreview } from "@/types/props/affiliate";

export function useProductSearchPromoterState() {
  const {
    tracking,
    storeProducts,
    createTrackingLink,
    addPromotedProduct,
    copyToClipboard,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Active Promoted Product generated from search
  const [promotedProduct, setPromotedProduct] = useState<PromotedPreview | null>(null);
  const [copiedDirectUrl, setCopiedDirectUrl] = useState(false);
  const [copiedShortUrl, setCopiedShortUrl] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  return {
    containerRef, setIsOpen, query, storeProducts, tracking, setPromotedProduct,
    addPromotedProduct, promotedProduct, copyToClipboard, setCopiedDirectUrl,
    setCopiedShortUrl, isLight, setQuery, isOpen, copiedDirectUrl, copiedShortUrl,
  };
}
