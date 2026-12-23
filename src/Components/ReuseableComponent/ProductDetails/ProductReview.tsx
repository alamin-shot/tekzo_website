"use client";

import {
  MessageSquareOff
} from "lucide-react";
import type { ProductReviewProps } from "@/types/props/product";
import { useProductReview } from "@/Components/ReuseableComponent/ProductDetails/ProductReview/hooks/useProductReview";
import ReviewSummaryCard from "@/Components/ReuseableComponent/ProductDetails/ProductReview/ReviewSummaryCard";
import HeaderFiltersSection from "@/Components/ReuseableComponent/ProductDetails/ProductReview/HeaderFiltersSection";
import VerifiedPurchaseItemPanel from "@/Components/ReuseableComponent/ProductDetails/ProductReview/VerifiedPurchaseItemPanel";

// Reviews are fetched server-side (product/[productDetails]/page.jsx) and
// passed in as initialData — no client-side fetch, so the API response
// never shows up in the browser's network tab.
const ProductReview = ({ initialData }: ProductReviewProps) => {
  const productReview = useProductReview({ initialData });
  const { setFilterStar, filterStar, paginated } = productReview;

  return (
    <div className="text-gray-800 rounded-[32px] bg-2 overflow-hidden">
      {/* TOP SUMMARY CARD */}
      <ReviewSummaryCard productReview={productReview} />

      {/* MAIN CONTENT */}
      <div className="overflow-hidden  p-4 lg:p-8 shadow-sm lg:border lg:border-gray-100">
        {/* Header and Filters */}
        <HeaderFiltersSection productReview={productReview} />

        {paginated.length > 0 ? (
          <VerifiedPurchaseItemPanel productReview={productReview} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <MessageSquareOff size={40} className="text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">No reviews yet</h3>
            <p className="text-gray-500 text-sm max-w-xs mt-2">
              {filterStar > 0
                ? `No ${filterStar}-star reviews found.`
                : "Be the first to share your thoughts about this product!"}
            </p>
            {filterStar > 0 && (
              <button
                onClick={() => setFilterStar(0)}
                className="mt-4 px-5 py-2 text-sm font-semibold text-primary border border-primary rounded-xl hover:bg-primary/5 transition-colors"
              >
                Clear Filter
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductReview;
