import { mapList, fieldsOf } from "@/lib/json";
import { str } from "@/Components/OrderTracking/orderTracking.helpers";
import { nodeOf } from "@/lib/render";
import type { useOrderTracking } from "@/Components/OrderTracking/hooks/useOrderTracking";

type OrderItemsSectionProps = Pick<ReturnType<typeof useOrderTracking>, "od">;

export default function OrderItemsSection({ od }: OrderItemsSectionProps) {
  return (
    <div className="mt-6 border-t border-gray-50 pt-5">
      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
        Items
      </p>
      <div className="space-y-3">
        {mapList(od?.items, (item, i) => {
          const it = fieldsOf(item);
          const itemName =
            str(it.name) || str(it.product_name) || "Product";
          const itemPrice =
            str(it.price) ||
            str(it.unit_price) ||
            str(it.subtotal);
          const itemImage =
            typeof it.image === "string" ? it.image : null;
          const colorName = str(it.color);
          const sizeName = str(it.size);
          const variantLabel = [colorName, sizeName]
            .filter(Boolean)
            .join(" · ");

          return (
            <div
              key={i}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-3">
                {itemImage && (
                  // eslint-disable-next-line @next/next/no-img-element -- 40px order thumbnail from any storage host; next/image only allows hosts in remotePatterns
                  <img
                    src={itemImage}
                    alt={String(itemName)}
                    className="w-10 h-10 rounded-lg object-cover border border-gray-100"
                  />
                )}
                <div>
                  <p className="font-medium text-gray-800">
                    {nodeOf(itemName)}
                  </p>
                  {variantLabel && (
                    <p className="text-xs text-gray-400">
                      {variantLabel}
                    </p>
                  )}
                  {nodeOf(it.quantity && (
                    <p className="text-xs text-gray-400">
                      Qty: {nodeOf(it.quantity)}
                    </p>
                  ))}
                </div>
              </div>
              {nodeOf(itemPrice && (
                <p className="font-semibold text-gray-700">
                  ৳{nodeOf(itemPrice)}
                </p>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
