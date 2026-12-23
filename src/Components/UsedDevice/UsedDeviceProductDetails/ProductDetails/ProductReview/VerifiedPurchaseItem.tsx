import { str, nodeOf } from "@/lib/render";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { firstOf, lengthOpt, mapList } from "@/lib/json";
import { StarRating } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductReview/StarRating";
import type { JsonRecord } from "@/types/json";
import type { useProductReview } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductReview/hooks/useProductReview";

type VerifiedPurchaseItemProps = Pick<ReturnType<typeof useProductReview>, "formatDate"> & {
  index: number;
  customer: JsonRecord | undefined;
  review: JsonRecord;
};

export default function VerifiedPurchaseItem({ index, customer, review, formatDate }: VerifiedPurchaseItemProps) {
  return (
    <div
      className={`${index !== 0 ? "border-t border-gray-100 pt-8" : ""}`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-4">
          {customer?.profile_picture ? (
            <Image
              src={mediaSrc(customer.profile_picture)}
              alt={str(customer.name) ?? ""}
              width={48}
              height={48}
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
              onError={(e) => {
                if (e.target instanceof HTMLImageElement) e.target.style.display = "none";
              }}
            />
          ) : (
            <div className="w-12 h-12 bg-gray-200 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-gray-500 font-bold text-lg">
              {nodeOf((customer?.name === null || customer?.name === undefined ? undefined : firstOf(customer.name)) ?? "?")}
            </div>
          )}
          <div>
            <h3 className="font-bold text-gray-900">
              {nodeOf(customer?.name ?? "Anonymous")}
            </h3>
            <StarRating rating={review.rating} size="text-sm" />
          </div>
        </div>
        <span className="text-xs font-medium text-gray-400 uppercase tracking-tighter">
          {formatDate(review.created_at)}
        </span>
      </div>

      <div className="flex items-center gap-1.5 mb-4">
        <div className="bg-green-500 rounded-full p-0.5">
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">
          Verified Purchase
        </span>
      </div>

      <p className="text-sm text-gray-600 leading-[1.8] mb-5 max-w-3xl">
        {nodeOf(review.comment)}
      </p>

      {/* Attachments */}
      {Number(lengthOpt(customer?.attachments)) > 0 && (
        <div className="flex gap-3 flex-wrap">
          {mapList(customer?.attachments, (att, i) => (
            <div
              key={i}
              className="w-24 h-24 rounded-2xl border border-gray-100 overflow-hidden"
            >
              <Image
                src={mediaSrc(att)}
                alt="review attachment"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
