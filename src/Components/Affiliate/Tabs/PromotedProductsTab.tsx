"use client";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  Package,
  Search,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  MousePointerClick,
  ShoppingBag,
  Wallet,
  Calendar,
  X,
  ArrowUpDown,
} from "lucide-react";

export default function PromotedProductsTab() {
  const {
    promotedProducts,
    copyToClipboard,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // "all" | "Running" | "Closed"
  const [sortBy, setSortBy] = useState("date-desc"); // "date-desc" | "clicks-desc" | "purchases-desc" | "commission-desc" | "price-desc"

  // Feedback State
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Aggregate Metrics across promoted products
  const summaryMetrics = useMemo(() => {
    const list = promotedProducts || [];
    const totalPromotions = list.length;
    const runningCount = list.filter((p) => p.status === "Running").length;
    const totalClicks = list.reduce((sum, p) => sum + (p.totalClicks || 0), 0);
    const totalPurchases = list.reduce(
      (sum, p) => sum + (p.totalPurchases || 0),
      0
    );
    const totalCommission = list.reduce(
      (sum, p) => sum + (p.totalCommission || 0),
      0
    );
    const avgConversionRate =
      totalClicks > 0
        ? ((totalPurchases / totalClicks) * 100).toFixed(2)
        : "0.00";

    return {
      totalPromotions,
      runningCount,
      totalClicks,
      totalPurchases,
      totalCommission,
      avgConversionRate,
    };
  }, [promotedProducts]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    const result = (promotedProducts || []).filter((p) => {
      const q = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.productName?.toLowerCase().includes(q) ||
        p.productSlug?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "all" || p.status === statusFilter;

      return matchesSearch && matchesStatus;
    });

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "clicks-desc") {
        return (b.totalClicks || 0) - (a.totalClicks || 0);
      }
      if (sortBy === "purchases-desc") {
        return (b.totalPurchases || 0) - (a.totalPurchases || 0);
      }
      if (sortBy === "commission-desc") {
        return (b.totalCommission || 0) - (a.totalCommission || 0);
      }
      if (sortBy === "price-desc") {
        return (b.price || 0) - (a.price || 0);
      }
      return 0;
    });

    return result;
  }, [promotedProducts, searchTerm, statusFilter, sortBy]);

  // Quick Copy Helper
  const handleCopyLink = async (product: AffiliatePromotedProduct) => {
    const url =
      product.shortUrl ||
      `https://www.tekzo.com.bd/go/${product.productSlug || product.linkCode}`;
    const ok = await copyToClipboard(
      url,
      `Affiliate link for ${product.productName}`
    );
    if (ok) {
      setCopiedId(product.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const getProductImage = (p: AffiliatePromotedProduct) => {
    return (
      p?.productImage ||
      "/about-section-features/affiliate.webp"
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* ─── Top Header ─── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
              Promoted Products
            </h1>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
              isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/10 text-sky-400 border-sky-500/20"
            }`}>
              {summaryMetrics.runningCount} Running
            </span>
          </div>
          <p className={`text-xs sm:text-sm mt-1 max-w-2xl ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            Monitor and manage all store products you have added for affiliate
            promotion. Track real-time clicks, conversions, commissions, and traffic breakdown.
          </p>
        </div>
      </div>

      {/* ─── KPI Summary Cards ─── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Promoted */}
        <div className={`rounded-2xl p-4 sm:p-5 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Total Products
            </span>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/10 text-sky-400"
            }`}>
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className={`text-2xl sm:text-3xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              {summaryMetrics.totalPromotions}
            </span>
            <span className={`text-xs font-medium ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
              {summaryMetrics.runningCount} active
            </span>
          </div>
        </div>

        {/* Total Clicks */}
        <div className={`rounded-2xl p-4 sm:p-5 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Total Clicks
            </span>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-blue-50 text-blue-600" : "bg-blue-500/10 text-blue-400"
            }`}>
              <MousePointerClick className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className={`text-2xl sm:text-3xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              {summaryMetrics.totalClicks.toLocaleString()}
            </span>
            <span className={`text-xs font-medium ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              tracked
            </span>
          </div>
        </div>

        {/* Total Purchases */}
        <div className={`rounded-2xl p-4 sm:p-5 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Total Purchases
            </span>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-amber-50 text-amber-600" : "bg-amber-500/10 text-amber-400"
            }`}>
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className={`text-2xl sm:text-3xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              {summaryMetrics.totalPurchases}
            </span>
            <span className={`text-xs font-medium ${isLight ? "text-amber-700" : "text-amber-400"}`}>
              {summaryMetrics.avgConversionRate}% CR
            </span>
          </div>
        </div>

        {/* Total Commission Earned */}
        <div className={`rounded-2xl p-4 sm:p-5 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Total Commission
            </span>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/10 text-emerald-400"
            }`}>
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className={`text-2xl sm:text-3xl font-black font-mono ${
              isLight ? "text-emerald-700" : "text-emerald-400"
            }`}>
              ৳{summaryMetrics.totalCommission.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* ─── Filter & Search Bar ─── */}
      <div className={`rounded-2xl p-4 border flex flex-col sm:flex-row items-center justify-between gap-3 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
      }`}>
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${
            isLight ? "text-slate-400" : "text-dash-text-muted"
          }`} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search promoted products..."
            className={`w-full border rounded-xl pl-9 pr-8 py-2 text-xs focus:outline-none transition ${
              isLight
                ? "bg-slate-50 border-slate-200 focus:border-sky-500 text-slate-900 placeholder:text-slate-400"
                : "bg-dash-surface border-dash-border focus:border-sky-500 text-dash-text-primary placeholder:text-dash-text-muted"
            }`}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className={`absolute right-2.5 top-1/2 -translate-y-1/2 ${
                isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filters & Sorting */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end overflow-x-auto pb-1 sm:pb-0">
          {/* Status Tabs */}
          <div className={`flex items-center p-1 rounded-xl border ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                statusFilter === "all"
                  ? isLight
                    ? "bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80"
                    : "bg-dash-card text-dash-text-primary shadow-sm"
                  : isLight
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              All ({promotedProducts.length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter("Running")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                statusFilter === "Running"
                  ? isLight
                    ? "bg-white text-emerald-700 font-bold shadow-xs border border-emerald-200"
                    : "bg-emerald-500/20 text-emerald-400 shadow-sm"
                  : isLight
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              Running ({summaryMetrics.runningCount})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter("Closed")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                statusFilter === "Closed"
                  ? isLight
                    ? "bg-white text-slate-700 font-bold shadow-xs border border-slate-300"
                    : "bg-slate-500/20 text-slate-300 shadow-sm"
                  : isLight
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              Closed ({promotedProducts.length - summaryMetrics.runningCount})
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="relative flex-shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`border rounded-xl px-3 py-1.5 text-xs focus:outline-none cursor-pointer font-medium appearance-none pr-8 ${
                isLight
                  ? "bg-slate-50 border-slate-200 text-slate-700 focus:border-sky-500"
                  : "bg-dash-surface border-dash-border text-dash-text-secondary focus:border-sky-500"
              }`}
            >
              <option value="date-desc">Newest Added</option>
              <option value="clicks-desc">Most Clicks</option>
              <option value="purchases-desc">Most Purchases</option>
              <option value="commission-desc">Highest Commission</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <ArrowUpDown className={`w-3 h-3 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${
              isLight ? "text-slate-400" : "text-dash-text-muted"
            }`} />
          </div>
        </div>
      </div>


      {/* ─── Promoted Products Table ─── */}
      <div className={`rounded-2xl border overflow-hidden ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className={`border-b text-[11px] font-bold uppercase tracking-wider ${
                isLight ? "border-slate-200 bg-slate-50 text-slate-500" : "border-dash-border bg-dash-surface/70 text-dash-text-muted"
              }`}>
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-3">Date Added</th>
                <th className="py-3.5 px-3 text-center">Status</th>
                <th className="py-3.5 px-3 text-right">Total Clicks</th>
                <th className="py-3.5 px-3 text-right">Purchases</th>
                <th className="py-3.5 px-3 text-right">Commission Earned</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/60"}`}>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <div className="max-w-sm mx-auto space-y-3">
                      <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mx-auto ${
                        isLight ? "bg-slate-50 border-slate-200 text-slate-400" : "bg-dash-surface border-dash-border text-dash-text-muted"
                      }`}>
                        <Package className="w-6 h-6" />
                      </div>
                      <p className={`text-sm font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                        No promoted products found
                      </p>
                      <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                        {searchTerm || statusFilter !== "all"
                          ? "Try adjusting your search query or status filter."
                          : "You haven't added any products to promote yet. Use the Danger Zone to add new products to tracking."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const isRunning = product.status === "Running";
                  const isCopied = copiedId === product.id;
                  const imageUrl = getProductImage(product);

                  return (
                    <tr
                      key={product.id}
                      className={`transition group ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-card-hover/40"}`}
                    >
                      {/* Product Info */}
                      <td className="py-3.5 px-4 min-w-[260px]">
                        <div className="flex items-start gap-3">
                          <div className={`w-12 h-12 rounded-xl border p-1 flex items-center justify-center flex-shrink-0 overflow-hidden mt-0.5 ${
                            isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
                          }`}>
                            {imageUrl ? (
                              <Image
                                src={imageUrl}
                                alt={product.productName}
                                width={44}
                                height={44}
                                unoptimized
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <Package className={`w-5 h-5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
                            )}
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/affiliate-program/products/${product.id}`}
                              className={`font-bold transition-colors line-clamp-1 block ${
                                isLight ? "text-slate-900 hover:text-sky-600" : "text-dash-text-primary hover:text-sky-400"
                              }`}
                            >
                              {product.productName}
                            </Link>
                            <div className={`flex flex-wrap items-center gap-2 mt-1 text-[11px] ${
                              isLight ? "text-slate-500" : "text-dash-text-muted"
                            }`}>
                              <span className={`font-mono font-bold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
                                ৳{Number(product.price || 0).toLocaleString()}
                              </span>
                              {product.category && (
                                <>
                                  <span>•</span>
                                  <span className="truncate max-w-[120px]">
                                    {product.category}
                                  </span>
                                </>
                              )}
                              <span className={`px-1.5 py-0.2 rounded border text-[10px] font-mono ${
                                isLight ? "bg-slate-100 border-slate-200 text-slate-600" : "bg-dash-surface border-dash-border text-dash-text-muted"
                              }`}>
                                8.0% Comm.
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Date Added */}
                      <td className="py-3.5 px-3 whitespace-nowrap min-w-[110px]">
                        <div className={`flex items-center gap-1.5 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                          <Calendar className={`w-3.5 h-3.5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
                          <span>{product.addedDate || "Recently"}</span>
                        </div>
                      </td>

                      {/* Status (Running / Closed with Closed Date) */}
                      <td className="py-3.5 px-3 text-center whitespace-nowrap">
                        <div className="inline-flex flex-col items-center gap-1">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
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
                              className={`w-1.5 h-1.5 rounded-full ${
                                isRunning
                                  ? isLight
                                    ? "bg-emerald-600"
                                    : "bg-emerald-400 animate-pulse"
                                  : "bg-slate-400"
                              }`}
                            />
                            {product.status}
                          </span>

                          {!isRunning && product.closedDate && (
                            <span className={`text-[10px] whitespace-nowrap ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
                              Closed {product.closedDate}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Total Clicks */}
                      <td className="py-3.5 px-3 text-right whitespace-nowrap">
                        <div className={`font-mono font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                          {(product.totalClicks || 0).toLocaleString()}
                        </div>
                        <div className={`text-[10px] font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                          {(product.uniqueVisitors || 0).toLocaleString()} uniques
                        </div>
                      </td>

                      {/* Total Purchases */}
                      <td className="py-3.5 px-3 text-right whitespace-nowrap">
                        <div className={`font-mono font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                          {(product.totalPurchases || 0).toLocaleString()}
                        </div>
                        <div className={`text-[10px] font-mono ${isLight ? "text-amber-700" : "text-amber-400"}`}>
                          {product.conversionRate || "0.00%"} CR
                        </div>
                      </td>

                      {/* Total Commission Earned */}
                      <td className="py-3.5 px-3 text-right whitespace-nowrap">
                        <div className={`font-mono font-bold text-sm ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                          ৳{(product.totalCommission || 0).toLocaleString()}
                        </div>
                        <div className={`text-[10px] font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                          ৳{Number(product.grossRevenue || 0).toLocaleString()} gross
                        </div>
                      </td>

                      {/* Actions: View Details & Quick Copy */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Quick Copy Link */}
                          <button
                            type="button"
                            onClick={() => handleCopyLink(product)}
                            className={`p-2 rounded-xl border transition cursor-pointer ${
                              isLight
                                ? "bg-slate-100 border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900"
                                : "bg-dash-surface border-dash-border hover:border-sky-500/50 text-dash-text-muted hover:text-sky-400"
                            }`}
                            title="Copy short referral link"
                          >
                            {isCopied ? (
                              <Check className={`w-3.5 h-3.5 ${isLight ? "text-emerald-700" : "text-emerald-400"}`} />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>

                          {/* View Details Button */}
                          <Link
                            href={`/affiliate-program/products/${product.id}`}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-bold text-xs transition shadow-xs ${
                              isLight
                                ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800 hover:text-slate-900"
                                : "bg-dash-surface hover:bg-dash-card-hover border-dash-border hover:border-dash-border-focus text-dash-text-primary hover:text-sky-400"
                            }`}
                          >
                            <span>View Details</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
