import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str, nodeOf } from "@/lib/render";
import { localeOpt } from "@/lib/json";
import type { ReelCardItem } from "@/types/props/home";

interface ProductCardPanelProps {
  product: ReelCardItem;
}

export default function ProductCardPanel({ product }: ProductCardPanelProps) {
  return (
    <div className="relative -mt-15 lg:-mt-18 2xl:-mt-22 z-10 w-full">
      <div className="relative w-full">
        {/* White info panel; the drop shadow gives it an edge on the light page */}
        <Image
          src="/reels-shape-white.svg"
          alt="shape"
          width={300}
          height={150}
          className="w-full h-auto block drop-shadow-[0_2px_6px_rgba(15,23,42,0.08)]"
          loading="lazy"
        />

        {/* Positions are % of the shape: its panel starts at 19% and the product circle ends at 41% */}
        <div className="absolute inset-0 px-3 md:px-4">
          <div className="absolute top-2 lg:top-2.5 2xl:top-4 left-[34px] lg:left-[36px] 2xl:left-13  w-8 h-8 lg:w-9 lg:h-9 2xl:w-11 2xl:h-11 rounded-full overflow-hidden ">
            <Image
              src={mediaSrc(product.image)}
              alt={str(product.name) ?? ""}
              width={48}
              height={48}
              sizes="48px"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="absolute top-[22%] right-3 md:right-4 max-w-[45%] truncate text-[9px] lg:text-[11px] font-semibold text-primary uppercase tracking-wide">
            {nodeOf(product.brand)}
          </span>
          <div className="absolute inset-x-3 md:inset-x-4 top-[45%] flex flex-col gap-1 lg:gap-1.5">
            <h3 className="text-[11px] lg:text-sm 2xl:text-[15px] font-semibold text-gray-900 leading-snug line-clamp-1 group-hover:text-primary transition-colors">
              {nodeOf(product.name)}
            </h3>

            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 leading-none">
              <span className="text-[13px] lg:text-base 2xl:text-lg font-bold text-gray-900">
                {product.price}
              </span>
              {Number(product.originalPrice) > 0 &&
                product.originalPrice !== product.currentPrice && (
                  <span className="text-[9px] lg:text-[11px] text-gray-400 line-through">
                    ৳{localeOpt(product.originalPrice)}
                  </span>
                )}
            </div>
            {product.discount ? (
              <span className="self-start rounded-full bg-primary/10 text-primary px-1.5 lg:px-2 py-0.5 text-[8px] lg:text-[11px] font-semibold">
                {nodeOf(product.discount)}
              </span>
            ) : (
              nodeOf(product.discount)
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
