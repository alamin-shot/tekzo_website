import { nodeOf } from "@/lib/render";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { couponSaving } from "@/helpers/ReuseableComponent/ProductDetails/Coupon/coupon.helpers";
import type { useCardMain } from "@/hooks/ReuseableComponent/CardMain/useCardMain";

type BadgeSectionProps = Pick<
  ReturnType<typeof useCardMain>,
  | "brand" | "couponCond" | "p"
> & {
  shownBadge: {} | null;
  from: unknown;
  quantity: unknown;
};

export default function BadgeSection({ shownBadge, from, quantity, brand, couponCond, p }: BadgeSectionProps) {
  return (
    <div className="flex justify-between items-center gap-2 px-2 lg:px-4 pt-2 lg:pt-3 text-[10px] lg:text-xs xl:text-sm text-[#0b666b] min-w-0">
      {shownBadge ? <span className="bg-primary text-white text-[8px] lg:text-xs px-2 py-px rounded-full">{nodeOf(shownBadge)}</span> : nodeOf(shownBadge)}

      {from === "preOwned" && quantity !== undefined && (
        <div className="flex justify-between items-center w-full">
          <PreFetchLink prefetch={false} href={`/used-device?brand=${brand?.slug}`} className="capitalize hover:text-primary cursor-pointer">
            {nodeOf(brand?.name)}
          </PreFetchLink>
          {/* /pre-owneds counts available units only: 0 means sold out */}
          {Number(quantity) > 0 ? (
            <div className="">
              Quantity: <span className="font-semibold">{nodeOf(quantity)}</span>
            </div>
          ) : (
            <span className="text-[10px] lg:text-xs font-semibold text-[#E06D53] bg-[#E06D53]/10 px-2 py-0.5 rounded-full">Sold out</span>
          )}
        </div>
      )}

      {couponCond ? (
        <span className={`bg-gray-800 text-white px-2 py-0.5 lg:py-1 rounded-full ${from === "flashSale" ? "text-[6px] lg:text-xs whitespace-nowrap" : "text-[8px] lg:text-xs"}`}>
          Coupon: Get {couponSaving(p?.coupon)} OFF
        </span>
      ) : (
        nodeOf(couponCond)
      )}
    </div>
  );
}
