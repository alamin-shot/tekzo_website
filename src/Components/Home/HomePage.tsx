import dynamic from "next/dynamic";
import Categories from "@/Components/Home/Categories/Categories";
import Features from "@/Components/Home/FeaturesProduct/Features";
import FlashSale from "@/Components/Home/FlashSale/FlashSale";
import Brands from "@/Components/Home/Brands/Brands";
import LiveSection from "@/Components/Home/LiveSection/LiveSection";
import UsedDeviceHomePage from "@/Components/Home/UsedDeviceHomePage/UsedDeviceHomePage";
import DeferredSection from "@/Components/ReuseableComponent/DeferredSection";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import HomeBanner from "@/Components/ReuseableComponent/HomeBanner";
import { getSettings } from "@/services/api";
import { getHomeCustomerQuote } from "@/services/api/homeQuote";
import NewArrival from "@/Components/Home/NewArrival/NewArrival";
import { formatHtml } from "@/helpers/formatHtml";
import { homeCards } from "@/helpers/Home/homeCards.helpers";
import type { HomeSectionProps } from "@/types/props/home";
import { rec } from "@/lib/json";

// Below-the-fold client components lazy-loaded to cut initial JS chunk and CPU time
const TrustFeatures = dynamic(() => import("@/Components/Home/TrustFeatures/TrustFeatures"));
const WhyChooseTekzo = dynamic(() => import("@/Components/Home/WhyChooseTekzo/WhyChooseTekzo"));
const HomeFAQ = dynamic(() => import("@/Components/Home/HomeFAQ/HomeFAQ"));
// The homepage formats/sanitizes its description on the server and renders
// the display-only view, so DOMPurify (~11 KB gz) is not in its client bundle.
const PageDescriptionView = dynamic(() => import("@/Components/ReuseableComponent/PageDescriptionView"));

const HomePage = async ({ slidersData, categoriesData, brands }: HomeSectionProps) => {
  const [companySetting, customerQuote] = await Promise.all([getSettings(), getHomeCustomerQuote()]);
  const rawDesc = rec(rec(companySetting)?.seoData)?.long_description;
  const homeDesc = typeof rawDesc === "string" ? rawDesc.trim() : "";
  const homeDescHtml = homeDesc ? formatHtml(homeDesc) : "";
  return (
    <div className="flex flex-col gap-6 md:gap-8 lg:gap-10">
      <h1 className="sr-only">TEKZO – Trusted Smartphone, Gadget & Electronics Store in Bangladesh</h1>
      <HomeBanner slidersData={slidersData} />
      <Categories slidersData={slidersData} categoriesData={homeCards(categoriesData, ["logo", "image", "primary_logo"])}></Categories>
      <DeferredSection height={725}><FlashSale slidersData={slidersData} /></DeferredSection>
      <DeferredSection height={310}><Brands brands={homeCards(brands, ["primary_logo", "logo", "secondary_logo"])} /></DeferredSection>
      <DeferredSection height={1170}><Features slidersData={slidersData} brands={brands} /></DeferredSection>
      <DeferredSection height={350}><NewArrival /></DeferredSection>
      <SplitStart height={480}><LiveSection /></SplitStart>
      <SplitStart height={520}><UsedDeviceHomePage /></SplitStart>
      <DeferredSection height={1000}><TrustFeatures /></DeferredSection>
      <DeferredSection height={1380}><WhyChooseTekzo /></DeferredSection>
      <DeferredSection height={960}><HomeFAQ customerQuote={customerQuote} /></DeferredSection>
      <SplitStart height={60}><PageDescriptionView className="!mt-0" title="More About Tekzo" html={homeDescHtml} /></SplitStart>
    </div>
  );
};

export default HomePage;
