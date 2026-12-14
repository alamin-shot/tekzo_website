"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useProductSearch } from "@/hooks/useProductSearch";
import { fromSearchProduct, fromStoreProduct } from "@/lib/affiliate/searchResults";
import type { ProductSearchPromoterProps, PromotedPreview, PromoterResult } from "@/types/props/affiliate";
import Link from "next/link";
import Image from "next/image";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  Search,
  X,
  Loader2,
  ExternalLink,
  Plus,
  Check,
  Copy,
  Sparkles,
  Share2,
  Package,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Tag,
} from "lucide-react";

export default function ProductSearchPromoter({
  onProductAdded = null,
  compact = false,
  showResultCard = true,
  placeholder = "Search by product name, model, or brand (e.g. Sony, Keychron, Anker)...",
}: ProductSearchPromoterProps = {}) {
  const {
    tracking,
    storeProducts,
    createTrackingLink,
    addPromotedProduct,
    copyToClipboard,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Active Promoted Product generated from search
  const [promotedProduct, setPromotedProduct] = useState<PromotedPreview | null>(null);
  const [copiedDirectUrl, setCopiedDirectUrl] = useState(false);
  const [copiedShortUrl, setCopiedShortUrl] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Live store search through our same-origin /api/search route. If the store
  // search is unavailable, fall back to the demo catalog so the tool still works.
  const search = useProductSearch(query);
  const trimmedQuery = query.trim();
  const isLoading = search.isLoading;
  const hasSearched = Boolean(trimmedQuery) && !search.isLoading;
  const results: PromoterResult[] = useMemo(() => {
    if (!trimmedQuery) return [];
    if (!search.error) return search.results.map(fromSearchProduct);
    const q = trimmedQuery.toLowerCase();
    return storeProducts
      .filter((p) => [p.name, p.slug, p.category, p.brand].some((v) => v.toLowerCase().includes(q)))
      .map(fromStoreProduct);
  }, [trimmedQuery, search.results, search.error, storeProducts]);

  // Safe image helper
  const getProductImage = (p: PromoterResult) => {
    if (p?.product_image && typeof p.product_image === "string") {
      return p.product_image;
    }
    if (p?.image && typeof p.image === "string") {
      return p.image;
    }
    if (p?.thumbnail && typeof p.thumbnail === "string") {
      return p.thumbnail;
    }
    return "/placeholder.jpg";
  };

  // Base URL & Master Affiliate Code
  const baseUrl = "https://www.tekzo.com.bd";
  const masterCode = tracking?.masterCode || "AFF-K8X29";

  // Handle "Add" / "Promote" action
  const handlePromoteProduct = async (product: PromoterResult) => {
    const slug = product.slug || `product-${product.id}`;
    const name = product.product_name || product.name || "Gadget Product";
    const price = product.final_price || product.price || 0;

    const directUrl = `${baseUrl}/product/${slug}?ref=${masterCode}`;
    const shortUrl = `${baseUrl}/go/${slug}`;

    const promoData: PromotedPreview = {
      id: product.id,
      slug,
      name,
      price,
      image: getProductImage(product),
      category: product.category || "Gadgets",
      brand: product.brand || "Tekzo",
      directUrl,
      shortUrl,
    };

    setPromotedProduct(promoData);
    setIsOpen(false);

    let addedPromo = null;
    if (addPromotedProduct) {
      addedPromo = addPromotedProduct({
        id: product.id,
        slug,
        name,
        price,
        regularPrice: product.regular_price || price,
        image: getProductImage(product),
        category: product.category || "Gadgets",
        brand: product.brand || "Tekzo",
      });
    }

    if (onProductAdded) {
      onProductAdded(addedPromo || promoData);
    }
  };

  const handleCopyDirect = async () => {
    if (!promotedProduct) return;
    const ok = await copyToClipboard(
      promotedProduct.directUrl,
      "Product Referral Link"
    );
    if (ok) {
      setCopiedDirectUrl(true);
      setTimeout(() => setCopiedDirectUrl(false), 2200);
    }
  };

  const handleCopyShort = async () => {
    if (!promotedProduct) return;
    const ok = await copyToClipboard(
      promotedProduct.shortUrl,
      "Short Redirect Link"
    );
    if (ok) {
      setCopiedShortUrl(true);
      setTimeout(() => setCopiedShortUrl(false), 2200);
    }
  };

  const handleSocialShare = (platform: string) => {
    if (!promotedProduct) return;
    const url = encodeURIComponent(promotedProduct.directUrl);
    const text = encodeURIComponent(
      `Check out ${promotedProduct.name} at Tekzo Tech Bangladesh! Use referral: ${masterCode}`
    );

    if (platform === "whatsapp") {
      window.open(`https://api.whatsapp.com/send?text=${text}%20${url}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
    } else if (platform === "telegram") {
      window.open(`https://t.me/share/url?url=${url}&text=${text}`, "_blank");
    }
  };

  return (
    <div ref={containerRef} className="space-y-4">
      {/* Search Input Box */}
      <div className={`rounded-3xl border p-5 shadow-xs relative ${
        isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className={`text-base font-black tracking-tight flex items-center gap-2 ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
              <Sparkles className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
              <span>Instant Product Search & Promotion Generator</span>
            </h3>
            <p className={`text-xs mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Search any product across the Tekzo catalog to instantly generate your personalized affiliate link
            </p>
          </div>
          <span className={`text-[11px] font-mono px-2.5 py-1 rounded-xl border self-start sm:self-auto ${
            isLight ? "text-slate-600 bg-slate-100 border-slate-200" : "text-dash-text-muted bg-dash-surface border-dash-border"
          }`}>
            Affiliate: {masterCode}
          </span>
        </div>

        {/* Input Bar */}
        <div className="relative">
          <Search className={`w-4 h-4 absolute left-3.5 top-3.5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              if (query.trim() && results.length > 0) setIsOpen(true);
            }}
            placeholder="Type product name (e.g. iPhone 15, Sony WH-1000XM5, Keychron K2, DJI Pocket 3)..."
            className={`w-full pl-10 pr-10 py-3 rounded-2xl text-xs sm:text-sm border focus:outline-none transition font-sans ${
              isLight
                ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus shadow-inner"
            }`}
          />
          {isLoading ? (
            <Loader2 className={`w-4 h-4 animate-spin absolute right-3.5 top-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          ) : query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setIsOpen(false);
              }}
              className={`w-5 h-5 rounded-full flex items-center justify-center absolute right-3.5 top-3.5 transition cursor-pointer ${
                isLight ? "bg-slate-200 text-slate-600 hover:text-slate-900" : "bg-dash-card text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : null}
        </div>

        {/* Search Results Dropdown Popup */}
        {isOpen && (
          <div className={`absolute left-0 right-0 top-full mt-2 z-40 border rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl animate-in fade-in-50 duration-150 max-h-[420px] flex flex-col ${
            isLight ? "bg-white/95 border-slate-200 shadow-slate-200/60" : "bg-dash-card border-dash-border shadow-2xl"
          }`}>
            {/* Dropdown Header */}
            <div className={`px-4 py-2.5 border-b flex items-center justify-between text-[11px] ${
              isLight ? "bg-slate-50/80 border-slate-100 text-slate-500" : "bg-dash-surface/80 border-dash-border text-dash-text-muted"
            }`}>
              <span>
                {isLoading
                  ? "Searching live store catalog..."
                  : `Found ${results.length} matching product${results.length === 1 ? "" : "s"}`}
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className={`transition cursor-pointer ${isLight ? "hover:text-slate-900" : "hover:text-dash-text-primary"}`}
              >
                Close
              </button>
            </div>

            {/* Dropdown List */}
            <div className={`overflow-y-auto divide-y p-2 space-y-1 no-scrollbar flex-1 ${
              isLight ? "divide-slate-100" : "divide-dash-border/50"
            }`}>
              {isLoading && results.length === 0 ? (
                <div className={`py-8 text-center text-xs flex items-center justify-center gap-2 ${
                  isLight ? "text-slate-500" : "text-dash-text-muted"
                }`}>
                  <Loader2 className={`w-4 h-4 animate-spin ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                  <span>Searching authentic products...</span>
                </div>
              ) : results.length > 0 ? (
                results.map((product) => {
                  const price =
                    product.final_price ||
                    product.regular_price ||
                    product.price ||
                    0;
                  const regularPrice = product.regular_price;
                  const hasDiscount =
                    Number(product.discount_amount) > 0 ||
                    (regularPrice && regularPrice > price);
                  const imageUrl = getProductImage(product);
                  const slug = product.slug || "";
                  const productName =
                    product.product_name || product.name || "Product";

                  return (
                    <div
                      key={product.id || slug}
                      className={`p-3 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 group ${
                        isLight
                          ? "bg-slate-50/80 hover:bg-slate-100/90 border-slate-100 hover:border-slate-200"
                          : "bg-dash-surface/40 hover:bg-dash-surface border-transparent hover:border-dash-border"
                      }`}
                    >
                      {/* Product Thumbnail & Meta */}
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className={`w-12 h-12 rounded-xl p-1 flex items-center justify-center relative flex-shrink-0 overflow-hidden border ${
                          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border/70"
                        }`}>
                          {imageUrl && (imageUrl.startsWith("http") || imageUrl.startsWith("/")) ? (
                            <Image
                              src={imageUrl}
                              alt={productName}
                              width={48}
                              height={48}
                              unoptimized
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <Package className={`w-5 h-5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className={`font-bold text-xs sm:text-sm truncate transition-colors ${
                            isLight ? "text-slate-900 group-hover:text-sky-600" : "text-dash-text-primary group-hover:text-sky-400"
                          }`}>
                            {productName}
                          </h4>
                          <div className={`flex flex-wrap items-center gap-2 mt-0.5 text-[11px] ${
                            isLight ? "text-slate-500" : "text-dash-text-muted"
                          }`}>
                            <span className={`font-mono font-bold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
                              ৳{Number(price).toLocaleString()}
                            </span>
                            {hasDiscount && regularPrice && (
                              <span className={`line-through text-[10px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
                                ৳{Number(regularPrice).toLocaleString()}
                              </span>
                            )}
                            {product.category && (
                              <>
                                <span>•</span>
                                <span className="truncate max-w-[120px]">
                                  {product.category}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons: [View] and [Add / Promote] */}
                      <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                        {/* View Product in Store */}
                        <a
                          href={`/product/${slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                            isLight
                              ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-slate-900"
                              : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-secondary hover:text-dash-text-primary"
                          }`}
                          title="View product details page"
                        >
                          <span>View</span>
                          <ExternalLink className={`w-3 h-3 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
                        </a>

                        {/* Add for Affiliate Promotion */}
                        <button
                          type="button"
                          onClick={() => handlePromoteProduct(product)}
                          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold shadow-sm hover:shadow-md transition flex items-center gap-1.5 cursor-pointer"
                          title="Select and generate affiliate promotion link"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : hasSearched ? (
                <div className={`py-8 text-center text-xs space-y-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center mx-auto mb-2 ${
                    isLight ? "bg-slate-100 border-slate-200 text-slate-500" : "bg-dash-surface border-dash-border text-dash-text-muted"
                  }`}>
                    <AlertCircle className="w-4 h-4" />
                  </div>
                  <p className={`font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    No products found for &ldquo;{query}&rdquo;
                  </p>
                  <p className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    Try searching with different brand names, models, or keywords.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </div>

      {/* Promoted Product Link Result Card (Appears after clicking Add) */}
      {showResultCard && promotedProduct && (
        <div className={`rounded-3xl border p-5 shadow-lg space-y-4 animate-in fade-in-50 duration-200 ${
          isLight ? "bg-white border-sky-200 shadow-slate-200/50" : "bg-dash-card border-sky-500/30 shadow-lg"
        }`}>
          <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b ${
            isLight ? "border-slate-100" : "border-dash-border"
          }`}>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl p-1.5 flex items-center justify-center flex-shrink-0 overflow-hidden border ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
                {promotedProduct.image &&
                (promotedProduct.image.startsWith("http") ||
                  promotedProduct.image.startsWith("/")) ? (
                  <Image
                    src={promotedProduct.image}
                    alt={promotedProduct.name}
                    width={48}
                    height={48}
                    unoptimized
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <Package className={`w-6 h-6 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                    isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/25"
                  }`}>
                    Ready for Promotion
                  </span>
                  <span className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    {promotedProduct.category}
                  </span>
                </div>
                <h4 className={`text-sm font-black mt-0.5 ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {promotedProduct.name}
                </h4>
              </div>
            </div>

            <a
              href={`/product/${promotedProduct.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xs font-bold flex items-center gap-1 self-start sm:self-auto ${
                isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400 hover:text-sky-300"
              }`}
            >
              <span>Inspect Live Store Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Generated Link Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Primary Direct Product Affiliate Link */}
            <div className={`p-3.5 rounded-2xl flex flex-col justify-between space-y-2 border ${
              isLight ? "bg-slate-50/80 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] uppercase font-bold tracking-wider ${
                  isLight ? "text-slate-500" : "text-dash-text-muted"
                }`}>
                  Standard Product Referral Link:
                </span>
                <span className={`text-[10px] font-semibold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                  30-Day Cookie
                </span>
              </div>
              <code className={`text-xs font-mono break-all select-all block p-2 rounded-xl border ${
                isLight ? "bg-white border-slate-200 text-slate-800" : "bg-dash-card border-dash-border/70 text-dash-text-primary"
              }`}>
                {promotedProduct.directUrl}
              </code>
              <button
                type="button"
                onClick={handleCopyDirect}
                className="w-full py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedDirectUrl ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>Copied Product Link!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Product Referral Link</span>
                  </>
                )}
              </button>
            </div>

            {/* Short Redirect Link */}
            <div className={`p-3.5 rounded-2xl flex flex-col justify-between space-y-2 border ${
              isLight ? "bg-slate-50/80 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] uppercase font-bold tracking-wider ${
                  isLight ? "text-slate-500" : "text-dash-text-muted"
                }`}>
                  Short Redirect URL (Social & Video Descriptions):
                </span>
                <span className={`text-[10px] font-semibold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
                  1-Click Direct
                </span>
              </div>
              <code className={`text-xs font-mono break-all select-all block p-2 rounded-xl border ${
                isLight ? "bg-white border-slate-200 text-slate-800" : "bg-dash-card border-dash-border/70 text-dash-text-primary"
              }`}>
                {promotedProduct.shortUrl}
              </code>
              <button
                type="button"
                onClick={handleCopyShort}
                className={`w-full py-2 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer border ${
                  isLight
                    ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-slate-900"
                    : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
                }`}
              >
                {copiedShortUrl ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className={isLight ? "text-emerald-700" : "text-emerald-400"}>Copied Short Link!</span>
                  </>
                ) : (
                  <>
                    <Copy className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                    <span>Copy Short Redirect Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Share & Attribution info */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs">
            <div className="flex items-center gap-2">
              <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                1-Click Share:
              </span>
              <button
                type="button"
                onClick={() => handleSocialShare("whatsapp")}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition border cursor-pointer ${
                  isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100" : "bg-emerald-500/15 text-emerald-400 border-transparent hover:bg-emerald-500/25"
                }`}
              >
                WhatsApp
              </button>
              <button
                type="button"
                onClick={() => handleSocialShare("facebook")}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition border cursor-pointer ${
                  isLight ? "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" : "bg-blue-500/15 text-blue-400 border-transparent hover:bg-blue-500/25"
                }`}
              >
                Facebook
              </button>
              <button
                type="button"
                onClick={() => handleSocialShare("telegram")}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition border cursor-pointer ${
                  isLight ? "bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100" : "bg-sky-500/15 text-sky-400 border-transparent hover:bg-sky-500/25"
                }`}
              >
                Telegram
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-[11px] flex items-center gap-1 font-semibold ${
                isLight ? "text-emerald-700" : "text-emerald-400"
              }`}>
                <Check className="w-3 h-3" />
                <span>Added to your Active Tracked Links</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
