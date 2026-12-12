import dynamic from "next/dynamic";
import Image from "next/image";
import Section from "../../ReuseableComponent/Section";
import { getFlashSaleData } from "@/lib/api";
import FlashSaleCountdown from "./FlashSaleCountdown";
import Fireworks from "./Fireworks";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { Zap } from "lucide-react";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import type { HomeSectionProps } from "@/types/props/home";
import { lengthOf, mapList, rec, sliceOf } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { mediaSrc } from "@/lib/media";

// swiper only ships to routes that actually render a slider — see
// Banner.jsx for why this has to be a dynamic import at the call site
// rather than just inside FlashSaleSliders itself.
const FlashSaleSliders = dynamic(() => import("./FlashSaleSliders"));

// The flash-sale API returns every offer product (100+). Rendering all of them
// into the autoplaying homepage slider made iOS (Chrome/Safari) run out of
// memory and kill the tab ("Can't open this page"). The full list lives on
// /flash-sale behind "See All".
const HOME_FLASH_SALE_LIMIT = 12;

const FlashSale = async ({ slidersData }: HomeSectionProps) => {
  const { products, endAt, seoData } = await getFlashSaleData({ limit: HOME_FLASH_SALE_LIMIT });

  // `products?.length`
  if (!(products === null || products === undefined ? undefined : lengthOf(products))) {
    return null;
  }

  const flashSellBanner = rec(rec(slidersData)?.flashSellBanner);
  const bgImage = flashSellBanner?.image || seoData?.banner || seoData?.info_banner;
  const heading = flashSellBanner?.heading || seoData?.title || "Flash Sale";

  const dealCount = Number(lengthOf(products)) || 0;
  // Biggest real discount in the list, for "Up to X% off".
  const maxPercent = Math.max(
    0,
    ...mapList(products, (entry) => {
      const p = rec(entry);
      const reg = Number(p?.regular_price) || 0;
      const fin = Number(p?.final_price) || 0;
      return reg > fin && fin > 0 ? Math.round(((reg - fin) / reg) * 100) : 0;
    }),
  );
  const seeAll = (
    <PreFetchLink
      prefetch={false}
      href={"/flash-sale"}
      className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E0402F]/40 bg-white px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-semibold text-[#E0402F] transition-colors hover:bg-[#E0402F] hover:text-white"
    >
      See All Deals <MdOutlineKeyboardArrowRight className="text-lg transition-transform group-hover:translate-x-0.5" />
    </PreFetchLink>
  );

  return (
    <div>
      <Section>
        <div className="rounded-3xl bg-[#FFF8F3] ring-1 ring-[#F07B2E]/15 p-3 md:p-5 lg:p-6">
          {/* Header row */}
          <div className="mb-4 lg:mb-5 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                <h2 className="flex items-center gap-1.5 text-lg md:text-2xl xl:text-3xl font-extrabold uppercase tracking-tight text-gray-900">
                  <Zap className="size-5 md:size-7 fill-[#F07B2E] text-[#F07B2E]" aria-hidden />
                  {nodeOf(heading)}
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0402F] px-2.5 py-0.5 text-[10px] md:text-xs font-bold uppercase tracking-wider text-white">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/80" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-white" />
                  </span>
                  Live now
                </span>
              </div>
              <p className="mt-1 text-xs md:text-sm text-gray-500">Limited stock &bull; Genuine products &bull; Fast shipping</p>
            </div>
            {seeAll}
          </div>

          <div className="grid gap-3 md:gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-5">
            {/* Hero card: banner image as texture, countdown */}
            <div className="relative isolate flex flex-col justify-center gap-4 lg:gap-5 overflow-hidden rounded-2xl bg-[radial-gradient(120%_90%_at_85%_0%,#7A3410_0%,#3A1A0C_45%,#1C0F09_100%)] p-5 lg:p-6 text-white ring-1 ring-[#F07B2E]/25 shadow-[0_10px_30px_rgba(60,25,8,0.35)]">
              {/* A lazy <Image> instead of a CSS background: CSS backgrounds load as
                  soon as they lay out, which competed with the hero (LCP) image. */}
              {bgImage ? <Image src={mediaSrc(bgImage)} alt="" fill sizes="(max-width: 1024px) 100vw, 25vw" className="-z-10 object-cover opacity-10 mix-blend-luminosity" /> : nodeOf(bgImage)}
              <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 -z-10 size-40 rounded-full bg-[#FF9A3D]/35 blur-3xl" />
              <Fireworks />
              <div className="flex items-center gap-3 lg:gap-3.5">
                <span className="relative flex size-11 lg:size-13 shrink-0 items-center justify-center">
                  <span aria-hidden className="bolt-ring absolute inset-0 rounded-full ring-2 ring-[#FFB547]/70" />
                  <span aria-hidden className="bolt-ring-late absolute inset-0 rounded-full ring-2 ring-[#FFB547]/50" />
                  <span className="bolt-badge relative flex size-full items-center justify-center rounded-full bg-gradient-to-br from-[#FFC15E] to-[#E8711C] ring-2 ring-[#FFB547]/30">
                    <Zap className="bolt-icon size-5 lg:size-6 fill-white text-white" aria-hidden />
                  </span>
                </span>
                <span className="text-shine whitespace-nowrap text-base sm:text-lg 2xl:text-xl font-extrabold uppercase tracking-wide leading-tight">Limited time special</span>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl xl:text-[2.75rem] font-bold leading-tight tracking-tight [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]">Flash Sale</p>
                <p className="mt-2 text-sm lg:text-[15px] leading-relaxed text-white/80 [text-shadow:0_1px_6px_rgba(0,0,0,0.85)]">
                  {maxPercent > 0 ? `Up to ${maxPercent}% off on genuine gadgets.` : "Genuine gadgets at their lowest prices."} Grab your deal before the timer ends.
                </p>
              </div>
              <FlashSaleCountdown endAt={endAt} variant="hero" />
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/15">
                <span aria-hidden>🔥</span> {dealCount} deals live &bull; Selling fast
              </span>
            </div>

            {/* Products */}
            <div className="min-w-0 overflow-hidden rounded-2xl">
              <FlashSaleSliders products={sliceOf(products, 0, HOME_FLASH_SALE_LIMIT)} />
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default FlashSale;
