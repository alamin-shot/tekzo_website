import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { rec, itemOpt } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { X } from "lucide-react";
import type { JsonRecord } from "../../types/json";
import type { useCheckout } from "@/hooks/Checkout/useCheckout";
import { formatNumber } from "@/lib/formatNumber";

type OrderProductRowProps = Pick<
  ReturnType<typeof useCheckout>,
  | "handleDeleteItem" | "isDeleting" | "handleChangeQty"
> & {
  item: JsonRecord;
};

export default function OrderProductRow({ item, handleDeleteItem, isDeleting, handleChangeQty }: OrderProductRowProps) {
  return (
    <div className="flex gap-4 pb-4 border-b border-gray-50 relative">
      <Image
        src={mediaSrc(rec(itemOpt(rec(item.product)?.images, 0))?.image_path || rec(item.product)?.product_image || "/placeholder.jpg")}
        alt="p"
        width={55}
        height={55}
        className="rounded-lg object-cover border border-gray-50"
      />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <h4 className="text-sm font-semibold text-gray-800 line-clamp-1">{nodeOf(rec(item.product)?.product_name)}</h4>
          <button type="button" onClick={() => handleDeleteItem(item.variantId)} disabled={isDeleting} className="text-gray-400 hover:text-red-500 disabled:opacity-50">
            <X size={16} />
          </button>
        </div>
        <p className="text-[10px] text-gray-600 font-medium uppercase mt-0.5">{nodeOf(rec(item.variant)?.attribute_value)}</p>
        <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-dark shadow-sm">
            <button
              type="button"
              onClick={() => handleChangeQty(item.variantId, -1)}
              disabled={Boolean(item.pre_owned_id) || Number(item.quantity || 1) <= 1}
              className={`px-2.5 py-1 text-sm font-medium transition-colors duration-150 select-none ${
                                          item.pre_owned_id || Number(item.quantity || 1) <= 1
                                            ? "text-gray-300 bg-gray-50/50 cursor-not-allowed"
                                            : "text-gray-500 hover:bg-gray-50 active:bg-gray-100 hover:text-gray-700"
                                        }`}
            >
              —
            </button>
            <div className="px-3 py-1 text-sm font-semibold text-gray-800 min-w-8 text-center bg-gray-50/30 select-none border-x border-gray-100 tabular-nums">
              {nodeOf(item.quantity || 1)}
            </div>
            <button
              type="button"
              onClick={() => handleChangeQty(item.variantId, 1)}
              disabled={Boolean(item.pre_owned_id) || Number(item.quantity || 1) >= 10}
              className={`px-2.5 py-1 text-sm font-medium transition-colors duration-150 select-none ${
                                          item.pre_owned_id || Number(item.quantity || 1) >= 10
                                            ? "text-gray-300 bg-gray-50/50 cursor-not-allowed"
                                            : "text-gray-500 hover:bg-gray-50 active:bg-gray-100 hover:text-gray-700"
                                        }`}
            >
              +
            </button>
          </div>
          <span className="ml-auto font-bold text-gray-900">৳{formatNumber(Number(rec(item.variant)?.final_price || 0) * Number(item.quantity))}</span>
        </div>
      </div>
    </div>
  );
}
