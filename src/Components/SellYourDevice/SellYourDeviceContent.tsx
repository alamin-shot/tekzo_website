"use client";

import type { SellYourDeviceContentProps } from "@/types/props/product";
import StatsList from "@/Components/SellYourDevice/SellYourDeviceContent/StatsList";
import FeaturesList from "@/Components/SellYourDevice/SellYourDeviceContent/FeaturesList";
import DeviceCategoriesList from "@/Components/SellYourDevice/SellYourDeviceContent/DeviceCategoriesList";
import HowItWorksList from "@/Components/SellYourDevice/SellYourDeviceContent/HowItWorksList";
import CTASection from "@/Components/SellYourDevice/SellYourDeviceContent/CTASection";
import Hero from "@/Components/SellYourDevice/SellYourDeviceContent/Hero";
import FAQSection from "@/Components/SellYourDevice/SellYourDeviceContent/FAQSection";
import BenefitsGrid from "@/Components/SellYourDevice/SellYourDeviceContent/BenefitsGrid";
import { features } from "@/Components/SellYourDevice/SellYourDeviceContent/sellYourDeviceContent.data";
import { deviceCategories } from "@/Components/SellYourDevice/SellYourDeviceContent/sellYourDeviceContent.data";
import { steps } from "@/Components/SellYourDevice/SellYourDeviceContent/sellYourDeviceContent.data";
import { stats } from "@/Components/SellYourDevice/SellYourDeviceContent/sellYourDeviceContent.data";

export default function SellYourDeviceContent({ isLoggedIn }: SellYourDeviceContentProps) {
  return (
    <div className="py-6 md:py-10">
      {/* Hero Section */}
      <Hero isLoggedIn={isLoggedIn} />

      {/* Stats Section */}
      <StatsList stats={stats} />

      {/* Device Categories */}
      <DeviceCategoriesList deviceCategories={deviceCategories} />

      {/* Features Section */}
      <FeaturesList features={features} />

      {/* How It Works */}
      <HowItWorksList steps={steps} />

      {/* Benefits Grid */}
      <BenefitsGrid />

      {/* CTA Section */}
      <CTASection isLoggedIn={isLoggedIn} />

      {/* FAQ Section */}
      <FAQSection />
    </div>
  );
}
