import Image from "next/image";
import type { DealTiming } from "@/types/components/FlashSale/deals.types";
import { mediaSrc } from "@/helpers/media";
import { nodeOf } from "@/lib/render";
import Fireworks from "@/Components/Home/FlashSale/Fireworks";
import ShinyText from "@/Components/Home/FlashSale/ShinyText";
import MotionZone from "@/Components/Motion/MotionZone";
import { Zap } from "lucide-react";
import FlashSaleCountdown from "@/Components/Home/FlashSale/FlashSaleCountdown";
import { FlashSaleSliders } from "@/Components/Home/FlashSale/flashSale.lazy";
import { sliceOf } from "@/lib/json";
import { HOME_FLASH_SALE_LIMIT } from "@/data/Home/FlashSale/flashSale.data";

interface LimitedTimeSpecialSectionProps {
  bgImage: unknown;
  maxPercent: number;
  endAt: unknown;
  deals: DealTiming[];
  dealCount: number;
  products: unknown;
}

export default function LimitedTimeSpecialSection({ bgImage, maxPercent, endAt, deals, dealCount, products }: LimitedTimeSpecialSectionProps) {
  return (
    <div className="grid gap-3 md:gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-5">
      {/* Hero card: banner image as texture, countdown */}
      <div className="relative isolate flex flex-col justify-center gap-4 lg:gap-5 overflow-hidden rounded-2xl bg-[radial-gradient(120%_90%_at_85%_0%,#7A3410_0%,#3A1A0C_45%,#1C0F09_100%)] p-5 lg:p-6 text-white ring-1 ring-[#F07B2E]/25 shadow-[0_10px_30px_rgba(60,25,8,0.35)]">
        {/* A lazy <Image> instead of a CSS background: CSS backgrounds load as
            soon as they lay out, which competed with the hero (LCP) image. */}
        {bgImage ? <Image src={mediaSrc(bgImage)} alt="" fill fetchPriority="low" sizes="(max-width: 1024px) 100vw, 25vw" className="-z-10 object-cover opacity-10 mix-blend-luminosity" /> : nodeOf(bgImage)}
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 -z-10 size-40 rounded-full bg-[#FF9A3D]/35 blur-3xl" />
        <Fireworks />
        <MotionZone />
        <div className="flex items-center gap-3 lg:gap-3.5">
          <span className="relative flex size-11 lg:size-13 shrink-0 items-center justify-center">
            <span aria-hidden className="bolt-ring absolute inset-0 rounded-full ring-2 ring-[#FFB547]/70" />
            <span aria-hidden className="bolt-ring-late absolute inset-0 rounded-full ring-2 ring-[#FFB547]/50" />
            <span className="bolt-badge relative flex size-full items-center justify-center rounded-full bg-gradient-to-br from-[#FFC15E] to-[#E8711C] ring-2 ring-[#FFB547]/30">
              <Zap className="bolt-icon size-5 lg:size-6 fill-white text-white" aria-hidden />
            </span>
          </span>
          <ShinyText text="Limited time special" className="whitespace-nowrap text-base sm:text-lg 2xl:text-xl font-extrabold uppercase tracking-wide leading-tight" />
        </div>
        <div>
          <p className="text-3xl lg:text-4xl xl:text-[2.75rem] font-bold leading-tight tracking-tight [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]">Flash Sale</p>
          <p className="mt-2 text-sm lg:text-[15px] leading-relaxed text-white/80 [text-shadow:0_1px_6px_rgba(0,0,0,0.85)]">
            {maxPercent > 0 ? `Up to ${maxPercent}% off on genuine gadgets.` : "Genuine gadgets at their lowest prices."} Grab your deal before the timer ends.
          </p>
        </div>
        <FlashSaleCountdown deals={deals} endAt={endAt} />
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/15">
          <span aria-hidden>🔥</span> {dealCount} deals live &bull; Selling fast
        </span>
      </div>

      {/* Products */}
      <div className="min-w-0 overflow-hidden rounded-2xl">
        <FlashSaleSliders products={sliceOf(products, 0, HOME_FLASH_SALE_LIMIT)} />
      </div>
    </div>
  );
}
