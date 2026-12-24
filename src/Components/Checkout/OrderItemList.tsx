import { Loader2 } from "lucide-react";
import { keyFrom, nodeOf } from "@/lib/render";
import OrderProductRow from "@/Components/Checkout/OrderProductRow";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import type { useCheckout } from "@/hooks/Checkout/useCheckout";
import { formatNumber } from "@/lib/formatNumber";

interface OrderItemListProps {
  checkout: ReturnType<typeof useCheckout>;
}

export default function OrderItemList({ checkout }: OrderItemListProps) {
  const {
    loading, cartItems, deletingId, handleDeleteItem, isDeleting, handleChangeQty,
  } = checkout;

  return (
    <div className="space-y-4 mt-4">
      {loading ? (
        <div className="py-10 flex justify-center">
          <Loader2 className="animate-spin text-secondary" />
        </div>
      ) : cartItems.length === 0 ? (
        <div className="py-10 text-center text-sm text-gray-500">No items in order.</div>
      ) : (
        cartItems.map((item) => {
          const isBeingDeleted = String(deletingId) === String(item.variantId);

          if (isBeingDeleted) return null;

          const itemCareAmount = Number(item.tekzoCareAmount ?? item.tekzo_care_amount ?? 0);

          return (
            <div key={keyFrom(item.variantId)}>
              {/* Product row */}
              <OrderProductRow
                item={item}
                handleDeleteItem={handleDeleteItem}
                isDeleting={isDeleting}
                handleChangeQty={handleChangeQty}
              />

              {/* Gift for this item */}
              {nodeOf(item.giftId && item.giftProductName && (
                <div className="flex gap-4 pb-4 border-b border-gray-50 relative">
                  <Image src={mediaSrc(item.giftProductImage || "/placeholder.jpg")} alt="gift" width={55} height={55} className="rounded-lg object-cover border border-gray-50" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-800 line-clamp-1">{nodeOf(item.giftProductName)}</h4>
                    <p className="text-[10px] text-white bg-secondary inline-block px-2 py-0.5 rounded-full font-medium uppercase mt-0.5">GIFT</p>
                    <div className="flex items-center mt-0.5">
                      <span className="ml-auto text-xs font-bold text-gray-900">FREE</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Care for this item */}
              {nodeOf(item.tekzoCareId && itemCareAmount > 0 && (
                <div className="flex gap-4 pb-4 border-b border-gray-50 relative">
                  <div className="flex justify-center items-center shrink-0 w-[55px] h-[55px]">
                    <Image src="/product-details/tekzo-care.svg" alt="Tekzo Care" width={55} height={55} className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-800 line-clamp-2">{nodeOf(item.tekzoCarePlanName || "Tekzo Care")}</h4>
                    <div className="flex items-center mt-0.5">
                      <span className="ml-auto text-xs font-bold text-gray-900">৳{formatNumber(itemCareAmount)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })
      )}
    </div>
  );
}
