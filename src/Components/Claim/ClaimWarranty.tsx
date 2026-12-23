"use client";
import Banner from "@/Components/ReuseableComponent/Banner";
import Title from "../ReuseableComponent/Title";
import Link from "next/link";
import type { SeoDataProps } from "@/types/props/content";
import { useClaimWarranty } from "@/Components/Claim/ClaimWarranty/hooks/useClaimWarranty";
import FormResultContainer from "@/Components/Claim/ClaimWarranty/FormResultContainer";

export default function ClaimWarranty({ seoData: seo }: SeoDataProps) {
  const claimWarranty = useClaimWarranty({ seo });
  const { seoData, verificationStatus } = claimWarranty;

  return (
    <div className="min-h-screen">
      <Banner h1="Claim Your Warranty"
        image={seoData?.banner || "/loginPage/contact-about-bg.webp"}
        title={seoData?.title || "Claim A Warranty"}
      />

      <div className="max-w-xl mx-auto py-12 md:py-16">
        {/* Header */}
        <div className="flex flex-col items-center mb-10">
          <Title>Claim Your Warranty</Title>
          <p className="mt-2 text-sm text-gray-500 text-center">
            Please provide your IMEI/SL number and reason for claim to verify
            your warranty.
          </p>
        </div>

        {/* Form / Result Container */}
        <FormResultContainer
          claimWarranty={claimWarranty}
          verificationStatus={verificationStatus}
        />

        {/* Guidelines Anchor Link */}
        <Link href={"/how-to-claim"} className="flex justify-center mt-8">
          <button className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors py-2 px-4 rounded-lg hover:bg-gray-100">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Review Warranty Guidelines
          </button>
        </Link>
      </div>
    </div>
  );
}
