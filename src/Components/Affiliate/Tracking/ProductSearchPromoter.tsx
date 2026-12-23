"use client";

import type { ProductSearchPromoterProps } from "@/types/props/affiliate";
import { useProductSearchPromoter } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoter";
import PromotedProductLinkSection from "@/Components/Affiliate/Tracking/ProductSearchPromoter/PromotedProductLinkSection";
import SearchInputBoxSection from "@/Components/Affiliate/Tracking/ProductSearchPromoter/SearchInputBoxSection";

export default function ProductSearchPromoter({
  onProductAdded = null,
  compact = false,
  showResultCard = true,
  placeholder = "Search by product name, model, or brand (e.g. Sony, Keychron, Anker)...",
}: ProductSearchPromoterProps = {}) {
  const productSearchPromoter = useProductSearchPromoter({ onProductAdded });
  const { containerRef, promotedProduct } = productSearchPromoter;

  return (
    <div ref={containerRef} className="space-y-4">
      {/* Search Input Box */}
      <SearchInputBoxSection productSearchPromoter={productSearchPromoter} />

      {/* Promoted Product Link Result Card (Appears after clicking Add) */}
      {showResultCard && promotedProduct && (
        <PromotedProductLinkSection
          productSearchPromoter={productSearchPromoter}
          promotedProduct={promotedProduct}
        />
      )}
    </div>
  );
}
