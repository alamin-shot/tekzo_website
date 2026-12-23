import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import {
  PILL_OUTER,
  PILL_INNER,
  GRADIENT_TEXT,
  PILL_ARROW,
  ROW_HEIGHT,
} from "@/Components/ReuseableComponent/CardMain/cardMain.data";
import { MdArrowForwardIos } from "react-icons/md";
import { nodeOf } from "@/lib/render";
import { ShoppingBag } from "lucide-react";
import type { useCardMain } from "@/Components/ReuseableComponent/CardMain/hooks/useCardMain";

interface ButtonRowProps {
  cardMain: ReturnType<typeof useCardMain>;
  from: unknown;
  isStock: unknown;
  link: unknown;
  name: unknown;
}

export default function ButtonRow({ cardMain, from, isStock, link, name }: ButtonRowProps) {
  const {
    preOwnedLinkAttrs, isPreOrder, handleCompare, isComparing, cardStockOut, openCartModal,
    isUpcoming, buyLabel,
  } = cardMain;

  return (
    <div className="flex items-center gap-1.5 lg:gap-2.5">
      {from === "preOwned" ? (
        /* Pre-owned: navigate to detail page */
        <PreFetchLink
          prefetch={false}
          href={isStock ? `/used-device/${link}` : "#"}
          {...preOwnedLinkAttrs}
          className={`${PILL_OUTER} ${isStock ? "gradient cursor-pointer" : "bg-gray-300 cursor-not-allowed"}`}
        >
          <div className={PILL_INNER}>
            <span className={isStock ? GRADIENT_TEXT : "text-gray-500"}>{isStock ? "View all Products" : "Out of Stock"}</span>
            {isStock ? <MdArrowForwardIos className={PILL_ARROW} /> : nodeOf(isStock)}
          </div>
        </PreFetchLink>
      ) : isPreOrder ? (
        /* Pre-order product: link to product details */
        <PreFetchLink prefetch={false} href={`/product/${link}`} className={`${PILL_OUTER} gradient cursor-pointer`}>
          <div className={PILL_INNER}>
            <span className={GRADIENT_TEXT}>Pre Order</span>
            <MdArrowForwardIos className={PILL_ARROW} />
          </div>
        </PreFetchLink>
      ) : (
        /* Standard product: add to compare, then go to /compare */
        <button type="button" onClick={handleCompare} disabled={isComparing} className={`${PILL_OUTER} gradient cursor-pointer`}>
          <div className={PILL_INNER}>
            {/* Short label on narrow cards (mobile), full label from lg up */}
            <span className={GRADIENT_TEXT}>
              {isComparing ? (
                "Adding..."
              ) : (
                <>
                  <span className="hidden lg:inline">Add to </span>Compare
                </>
              )}
            </span>
            <MdArrowForwardIos className={PILL_ARROW} />
          </div>
        </button>
      )}

      {/* Buy action: solid gradient pill = primary action; opens the cart modal. Used-device model cards show only "View all Products". */}
      {from !== "preOwned" && (
      <button
        type="button"
        onClick={cardStockOut ? undefined : openCartModal}
        disabled={cardStockOut}
        aria-disabled={cardStockOut}
        aria-label={cardStockOut ? `${String(name)} is ${isUpcoming ? "coming soon" : "stock out"}` : `${buyLabel} ${String(name)}`}
        className={`${ROW_HEIGHT} shrink-0 rounded-full flex items-center justify-center gap-1.5 lg:gap-2 text-xs lg:text-base 2xl:text-lg font-semibold whitespace-nowrap ${cardStockOut ? "px-3 lg:px-5 xl:px-6 bg-gray-300 text-gray-600 cursor-not-allowed" : "px-4 lg:px-7 xl:px-9 text-white gradient cursor-pointer shadow-sm hover:brightness-110 hover:shadow-md"}`}
      >
        <span>{buyLabel}</span>
        {!cardStockOut && <ShoppingBag className="size-3.5 lg:size-5 2xl:size-6" strokeWidth={2.25} />}
      </button>
      )}
    </div>
  );
}
