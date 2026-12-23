import { fieldsOf, rec } from "@/lib/json";
import VerifiedPurchaseItem from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductReview/VerifiedPurchaseItem";
import { idKey } from "@/lib/render";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { useProductReview } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductReview/hooks/useProductReview";

interface VerifiedPurchaseItemPanelProps {
  productReview: ReturnType<typeof useProductReview>;
}

export default function VerifiedPurchaseItemPanel({ productReview }: VerifiedPurchaseItemPanelProps) {
  const { paginated, formatDate, totalPages, setPage, page } = productReview;

  return (
    <>
      <div className="space-y-8">
        {paginated.map((entry, index) => {
          // `review.x` — the key read already threw for a null review
          const review = fieldsOf(entry);
          const customer = rec(review.customer);
          return (
          <VerifiedPurchaseItem
            key={idKey(entry)}
            index={index}
            customer={customer}
            review={review}
            formatDate={formatDate}
          />
          );
        })}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-12">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-10 h-10 rounded-xl bg-gray-50 text-gray-600 border border-gray-100 hover:bg-gray-100 transition-all flex items-center justify-center disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(
            (p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-10 h-10 rounded-xl font-bold transition-all ${
                        page === p
                          ? "bg-primary text-white shadow-lg shadow-orange-200"
                          : "bg-gray-50 text-gray-600 border border-gray-100 hover:bg-gray-100"
                      }`}
              >
                {p}
              </button>
            ),
          )}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-10 h-10 rounded-xl bg-gray-50 text-gray-600 border border-gray-100 hover:bg-gray-100 transition-all flex items-center justify-center disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </>
  );
}
