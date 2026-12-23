import Section from "../../ReuseableComponent/Section";
import { getFlashSaleData } from "@/lib/api";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { Zap } from "lucide-react";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import type { HomeSectionProps } from "@/types/props/home";
import { lengthOf, mapList, rec } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { HOME_FLASH_SALE_LIMIT } from "@/Components/Home/FlashSale/flashSale.data";
import LimitedTimeSpecialSection from "@/Components/Home/FlashSale/LimitedTimeSpecialSection";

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
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D43A2A] px-2.5 py-0.5 text-[10px] md:text-xs font-bold uppercase tracking-wider text-white">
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

          <LimitedTimeSpecialSection
            bgImage={bgImage}
            maxPercent={maxPercent}
            endAt={endAt}
            dealCount={dealCount}
            products={products}
          />
        </div>
      </Section>
    </div>
  );
};

export default FlashSale;
