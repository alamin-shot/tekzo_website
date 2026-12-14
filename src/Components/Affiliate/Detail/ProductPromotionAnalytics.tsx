"use client";
import type { ProductAnalyticsProps } from "@/types/props/affiliate";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

import React, { use, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  ArrowLeft,
  Package,
  ExternalLink,
  Copy,
  Check,
  MousePointerClick,
  Users,
  ShoppingBag,
  Wallet,
  TrendingUp,
  Percent,
  Calendar,
  Sparkles,
  Smartphone,
  Monitor,
  Tablet,
  MapPin,
  Share2,
  AlertCircle,
  Clock,
  CheckCircle2,
  PlayCircle,
  PauseCircle,
  Tag,
  Receipt,
  Building2,
  BadgePercent,
} from "lucide-react";

export default function ProductPromotionAnalytics({ productId }: ProductAnalyticsProps) {
  const router = useRouter();

  const {
    promotedProducts,
    getPromotedProductById,
    toggleProductPromotionStatus,
    deletePromotedProduct,
    orders,
    tracking,
    copyToClipboard,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  const [copiedDirect, setCopiedDirect] = useState(false);
  const [copiedShort, setCopiedShort] = useState(false);

  // Retrieve promoted product record
  const product = useMemo(() => {
    if (!productId) return null;
    return getPromotedProductById(productId);
  }, [productId, getPromotedProductById]);

  // Derived URLs
  const baseUrl = "https://www.tekzo.com.bd";
  const masterCode = tracking?.masterCode || "AFF-K8X29";
  const slug = product?.productSlug || `product-${productId}`;
  const directUrl =
    product?.affiliateLink || `${baseUrl}/product/${slug}?ref=${masterCode}`;
  const shortUrl = product?.shortUrl || `${baseUrl}/go/${slug}`;

  // Copy Handlers
  const handleCopyDirect = async () => {
    const ok = await copyToClipboard(directUrl, "Direct Product Referral Link");
    if (ok) {
      setCopiedDirect(true);
      setTimeout(() => setCopiedDirect(false), 2000);
    }
  };

  const handleCopyShort = async () => {
    const ok = await copyToClipboard(shortUrl, "Short Product Link");
    if (ok) {
      setCopiedShort(true);
      setTimeout(() => setCopiedShort(false), 2000);
    }
  };

  // Safe Image Helper
  const getProductImage = (p: AffiliatePromotedProduct | null) => {
    return (
      p?.productImage ||
      "/about-section-features/affiliate.webp"
    );
  };

  // Attributed Orders for this specific product
  const attributedOrders = useMemo(() => {
    if (!product) return [];

    // First try matching real orders in context
    const matched = orders.filter((o) => {
      const pName = (product.productName || "").toLowerCase();
      const pSlug = (product.productSlug || "").toLowerCase();
      const oProduct = (o.product || "").toLowerCase();
      const oParam = (o.trackingParam || "").toLowerCase();

      return (
        oProduct.includes(pName) ||
        pName.includes(oProduct) ||
        oParam.includes(pSlug) ||
        (product.linkCode && oParam.includes(product.linkCode.toLowerCase()))
      );
    });

    if (matched.length > 0) return matched;

    // If no exact match in mock orders, generate realistic attributed entries matching product's recorded totalPurchases
    const purchaseCount = product.totalPurchases || 0;
    if (purchaseCount === 0) return [];

    const customerNames = [
      "Zahid H. (Dhaka)",
      "Rafiqul I. (Chittagong)",
      "Anika T. (Sylhet)",
      "Mahmud K. (Dhaka)",
      "Sadia N. (Rajshahi)",
      "Imran H. (Dhaka)",
    ];

    const generated = [];
    const itemPrice = product.price || 15000;
    const commRate = (product.commissionRate || 8) / 100;

    for (let i = 0; i < purchaseCount; i++) {
      const orderNum = 8800 + i * 27 + (product.productId % 100);
      const customer = customerNames[i % customerNames.length];
      const comm = Math.round(itemPrice * commRate);

      generated.push({
        id: `ORD-${orderNum}`,
        customerName: customer,
        product: product.productName,
        date: i === 0 ? "Today, 11:20 AM" : `${i + 2} days ago`,
        orderValue: itemPrice,
        commission: comm,
        status: i === 0 ? "Delivered" : "Delivered",
        commissionStatus: i === 0 ? "Approved" : "Approved",
        trackingParam: product.linkCode || slug,
        referralSource:
          i % 2 === 0 ? "YouTube Video Link" : "Facebook Group Post",
      });
    }

    return generated;
  }, [product, orders, slug]);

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
  const sources =
    product.sourcesBreakdown && product.sourcesBreakdown.length > 0
      ? product.sourcesBreakdown
      : [
          {
            source: "YouTube",
            clicks: Math.round((product.totalClicks || 0) * 0.55),
            uniques: Math.round((product.uniqueVisitors || 0) * 0.55),
            purchases: Math.round((product.totalPurchases || 0) * 0.6),
            commission: Math.round((product.totalCommission || 0) * 0.6),
            conversionRate: product.conversionRate || "0.00%",
          },
          {
            source: "Facebook",
            clicks: Math.round((product.totalClicks || 0) * 0.25),
            uniques: Math.round((product.uniqueVisitors || 0) * 0.25),
            purchases: Math.round((product.totalPurchases || 0) * 0.25),
            commission: Math.round((product.totalCommission || 0) * 0.25),
            conversionRate: product.conversionRate || "0.00%",
          },
          {
            source: "Instagram",
            clicks: Math.round((product.totalClicks || 0) * 0.12),
            uniques: Math.round((product.uniqueVisitors || 0) * 0.12),
            purchases: Math.round((product.totalPurchases || 0) * 0.15),
            commission: Math.round((product.totalCommission || 0) * 0.15),
            conversionRate: product.conversionRate || "0.00%",
          },
          {
            source: "Direct",
            clicks: Math.round((product.totalClicks || 0) * 0.08),
            uniques: Math.round((product.uniqueVisitors || 0) * 0.08),
            purchases: 0,
            commission: 0,
            conversionRate: "0.00%",
          },
        ];

  const devices = product.devicesBreakdown || {
    mobile: 68,
    desktop: 26,
    tablet: 6,
  };

  const geos =
    product.geoBreakdown && product.geoBreakdown.length > 0
      ? product.geoBreakdown
      : [
          { city: "Dhaka", count: Math.round((product.totalClicks || 0) * 0.62), percentage: "62%" },
          { city: "Chittagong", count: Math.round((product.totalClicks || 0) * 0.2), percentage: "20%" },
          { city: "Sylhet", count: Math.round((product.totalClicks || 0) * 0.1), percentage: "10%" },
          { city: "Other", count: Math.round((product.totalClicks || 0) * 0.08), percentage: "8%" },
        ];

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* ─── 1. Breadcrumbs & Header Bar ─── */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b ${
        isLight ? "border-slate-200" : "border-dash-border"
      }`}>
        <div className="flex items-center gap-2 text-xs">
          <Link
            href="/affiliate-program/products"
            className={`inline-flex items-center gap-1.5 font-bold transition ${
              isLight ? "text-slate-600 hover:text-slate-900" : "text-dash-text-secondary hover:text-dash-text-primary"
            }`}
          >
            <ArrowLeft className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            <span>Promoted Products</span>
          </Link>
          <span className={isLight ? "text-slate-400" : "text-dash-text-muted"}>/</span>
          <span className={`font-semibold truncate max-w-[240px] ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            {product.productName}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className={`text-xs font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            SKU: {product.productId}
          </span>
          <span className={`text-xs ${isLight ? "text-slate-300" : "text-dash-text-muted"}`}>•</span>
          <div className={`flex items-center gap-1.5 text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            <Calendar className="w-3.5 h-3.5" />
            <span>Started: {product.addedDate || "Recently"}</span>
          </div>
        </div>
      </div>

      {/* ─── 2. Product Hero Information Card ─── */}
      <div className={`rounded-3xl border p-5 sm:p-7 space-y-6 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          {/* Thumbnail & Core Information */}
          <div className="flex items-start gap-4 sm:gap-5 min-w-0 flex-1">
            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border p-2 flex items-center justify-center flex-shrink-0 overflow-hidden ${
              isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border shadow-inner"
            }`}>
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={product.productName}
                  width={88}
                  height={88}
                  unoptimized
                  className="w-full h-full object-contain"
                />
              ) : (
                <Package className={`w-10 h-10 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition ${
                    isRunning
                      ? isLight
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : isLight
                        ? "bg-slate-100 text-slate-600 border-slate-200"
                        : "bg-slate-500/10 text-slate-400 border-slate-500/20"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isRunning
                        ? isLight
                          ? "bg-emerald-600"
                          : "bg-emerald-400 animate-pulse"
                        : "bg-slate-400"
                    }`}
                  />
                  <span>{product.status}</span>
                </span>

                {product.category && (
                  <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-semibold ${
                    isLight ? "bg-slate-100 border-slate-200 text-slate-700" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                  }`}>
                    {product.category}
                  </span>
                )}

                {product.brand && (
                  <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-semibold ${
                    isLight ? "bg-sky-50 border-sky-200 text-sky-700" : "bg-dash-surface border-dash-border text-sky-400"
                  }`}>
                    {product.brand}
                  </span>
                )}
              </div>

              <h1 className={`text-xl sm:text-2xl font-black tracking-tight leading-snug ${
                isLight ? "text-slate-900" : "text-dash-text-primary"
              }`}>
                {product.productName}
              </h1>

              {/* Pricing & Commission Preview */}
              <div className="flex flex-wrap items-baseline gap-3 pt-1">
                <span className={`text-2xl font-black font-mono ${isLight ? "text-sky-600" : "text-sky-400"}`}>
                  ৳{Number(product.price || 0).toLocaleString()}
                </span>
                {hasDiscount && (
                  <>
                    <span className={`text-sm line-through font-mono ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
                      ৳{Number(regularPrice).toLocaleString()}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-xs font-bold border ${
                      isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    }`}>
                      Save ৳{discountAmount.toLocaleString()}
                    </span>
                  </>
                )}
                <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 ${
                  isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                }`}>
                  <BadgePercent className="w-3.5 h-3.5" />
                  <span>
                    {product.commissionRate || 8.0}% Commission (~৳
                    {commissionEst.toLocaleString()} per sale)
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Action Bar: Pause/Resume Toggle & View in Store */}
          <div className="flex flex-wrap md:flex-col items-center md:items-end gap-2.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => toggleProductPromotionStatus(product.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs border ${
                isRunning
                  ? isLight
                    ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300"
                    : "bg-slate-500/10 hover:bg-slate-500/20 text-slate-300 border-slate-500/30"
                  : isLight
                    ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-300"
                    : "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
              }`}
            >
              {isRunning ? (
                <>
                  <PauseCircle className={`w-4 h-4 ${isLight ? "text-amber-600" : "text-amber-400"}`} />
                  <span>Pause Campaign</span>
                </>
              ) : (
                <>
                  <PlayCircle className={`w-4 h-4 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
                  <span>Resume Campaign</span>
                </>
              )}
            </button>

            <a
              href={`/product/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-4 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800 hover:text-slate-900"
                  : "bg-dash-surface hover:bg-dash-card-hover border-dash-border text-dash-text-primary hover:text-sky-400"
              }`}
            >
              <span>View in Store</span>
              <ExternalLink className={`w-3.5 h-3.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`} />
            </a>
          </div>
        </div>

        {/* ─── Dedicated Affiliate Links & Share Box ─── */}
        <div className={`rounded-2xl p-4 sm:p-5 border space-y-3 ${
          isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface/80 border-dash-border"
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
              <h3 className={`text-xs font-bold uppercase tracking-wider ${
                isLight ? "text-slate-900" : "text-dash-text-primary"
              }`}>
                Your Exclusive Referral Links
              </h3>
            </div>
            <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              30-day cookie attribution active
            </span>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Direct Product Link */}
            <div className={`p-3 rounded-xl border space-y-1.5 ${
              isLight ? "bg-white border-slate-200 shadow-xs" : "bg-dash-card border-dash-border"
            }`}>
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  Direct Storefront Link (with referral tag)
                </span>
                <span className={`text-[10px] font-mono font-bold ${isLight ? "text-sky-700" : "text-sky-400"}`}>
                  ref={masterCode}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`flex-1 px-3 py-1.5 rounded-lg border text-xs font-mono truncate select-all ${
                  isLight ? "bg-slate-50 border-slate-200 text-slate-800" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}>
                  {directUrl}
                </div>
                <button
                  type="button"
                  onClick={handleCopyDirect}
                  className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs flex items-center gap-1 transition cursor-pointer flex-shrink-0"
                >
                  {copiedDirect ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Short /go/ Link */}
            <div className={`p-3 rounded-xl border space-y-1.5 ${
              isLight ? "bg-white border-slate-200 shadow-xs" : "bg-dash-card border-dash-border"
            }`}>
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  Short & Clean Tracking Link
                </span>
                <span className={`text-[10px] font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                  Social Friendly
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`flex-1 px-3 py-1.5 rounded-lg border text-xs font-mono truncate select-all ${
                  isLight ? "bg-slate-50 border-slate-200 text-slate-800" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}>
                  {shortUrl}
                </div>
                <button
                  type="button"
                  onClick={handleCopyShort}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1 transition cursor-pointer flex-shrink-0"
                >
                  {copiedShort ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* 1-Click Social Share Row */}
          <div className={`flex flex-wrap items-center justify-between gap-3 pt-2 border-t text-xs ${
            isLight ? "border-slate-200 text-slate-600" : "border-dash-border/60 text-dash-text-muted"
          }`}>
            <span className="font-medium flex items-center gap-1.5">
              <Share2 className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
              <span>1-Click Share to Channels:</span>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {/* WhatsApp */}
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                  `Check out ${product.productName} on Tekzo! Exclusive deal: ${shortUrl}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                  isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                }`}
              >
                <span>WhatsApp</span>
              </a>

              {/* Facebook */}
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  shortUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                  isLight ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border-blue-500/30"
                }`}
              >
                <span>Facebook</span>
              </a>

              {/* Telegram */}
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(
                  shortUrl
                )}&text=${encodeURIComponent(`Check out ${product.productName}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                  isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border-sky-500/30"
                }`}
              >
                <span>Telegram</span>
              </a>

              {/* X / Twitter */}
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  `Loving the ${product.productName} on @Tekzo! Get yours here: ${shortUrl}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                  isLight ? "bg-slate-100 text-slate-700 border-slate-200" : "bg-slate-500/10 hover:bg-slate-500/20 text-slate-300 border-slate-500/30"
                }`}
              >
                <span>Twitter / X</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ─── 3. Key Performance Metrics (KPIs) ─── */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {/* Total Clicks */}
        <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Total Clicks</span>
            <MousePointerClick className={`w-3.5 h-3.5 ${isLight ? "text-blue-600" : "text-blue-400"}`} />
          </div>
          <div className={`mt-2 text-xl sm:text-2xl font-black ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            {(product.totalClicks || 0).toLocaleString()}
          </div>
        </div>

        {/* Unique Visitors */}
        <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Unique Visitors</span>
            <Users className={`w-3.5 h-3.5 ${isLight ? "text-indigo-600" : "text-indigo-400"}`} />
          </div>
          <div className={`mt-2 text-xl sm:text-2xl font-black ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            {(product.uniqueVisitors || 0).toLocaleString()}
          </div>
        </div>

        {/* Total Purchases */}
        <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Purchases</span>
            <ShoppingBag className={`w-3.5 h-3.5 ${isLight ? "text-amber-600" : "text-amber-400"}`} />
          </div>
          <div className={`mt-2 text-xl sm:text-2xl font-black ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            {product.totalPurchases || 0}
          </div>
        </div>

        {/* Total Commission */}
        <div className={`rounded-2xl p-4 border col-span-2 sm:col-span-1 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Commission</span>
            <Wallet className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
          </div>
          <div className={`mt-2 text-xl sm:text-2xl font-black font-mono ${
            isLight ? "text-emerald-700" : "text-emerald-400"
          }`}>
            ৳{(product.totalCommission || 0).toLocaleString()}
          </div>
        </div>

        {/* Conversion Rate */}
        <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Conversion Rate</span>
            <Percent className={`w-3.5 h-3.5 ${isLight ? "text-pink-600" : "text-pink-400"}`} />
          </div>
          <div className={`mt-2 text-xl sm:text-2xl font-black font-mono ${
            isLight ? "text-pink-600" : "text-pink-400"
          }`}>
            {product.conversionRate || "0.00%"}
          </div>
        </div>

        {/* Gross Sales */}
        <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Gross Sales</span>
            <TrendingUp className={`w-3.5 h-3.5 ${isLight ? "text-cyan-600" : "text-cyan-400"}`} />
          </div>
          <div className={`mt-2 text-lg sm:text-xl font-black font-mono truncate ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            ৳{Number(product.grossRevenue || 0).toLocaleString()}
          </div>
        </div>

        {/* EPC */}
        <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>EPC (Per Click)</span>
            <Sparkles className={`w-3.5 h-3.5 ${isLight ? "text-purple-600" : "text-purple-400"}`} />
          </div>
          <div className={`mt-2 text-xl sm:text-2xl font-black font-mono ${
            isLight ? "text-purple-600" : "text-purple-400"
          }`}>
            ৳{Number(product.epc || 0).toFixed(2)}
          </div>
        </div>
      </div>

      {/* ─── 4. Traffic Breakdown & Audience Insights ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traffic Sources Table & Visualizer */}
        <div className={`lg:col-span-2 rounded-3xl border p-5 sm:p-6 space-y-4 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`font-bold text-base ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                Traffic Sources Breakdown
              </h3>
              <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Channel breakdown for clicks, uniques, purchases, and commission
              </p>
            </div>
            <span className={`text-xs font-bold ${isLight ? "text-sky-700" : "text-sky-400"}`}>
              {sources.length} Channels
            </span>
          </div>

          <div className={`overflow-x-auto rounded-xl border ${isLight ? "border-slate-200" : "border-dash-border"}`}>
            <table className="w-full text-left text-xs">
              <thead className={`text-[11px] font-bold uppercase ${
                isLight ? "bg-slate-50 text-slate-500 border-b border-slate-200" : "bg-dash-surface/70 text-dash-text-muted border-b border-dash-border"
              }`}>
                <tr>
                  <th className="py-2.5 px-3.5">Source Channel</th>
                  <th className="py-2.5 px-3 text-right">Clicks</th>
                  <th className="py-2.5 px-3 text-right">Uniques</th>
                  <th className="py-2.5 px-3 text-right">Purchases</th>
                  <th className="py-2.5 px-3 text-right">Commission</th>
                  <th className="py-2.5 px-3.5 text-right">CR%</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/50"}`}>
                {sources.map((item, idx) => (
                  <tr key={idx} className={`transition ${isLight ? "hover:bg-slate-50" : "hover:bg-dash-surface/40"}`}>
                    <td className={`py-2.5 px-3.5 font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      {item.source}
                    </td>
                    <td className={`py-2.5 px-3 text-right font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      {item.clicks}
                    </td>
                    <td className={`py-2.5 px-3 text-right font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      {item.uniques}
                    </td>
                    <td className={`py-2.5 px-3 text-right font-mono font-bold ${isLight ? "text-amber-700" : "text-amber-400"}`}>
                      {item.purchases}
                    </td>
                    <td className={`py-2.5 px-3 text-right font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                      ৳{Number(item.commission).toLocaleString()}
                    </td>
                    <td className={`py-2.5 px-3.5 text-right font-mono ${isLight ? "text-sky-700" : "text-sky-400"}`}>
                      {item.conversionRate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hardware & Geographic Breakdown */}
        <div className="space-y-6">
          {/* Hardware Breakdown */}
          <div className={`rounded-3xl border p-5 space-y-4 ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
          }`}>
            <div className="flex items-center justify-between">
              <h4 className={`font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                Device / Hardware
              </h4>
              <Smartphone className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            </div>

            <div className="space-y-3">
              {/* Mobile */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                    <Smartphone className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                    <span>Mobile Phone</span>
                  </span>
                  <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {devices.mobile}%
                  </span>
                </div>
                <div className={`w-full h-2 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
                  <div
                    className="h-full bg-sky-500 rounded-full"
                    style={{ width: `${devices.mobile}%` }}
                  />
                </div>
              </div>

              {/* Desktop */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                    <Monitor className={`w-3.5 h-3.5 ${isLight ? "text-indigo-600" : "text-indigo-400"}`} />
                    <span>Desktop / Laptop</span>
                  </span>
                  <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {devices.desktop}%
                  </span>
                </div>
                <div className={`w-full h-2 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
                  <div
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${devices.desktop}%` }}
                  />
                </div>
              </div>

              {/* Tablet */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                    <Tablet className={`w-3.5 h-3.5 ${isLight ? "text-purple-600" : "text-purple-400"}`} />
                    <span>Tablet</span>
                  </span>
                  <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {devices.tablet}%
                  </span>
                </div>
                <div className={`w-full h-2 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
                  <div
                    className="h-full bg-purple-500 rounded-full"
                    style={{ width: `${devices.tablet}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Geographic Breakdown */}
          <div className={`rounded-3xl border p-5 space-y-3 ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
          }`}>
            <div className="flex items-center justify-between">
              <h4 className={`font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                Geographic Location
              </h4>
              <MapPin className={`w-4 h-4 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
            </div>

            <div className="space-y-2">
              {geos.map((geo, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between text-xs py-1 border-b last:border-0 ${
                    isLight ? "border-slate-100 text-slate-700" : "border-dash-border/40 text-dash-text-secondary"
                  }`}
                >
                  <span className="font-medium">
                    {geo.city}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      {geo.count} clicks
                    </span>
                    <span className={`font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                      {geo.percentage}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── 5. Attributed Orders Ledger for this Product ─── */}
      <div className={`rounded-3xl border p-5 sm:p-6 space-y-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className={`font-bold text-base flex items-center gap-2 ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
              <Receipt className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
              <span>Attributed Purchases & Orders</span>
            </h3>
            <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Orders recorded through this product&apos;s affiliate referral link
            </p>
          </div>

          <span className={`text-xs font-bold px-3 py-1 rounded-full border self-start sm:self-auto ${
            isLight ? "text-emerald-700 bg-emerald-50 border-emerald-200" : "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
          }`}>
            {attributedOrders.length} Attributed Orders
          </span>
        </div>

        <div className={`overflow-x-auto rounded-2xl border ${isLight ? "border-slate-200" : "border-dash-border"}`}>
          <table className="w-full text-left text-xs">
            <thead className={`text-[11px] font-bold uppercase ${
              isLight ? "bg-slate-50 text-slate-500 border-b border-slate-200" : "bg-dash-surface/70 text-dash-text-muted border-b border-dash-border"
            }`}>
              <tr>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-3">Customer / Region</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Referral Channel</th>
                <th className="py-3 px-3 text-right">Order Value</th>
                <th className="py-3 px-3 text-right">Commission</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/50"}`}>
              {attributedOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center">
                    <p className={`font-semibold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      No orders yet for this product promotion
                    </p>
                    <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      Share your product referral link on YouTube, Facebook, and Instagram to start generating sales!
                    </p>
                  </td>
                </tr>
              ) : (
                attributedOrders.map((order, idx) => (
                  <tr key={idx} className={`transition ${isLight ? "hover:bg-slate-50" : "hover:bg-dash-surface/40"}`}>
                    <td className={`py-3 px-4 font-mono font-bold ${isLight ? "text-sky-700" : "text-sky-400"}`}>
                      {order.id}
                    </td>
                    <td className={`py-3 px-3 font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      {order.customerName || "Verified Buyer"}
                    </td>
                    <td className={`py-3 px-3 whitespace-nowrap ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      {order.date}
                    </td>
                    <td className={`py-3 px-3 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                      {order.referralSource || "Affiliate Direct"}
                    </td>
                    <td className={`py-3 px-3 text-right font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      ৳{Number(order.orderValue).toLocaleString()}
                    </td>
                    <td className={`py-3 px-3 text-right font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                      ৳{Number(order.commission).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      }`}>
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Approved</span>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
