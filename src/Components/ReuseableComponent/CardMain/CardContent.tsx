import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { nodeOf } from "@/lib/render";
import { localeOpt, rec } from "@/lib/json";
import ButtonRow from "@/Components/ReuseableComponent/CardMain/ButtonRow";
import type { useCardMain } from "@/hooks/ReuseableComponent/CardMain/useCardMain";
import type { ElementType } from "react";
import { formatNumber } from "@/lib/formatNumber";

interface CardContentProps {
  cardMain: ReturnType<typeof useCardMain>;
  TitleTag: ElementType;
  name: unknown;
  from: unknown;
  priceRange: unknown;
  isStock: unknown;
  link: unknown;
}

export default function CardContent({ cardMain, TitleTag, name, from, priceRange, isStock, link }: CardContentProps) {
  const {
    hasStripContent, productHref, isUpcoming, currentPrice, showPreOrderPrice,
    preOrderPrice, originalPriceCond, originalPrice, discountCond, discountPercentageCalc,
  } = cardMain;

  return (
    <div className={`px-2 lg:px-4 ${hasStripContent ? "pt-1.5 lg:pt-2" : "pt-2.5 lg:pt-4"} pb-2 lg:pb-4 text-gray-700 relative flex flex-col flex-1`}>
      <PreFetchLink prefetch={false} className="cursor-pointer flex flex-col flex-1" href={productHref}>
        {/* margin, not padding: padding inside a line-clamp box shows the top of the hidden 3rd line */}
        <TitleTag className="text-xs lg:text-base xl:text-lg font-medium text-gray-800 line-clamp-2 mb-1.5 lg:mb-3">{nodeOf(name)}</TitleTag>

        {from === "preOwned" && <div className="text-xs md:text-sm text-primary pb-1 lg:pb-2 ">Starting Price</div>}
        <div className="flex items-center justify-between gap-1 mt-auto">
          <div className="flex items-baseline gap-1 lg:gap-2 2xl:gap-3 min-w-0">
            {from === "preOwned" ? (
              <span className="font-bold text-gray-900 text-sm lg:text-lg xl:text-2xl whitespace-nowrap">
                ৳ {localeOpt(rec(priceRange)?.min)} - ৳ {localeOpt(rec(priceRange)?.max)}
              </span>
            ) : isUpcoming && currentPrice > 0 ? (
              <span className="flex flex-col min-w-0">
                <span className="font-bold text-gray-900 text-sm lg:text-xl 2xl:text-2xl whitespace-nowrap">
                  ৳ {formatNumber(currentPrice)} <span className="expected-tag text-[9px] lg:text-xs 2xl:text-sm">Expected</span>
                </span>
                {showPreOrderPrice && (
                  <span className="text-[10px] lg:text-sm 2xl:text-base font-medium text-primary whitespace-nowrap">Book for ৳ {formatNumber(preOrderPrice)}</span>
                )}
              </span>
            ) : showPreOrderPrice ? (
              <span className="font-bold text-gray-900 text-sm lg:text-xl 2xl:text-2xl whitespace-nowrap">
                ৳ {localeOpt(preOrderPrice)} <span className="text-[10px] lg:text-xs 2xl:text-sm font-normal text-gray-600">(Booking Money) </span>
              </span>
            ) : (
              currentPrice > 0 ? (
                <span className="font-bold text-gray-900 text-sm lg:text-xl 2xl:text-2xl whitespace-nowrap">৳ {formatNumber(currentPrice)}</span>
              ) : (
                // A product without a price yet showed "৳ 0"
                <span className="font-semibold text-xs lg:text-base text-gray-500 whitespace-nowrap">Price coming soon</span>
              )
            )}

            {/* AUDIT_NOTES N16 fixed: a 0 original price no longer renders a stray "0" */}
            {originalPriceCond ? (
              <span className="text-gray-400 line-through text-[8px] lg:text-sm 2xl:text-base font-normal whitespace-nowrap">৳ {localeOpt(originalPrice)}</span>
            ) : null}
          </div>
          {discountCond ? (
            <span className="shrink-0 bg-primary/10 text-primary px-1.5 md:px-2.5 py-0.5 md:py-1 rounded-full text-[8px] md:text-xs font-semibold whitespace-nowrap">{discountPercentageCalc}% OFF</span>
          ) : (
            nodeOf(discountCond)
          )}
        </div>
      </PreFetchLink>

      <div className="h-2 lg:h-3.5 xl:h-4 mt-auto"></div>
      {/* Button row: pill + round action share one fixed height so every card lines up */}
      <ButtonRow
        cardMain={cardMain}
        from={from}
        isStock={isStock}
        link={link}
        name={name}
      />
    </div>
  );
}
