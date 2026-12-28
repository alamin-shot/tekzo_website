import type { JsonRecord } from "@/types/json";
import { ROW_HEIGHT } from "@/data/ReuseableComponent/CardMain/cardMain.data";
import { formatNumber } from "@/lib/formatNumber";
import { isUpcomingFlag } from "@/helpers/stock";
import { nodeOf } from "@/lib/render";

/**
 * A light stand-in with the size of CardMain, so nothing moves when the full card
 * takes its place. Name, price and link are real, for search engines. Keep its
 * sizes in step with CardMain (tests/e2e/categories.spec.ts compares them).
 */
export default function CategoryCardOutline({ product }: { product: JsonRecord }) {
  const price = Math.trunc(Number(product.final_price) || 0);
  const upcoming = isUpcomingFlag(product.is_upcoming);
  const preOrder = isUpcomingFlag(product.is_prebook) && Number(product.booking_amount) > 0;
  const hasDiscountBadge = Boolean(product.discount_label) && !upcoming && !preOrder;
  const strip = upcoming || product.coupon;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl xl:rounded-3xl bg-[#F4F5F6] border border-gray-200/80">
      <div className="aspect-square bg-white" />
      {strip ? <div className="px-2 pt-2 text-[10px] lg:px-4 lg:pt-3 lg:text-xs xl:text-sm"><span className={`block px-2 text-[8px] lg:text-xs ${upcoming ? "py-px" : "py-0.5 lg:py-1"}`}>&nbsp;</span></div> : null}
      {/* Not a tab stop: it is replaced as it comes near, which would lose the focus. */}
      <a href={`/product/${String(product.slug)}`} tabIndex={-1} className={`flex flex-1 flex-col px-2 lg:px-4 ${strip ? "pt-1.5 lg:pt-2" : "pt-2.5 lg:pt-4"}`}>
        <h3 className="mb-1.5 line-clamp-2 text-xs font-medium text-gray-800 lg:mb-3 lg:text-base xl:text-lg">{nodeOf(product.name)}</h3>
        {/* The discount badge makes the price row a little higher on tablets. */}
        <span className={`mt-auto ${hasDiscountBadge ? "md:min-h-6" : ""} ${price > 0 ? "text-sm font-bold text-gray-900 lg:text-xl 2xl:text-2xl" : "text-xs font-semibold text-gray-500 lg:text-base"}`}>{price > 0 ? `৳ ${formatNumber(price)}` : "Price coming soon"}</span>
      </a>
      <div className={`${ROW_HEIGHT} mb-2 mt-2 lg:mb-4 lg:mt-3.5 xl:mt-4`} />
    </div>
  );
}
