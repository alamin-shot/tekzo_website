"use client";
import Banner from "@/Components/ReuseableComponent/Banner";
import type { SeoDataProps } from "@/types/props/content";
import { rec } from "@/lib/json";
import HowToClaimPanel from "@/Components/Claim/HowToClaimClient/HowToClaimPanel";
import { useHowToClaimClient } from "@/Components/Claim/HowToClaimClient/hooks/useHowToClaimClient";

export default function HowToClaimClient({ seoData: seo }: SeoDataProps) {
  const seoData = rec(seo);
  const { t, toggleLanguage, language } = useHowToClaimClient();

  return (
    <div className="min-h-screen ">
      <Banner h1="How to Claim Your Warranty"
        image={seoData?.banner || "/loginPage/contact-about-bg.webp"}
        title={seoData?.title || t.banner}
      />

      <HowToClaimPanel toggleLanguage={toggleLanguage} t={t} language={language} />
    </div>
  );
}
