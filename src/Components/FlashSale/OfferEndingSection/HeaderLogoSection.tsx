import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str, nodeOf } from "@/lib/render";
import { MdVerified } from "react-icons/md";
import FlashSaleCountdown from "@/Components/Home/FlashSale/FlashSaleCountdown";

interface HeaderLogoSectionProps {
  seo: Record<string, unknown>;
  endAt: unknown;
}

export default function HeaderLogoSection({ seo, endAt }: HeaderLogoSectionProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      {/* Left: Logo + Title */}
      <div className="flex items-center gap-3 lg:gap-4 min-w-0">
        {/* Logo Icon */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 shadow-sm">
          <Image
            src={mediaSrc(seo?.logo || "/sidebar-icons/offers.png")}
            alt={str(seo?.title || "Flash Sale") ?? ""}
            width={80}
            height={80}
            className="object-contain w-full h-full"
          />
        </div>

        {/* Title & Verification Tick Mark */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
              {nodeOf(seo?.title || (seo?.siteName ? `${String(seo.siteName)} Flash Sale` : "TEKZO Flash Sale"))}
            </h1>
            <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
          </div>
          <p className="text-xs lg:text-sm text-gray-500">
            {nodeOf(seo?.description || "Limited time deals \u2014 shop now before they're gone!")}
          </p>
        </div>
      </div>

      {/* Right / Next Line on Mobile: Countdown */}
      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-end gap-3 sm:justify-center gap-1 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Offer Ending In:</p>
        <FlashSaleCountdown endAt={endAt} />
      </div>
    </div>
  );
}
