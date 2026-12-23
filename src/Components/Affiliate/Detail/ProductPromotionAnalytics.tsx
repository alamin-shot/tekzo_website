"use client";
import type { ProductAnalyticsProps } from "@/types/props/affiliate";

import Link from "next/link";
import {
  ArrowLeft, AlertCircle
} from "lucide-react";
import { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
import PromotionDetailHeader from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/PromotionDetailHeader";
import AttributedPurchasesOrdersTable from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/AttributedPurchasesOrdersTable";
import PerformanceKpiCards from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/PerformanceKpiCards";
import TrafficSourcesBreakdownTable from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/TrafficSourcesBreakdownTable";
import ExclusiveReferralLinksSection from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/ExclusiveReferralLinksSection";
import { promotionSources } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/promotionBreakdown";
import { promotionDevices } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/promotionBreakdown";
import { promotionGeos } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/promotionBreakdown";

export default function ProductPromotionAnalytics({ productId }: ProductAnalyticsProps) {
  const productPromotionAnalytics = useProductPromotionAnalytics({ productId });
  const { product, isLight, getProductImage, attributedOrders } = productPromotionAnalytics;

  if (!product) {
    return (
      <div className={`p-8 text-center rounded-3xl border space-y-4 max-w-xl mx-auto my-12 ${
        isLight ? "bg-white border-slate-200 shadow-sm" : "bg-dash-card border-dash-border"
      }`}>
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/20">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h3 className={`text-xl font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          Promoted Product Not Found
        </h3>
        <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          The product promotion identifier &ldquo;{productId}&rdquo; does not exist or has been removed from your active account.
        </p>
        <div className="pt-2">
          <Link
            href="/affiliate-program/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs shadow-md transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Promoted Products</span>
          </Link>
        </div>
      </div>
    );
  }

  const isRunning = product.status === "Running";
  const imageUrl = getProductImage(product);
  const regularPrice = product.regularPrice || product.price;
  const hasDiscount = regularPrice > product.price;
  const discountAmount = hasDiscount ? regularPrice - product.price : 0;
  const commissionEst = Math.round(
    (product.price || 0) * ((product.commissionRate || 8.0) / 100)
  );

  // Fallback breakdowns if newly created product has empty data
  const sources = promotionSources({ product });

  const devices = promotionDevices({ product });

  const geos = promotionGeos({ product });

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* ─── 1. Breadcrumbs & Header Bar ─── */}
      <PromotionDetailHeader isLight={isLight} product={product} />

      {/* ─── 2. Product Hero Information Card ─── */}
      <ExclusiveReferralLinksSection
        productPromotionAnalytics={productPromotionAnalytics}
        imageUrl={imageUrl}
        product={product}
        isRunning={isRunning}
        hasDiscount={hasDiscount}
        regularPrice={regularPrice}
        discountAmount={discountAmount}
        commissionEst={commissionEst}
      />

      {/* ─── 3. Key Performance Metrics (KPIs) ─── */}
      <PerformanceKpiCards isLight={isLight} product={product} />

      {/* ─── 4. Traffic Breakdown & Audience Insights ─── */}
      <TrafficSourcesBreakdownTable
        isLight={isLight}
        sources={sources}
        devices={devices}
        geos={geos}
      />

      {/* ─── 5. Attributed Orders Ledger for this Product ─── */}
      <AttributedPurchasesOrdersTable
        isLight={isLight}
        attributedOrders={attributedOrders}
      />
    </div>
  );
}
