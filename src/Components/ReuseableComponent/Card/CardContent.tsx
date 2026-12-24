import Link from "next/link";
import { nodeOf } from "@/lib/render";
import { shortName } from "@/helpers/ReuseableComponent/Card/card.helpers";
import CardPanel from "@/Components/ReuseableComponent/Card/CardPanel";
import type { useCard } from "@/hooks/ReuseableComponent/Card/useCard";
import { localeOpt } from "@/lib/json";

type CardContentProps = Pick<
  ReturnType<typeof useCard>,
  | "currentPrice" | "originalPrice" | "setIsModalOpen"
> & {
  from: unknown;
  link: unknown;
  name: unknown;
  discountPercentage: unknown;
  quantity: unknown;
  isStock: unknown;
};

export default function CardContent({
  from,
  link,
  name,
  currentPrice,
  originalPrice,
  discountPercentage,
  quantity,
  isStock,
  setIsModalOpen,
}: CardContentProps) {
  return (
    <div className="absolute left-2 md:left-4 bottom-2 md:bottom-3.5 w-full z-10">
      <Link
        href={
          from === "preOwned" ? `/used-device/${link}` : `/product/${link}`
        }
        className="mb-0 md:mb-2 xl:mb-3 "
      >
        <h3 className="text-gray-600 text-xs md:text-lg 2xl:text-xl lg:font-semibold">
          {nodeOf(shortName(name))}
        </h3>
        <div className="flex items-center lg:gap-2 md:mb-1">
          <div className="flex items-baseline gap-1 md:gap-2">
            <span className="text-gray-600 text-xs md:text-xl lg:text-lg font-semibold md:font-bold tracking-tight">
              ৳ {localeOpt(currentPrice)}
            </span>
            {/* AUDIT_NOTES N16 (preserved): renders a stray "0" when originalPrice is 0 */}
            {originalPrice && discountPercentage ? (
              <span className="text-gray-600 line-through text-[10px] md:text-sm font-normal">
                ৳ {localeOpt(originalPrice)}
              </span>
            ) : (
              nodeOf(originalPrice && discountPercentage)
            )}
          </div>
          {discountPercentage ? (
            <span className="bg-primary/10 text-primary ml-1 md:ml-2 px-1 md:px-2 py-0.5 rounded text-[9px] md:text-xs font-semibold md:font-bold uppercase tracking-wide">
              {nodeOf(discountPercentage)}
            </span>
          ) : (
            nodeOf(discountPercentage)
          )}
          {from === "preOwned" && Number(quantity) > 0 && (
            <div className="ml-2 text-gray-600 text-[9px] md:text-xs lg:text-sm  ">
              <label>Quantity: </label>
              <span>{nodeOf(quantity)}</span>
            </div>
          )}
          {from === "preOwned" && !(Number(quantity) > 0) && quantity !== undefined && (
            <span className="ml-2 text-[9px] md:text-xs font-semibold text-[#E06D53]">Sold out</span>
          )}
        </div>
      </Link>
      <CardPanel
        from={from}
        link={link}
        isStock={isStock}
        setIsModalOpen={setIsModalOpen}
      />
    </div>
  );
}
