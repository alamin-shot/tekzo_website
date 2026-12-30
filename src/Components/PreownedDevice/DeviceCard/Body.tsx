import { nodeOf } from "@/lib/render";
import SpecsBoxContainer from "@/Components/PreownedDevice/DeviceCard/SpecsBoxContainer";
import { fieldsOf } from "@/lib/json";
import Link from "next/link";
import type { useDeviceCard } from "@/hooks/PreownedDevice/DeviceCard/useDeviceCard";
import { formatNumber } from "@/lib/formatNumber";

interface BodyProps {
  deviceCard: ReturnType<typeof useDeviceCard>;
  listing: unknown;
  from: string | undefined;
  isSold: boolean;
}

export default function Body({ deviceCard, listing, from, isSold }: BodyProps) {
  const {
    lst, qualityLevel, finalPrice, hasDiscount, regularPrice, isStock, handleBuyNow,
    buyingNow,
  } = deviceCard;

  return (
    <div className="p-2 md:p-4 flex flex-col flex-1 ">
      <h3 className="mb-2 text-lg lg:text-2xl font-semibold">
        {nodeOf(lst?.product_name)}
      </h3>
      {/* Specs Box Container (from image idea) */}
      <SpecsBoxContainer listing={listing} lst={lst} qualityLevel={qualityLevel} />

      {/* Price & Stock Section */}
      <div className="mt-auto pt-3 mb-3">
        <div className="flex flex-col gap-1">
          {/* Main Price */}
          <p className="text-xl lg:text-2xl font-semibold text-gray-900 leading-none">
            ৳{formatNumber(finalPrice)}
          </p>

          {/* Discount row right below price */}
          {hasDiscount && (
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs lg:text-sm text-gray-600 line-through font-semibold">
                ৳{formatNumber(regularPrice)}
              </span>
              <span className="rounded bg-teal-50 text-teal-600 text-[10px] lg:text-xs font-semibold px-2 py-0.5 uppercase tracking-wide">
                {nodeOf(fieldsOf(listing).discount_label || "-22%")}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Buttons with 50/50 width split */}

      {isSold ? (
        <p className="bg-gray-200 text-gray-700 rounded-lg py-2 lg:py-2.5 text-xs lg:text-sm font-semibold text-center">Sold</p>
      ) : isStock ? (
        <div className="flex gap-2">
          <button
            onClick={handleBuyNow}
            disabled={buyingNow}
            className={`${from === "homePage" ? "rounded-full" : "rounded-lg"} flex-1 bg-primary text-white py-2 lg:py-2.5 text-xs lg:text-sm whitespace-nowrap font-semibold cursor-pointer disabled:opacity-70 transition-all hover:brightness-110`}
          >
            {buyingNow ? "Processing..." : "Buy Now"}
          </button>
          <Link
            prefetch={false}
            href={`/used-device/product/${String(lst?.slug)}?preOwnedId=${String(lst?.id)}`}
            className={`${from === "homePage" ? "rounded-full" : "rounded-lg"}  flex-1 bg-secondary text-white py-2 lg:py-2.5 text-xs lg:text-sm whitespace-nowrap font-semibold cursor-pointer inline-block text-center transition-all hover:brightness-110`}
          >
            View Details
          </Link>
        </div>
      ) : (
        <button className="bg-gray-400 text-white rounded-lg py-2 lg:py-2.5 text-xs lg:text-sm cursor-pointer">
          Out of Stock
        </button>
      )}
    </div>
  );
}
