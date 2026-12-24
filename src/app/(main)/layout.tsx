import type { LayoutProps } from "@/types/props/layout";
import { getOutlets, getSettings } from "@/services/api";
import FooterPage from "@/Components/Footer/FooterPage";
import ConsentBanner from "@/Components/ConsentBanner/ConsentBanner";
import CompanyJsonLd from "@/Components/SEO/CompanyJsonLd";
import DecorativeMotion from "@/Components/Motion/DecorativeMotion";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import GTM from "@/Components/GTM/GTM";
import WebVitalsReporter from "@/Components/GTM/WebVitalsReporter";
import Navbar2 from "@/Components/Navbar/Navbar2";
import NavbarVisibilityWrapper from "@/Components/Navbar/NavbarVisibilityWrapper";
import { rec } from "@/lib/json";
import { WhatsAppPopUp } from "@/Components/WhatsAppPopUp/whatsAppPopUp.lazy";
export { generateMetadata } from "@/services/metadata/site.metadata";

export default async function MainLayout({ children }: LayoutProps) {
  const [companySetting, { outlets }] = await Promise.all([getSettings(), getOutlets()]);
  return (
    <div className="bg-[#EFF4F4]">
      <GTM />
      <DecorativeMotion />
      <WebVitalsReporter />
      {/* Structured Data JSON-LD */}

      <CompanyJsonLd companySetting={companySetting} seo={rec(companySetting)?.seoData} outlets={outlets} />

      <NavbarVisibilityWrapper>
        <Navbar2 companySetting={companySetting} />
      </NavbarVisibilityWrapper>
      <main className="grow p-3 md:px-5 lg:px-7 xl:px-10 ">{children}</main>

      <SplitStart height={1400}><FooterPage companySetting={companySetting} /></SplitStart>
      <SplitStart height={0}><WhatsAppPopUp companySetting={companySetting}></WhatsAppPopUp></SplitStart>
      <SplitStart height={0}><ConsentBanner /></SplitStart>
    </div>
  );
}
